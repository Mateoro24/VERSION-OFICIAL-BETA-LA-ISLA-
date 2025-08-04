import { db } from "../db/index.js";
import { playerStats, gameResults, PlayerStats, NewPlayerStats, NewGameResult } from "../../shared/schema.js";
import { eq, desc, sql } from "drizzle-orm";
import { TeamResult, processGameResults, calculateLevel, validateTeamResults } from "../../shared/gameRewardsSystem.js";

export interface HabboUser {
  uniqueId: string;
  name: string;
  figureString: string;
  motto: string;
}

export interface GameEndData {
  gameId: string;
  teamResults: TeamResult[];
  gameDuration: number;
}

export interface TeamResultWithPlayers {
  teamColor: string;
  position: number;
  players: HabboUser[]; // Full user data instead of just IDs
}

export class PlayerStatsService {
  
  /**
   * Get or create player stats for a verified Habbo user
   */
  async getOrCreatePlayerStats(habboUser: HabboUser): Promise<PlayerStats> {
    const existing = await db
      .select()
      .from(playerStats)
      .where(eq(playerStats.habboUniqueId, habboUser.uniqueId))
      .limit(1);

    if (existing.length > 0) {
      // Update figureString in case it changed
      const updated = await db
        .update(playerStats)
        .set({ 
          figureString: habboUser.figureString,
          habboUsername: habboUser.name 
        })
        .where(eq(playerStats.habboUniqueId, habboUser.uniqueId))
        .returning();
      
      return updated[0];
    }

    // Create new player stats
    const newStats: NewPlayerStats = {
      habboUniqueId: habboUser.uniqueId,
      habboUsername: habboUser.name,
      figureString: habboUser.figureString,
    };

    const created = await db.insert(playerStats).values(newStats).returning();
    return created[0];
  }

  /**
   * Record game results and update player statistics with full user data
   */
  async recordGameResultsWithUsers(gameData: GameEndData, teamPlayersData: TeamResultWithPlayers[]): Promise<void> {
    // Validate team results before processing
    const teamResultsForValidation = teamPlayersData.map(team => ({
      teamColor: team.teamColor,
      position: team.position,
      players: team.players.map(p => p.uniqueId)
    }));
    
    if (!validateTeamResults(teamResultsForValidation)) {
      throw new Error('Invalid team results data');
    }

    // Calculate rewards for all players
    const playerRewards = processGameResults(teamResultsForValidation);

    // Process each team's results
    for (const team of teamPlayersData) {
      for (const player of team.players) {
        const rewards = playerRewards.get(player.uniqueId);
        if (!rewards) continue;

        // Ensure player stats exist
        await this.getOrCreatePlayerStats(player);

        // Record game result
        const gameResult: NewGameResult = {
          gameId: gameData.gameId,
          habboUniqueId: player.uniqueId,
          habboUsername: player.name,
          teamPosition: team.position,
          teamColor: team.teamColor,
          pointsEarned: rewards.points,
          experienceEarned: rewards.experience,
          totalTeams: teamPlayersData.length,
          gameDuration: gameData.gameDuration,
        };

        await db.insert(gameResults).values(gameResult);

        // Update player stats - only winners get victory status
        const isWinner = team.position === 1;
        await this.updatePlayerStats(player.uniqueId, isWinner, rewards.points, rewards.experience);
      }
    }
  }

  /**
   * Update individual player statistics
   */
  private async updatePlayerStats(habboUniqueId: string, isWinner: boolean, pointsEarned: number, experienceEarned: number): Promise<void> {
    const stats = await this.getPlayerStats(habboUniqueId);
    if (!stats) {
      console.error(`Player stats not found for ${habboUniqueId}`);
      return;
    }
    
    const newGamesPlayed = stats.gamesPlayed + 1;
    const newGamesWon = stats.gamesWon + (isWinner ? 1 : 0);
    const newTotalPoints = stats.totalPoints + pointsEarned;
    const newTotalExperience = stats.totalExperience + experienceEarned;
    const newLevel = calculateLevel(newTotalExperience);
    
    // Calculate average points (for ranking)
    const newAveragePoints = Math.round(newTotalPoints / newGamesPlayed);
    
    // Update streak
    let newCurrentStreak = isWinner ? stats.currentStreak + 1 : 0;
    let newBestStreak = Math.max(stats.bestStreak, newCurrentStreak);

    await db
      .update(playerStats)
      .set({
        gamesPlayed: newGamesPlayed,
        gamesWon: newGamesWon,
        totalPoints: newTotalPoints,
        totalExperience: newTotalExperience,
        currentLevel: newLevel,
        averagePoints: newAveragePoints,
        currentStreak: newCurrentStreak,
        bestStreak: newBestStreak,
        lastPlayedAt: new Date(),
      })
      .where(eq(playerStats.habboUniqueId, habboUniqueId));
  }

  /**
   * Get player statistics by Habbo unique ID
   */
  async getPlayerStats(habboUniqueId: string): Promise<PlayerStats | null> {
    const result = await db
      .select()
      .from(playerStats)
      .where(eq(playerStats.habboUniqueId, habboUniqueId))
      .limit(1);

    return result.length > 0 ? result[0] : null;
  }

  /**
   * Get global leaderboard with improved ranking algorithm
   * Ranking criteria:
   * 1. Average points per game (total points / games played)
   * 2. Win percentage (wins / games played)
   * 3. Number of games played (more games = higher rank)
   * 4. Alphabetical order by username
   */
  async getLeaderboard(limit: number = 10): Promise<(PlayerStats & { rank: number; averagePointsDisplay: number })[]> {
    const results = await db
      .select()
      .from(playerStats)
      .where(sql`${playerStats.gamesPlayed} > 0`) // Only players who have played games
      .orderBy(
        // 1st criterion: Average points per game (DESC)
        desc(sql`CAST(${playerStats.totalPoints} AS FLOAT) / ${playerStats.gamesPlayed}`),
        // 2nd criterion: Win percentage (DESC)
        desc(sql`CAST(${playerStats.gamesWon} AS FLOAT) / ${playerStats.gamesPlayed}`),
        // 3rd criterion: Games played (DESC - more games better)
        desc(playerStats.gamesPlayed),
        // 4th criterion: Alphabetical by username (ASC)
        sql`${playerStats.habboUsername} ASC`
      )
      .limit(limit);

    return results.map((player, index) => ({
      ...player,
      rank: index + 1,
      averagePointsDisplay: player.gamesPlayed > 0 ? Math.round((player.totalPoints / player.gamesPlayed) * 100) / 100 : 0
    }));
  }

  /**
   * Get player's rank in global leaderboard (based on average points per game)
   */
  async getPlayerRank(habboUniqueId: string): Promise<number> {
    const playerStatsData = await this.getPlayerStats(habboUniqueId);
    if (!playerStatsData || playerStatsData.gamesPlayed === 0) return 0;

    const playerAveragePoints = playerStatsData.averagePoints;

    const betterPlayers = await db
      .select({ count: sql<number>`count(*)` })
      .from(playerStats)
      .where(
        sql`${playerStats.gamesPlayed} > 0 AND (
          ${playerStats.averagePoints} > ${playerAveragePoints} OR 
          (${playerStats.averagePoints} = ${playerAveragePoints} AND ${playerStats.totalPoints} > ${playerStatsData.totalPoints})
        )`
      );

    return (betterPlayers[0]?.count || 0) + 1;
  }

  /**
   * Calculate win rate for a player
   */
  getWinRate(stats: PlayerStats): number {
    if (stats.gamesPlayed === 0) return 0;
    return Math.round((stats.gamesWon / stats.gamesPlayed) * 100);
  }

  /**
   * Calculate average points per game for a player
   */
  getAveragePoints(stats: PlayerStats): number {
    if (stats.gamesPlayed === 0) return 0;
    return Math.round((stats.totalPoints / stats.gamesPlayed) * 100) / 100;
  }

  /**
   * Apply abandonment penalty to a player
   * Penalty: -3 points, -10 experience
   */
  async applyAbandonmentPenalty(habboUniqueId: string): Promise<void> {
    const stats = await this.getPlayerStats(habboUniqueId);
    if (!stats) {
      console.error(`Player stats not found for ${habboUniqueId}`);
      return;
    }
    
    const newTotalPoints = Math.max(0, stats.totalPoints - 3); // Don't go below 0
    const newTotalExperience = Math.max(0, stats.totalExperience - 10); // Don't go below 0
    const newLevel = calculateLevel(newTotalExperience);
    
    // Recalculate average points
    const newAveragePoints = stats.gamesPlayed > 0 ? Math.round(newTotalPoints / stats.gamesPlayed) : 0;
    
    // Reset current streak
    const newCurrentStreak = 0;

    await db
      .update(playerStats)
      .set({
        totalPoints: newTotalPoints,
        totalExperience: newTotalExperience,
        currentLevel: newLevel,
        averagePoints: newAveragePoints,
        currentStreak: newCurrentStreak,
        lastPlayedAt: new Date(),
      })
      .where(eq(playerStats.habboUniqueId, habboUniqueId));
      
    console.log(`🚨 Applied abandonment penalty to player ${habboUniqueId}: -3 points, -10 experience`);
  }
}

export const playerStatsService = new PlayerStatsService();