// Game rewards system for Bridge Building Game
// Handles points and experience calculation based on team positions

export interface GameRewards {
  points: number;
  experience: number;
}

export interface TeamResult {
  teamColor: string;
  position: number; // 1st, 2nd, 3rd, etc.
  players: string[]; // habboUniqueIds of team members
}

// Points distribution by game mode (total teams)
const POINTS_DISTRIBUTION = {
  3: [3, 2, 1],        // 6 total points
  4: [4, 3, 2, 1],     // 10 total points  
  5: [6, 4, 2, 2, 1],  // 15 total points
  6: [9, 5, 3, 1, 1, 1] // 20 total points
};

// Experience distribution by game mode
const EXPERIENCE_DISTRIBUTION = {
  3: { amount: 30, winningPositions: 1 },      // Only 1st place gets 30 exp
  4: { amount: 40, winningPositions: 2 },      // 1st and 2nd get 40 exp each
  5: { amount: 60, winningPositions: 3 },      // 1st, 2nd, 3rd get 60 exp each
  6: { amount: 80, winningPositions: 4 }       // 1st, 2nd, 3rd, 4th get 80 exp each
};

// Level requirements (experience needed to reach each level)
const LEVEL_REQUIREMENTS = {
  1: 0,
  2: 100,
  3: 200,
  4: 400,
  5: 800,
  6: 1600,
  7: 3200,
  8: 6400,
  9: 12800,
  10: 25600
};

const MAX_LEVEL = 10;

/**
 * Calculate rewards for a team based on their position and game mode
 */
export function calculateTeamRewards(
  teamPosition: number, 
  totalTeams: number
): GameRewards {
  const pointsDistribution = POINTS_DISTRIBUTION[totalTeams as keyof typeof POINTS_DISTRIBUTION];
  const expConfig = EXPERIENCE_DISTRIBUTION[totalTeams as keyof typeof EXPERIENCE_DISTRIBUTION];
  
  if (!pointsDistribution || !expConfig) {
    throw new Error(`Invalid number of teams: ${totalTeams}. Supported: 3, 4, 5, 6`);
  }
  
  if (teamPosition < 1 || teamPosition > totalTeams) {
    throw new Error(`Invalid team position: ${teamPosition}. Must be between 1 and ${totalTeams}`);
  }
  
  // Points based on position (1-indexed)
  const points = pointsDistribution[teamPosition - 1] || 0;
  
  // Experience based on whether team is in winning positions
  const experience = teamPosition <= expConfig.winningPositions ? expConfig.amount : 0;
  
  return { points, experience };
}

/**
 * Calculate player level based on total experience
 */
export function calculateLevel(totalExperience: number): number {
  let level = 1;
  
  for (let i = 2; i <= MAX_LEVEL; i++) {
    if (totalExperience >= LEVEL_REQUIREMENTS[i as keyof typeof LEVEL_REQUIREMENTS]) {
      level = i;
    } else {
      break;
    }
  }
  
  return level;
}

/**
 * Get experience required for next level
 */
export function getExperienceForNextLevel(currentLevel: number): number | null {
  if (currentLevel >= MAX_LEVEL) {
    return null; // Already at max level
  }
  
  const nextLevel = currentLevel + 1;
  return LEVEL_REQUIREMENTS[nextLevel as keyof typeof LEVEL_REQUIREMENTS];
}

/**
 * Get experience remaining to reach next level
 */
export function getExperienceToNextLevel(totalExperience: number, currentLevel: number): number | null {
  const nextLevelExp = getExperienceForNextLevel(currentLevel);
  if (nextLevelExp === null) {
    return null; // Already at max level
  }
  
  return Math.max(0, nextLevelExp - totalExperience);
}

/**
 * Process game results and calculate all team rewards
 */
export function processGameResults(teamResults: TeamResult[]): Map<string, GameRewards> {
  const totalTeams = teamResults.length;
  const playerRewards = new Map<string, GameRewards>();
  
  for (const team of teamResults) {
    const rewards = calculateTeamRewards(team.position, totalTeams);
    
    // Assign same rewards to all players in the team
    for (const playerId of team.players) {
      playerRewards.set(playerId, rewards);
    }
  }
  
  return playerRewards;
}

/**
 * Validate team results for consistency
 */
export function validateTeamResults(teamResults: TeamResult[]): boolean {
  const totalTeams = teamResults.length;
  
  // Check if we have valid number of teams
  if (![3, 4, 5, 6].includes(totalTeams)) {
    return false;
  }
  
  // Check if positions are consecutive and start from 1
  const positions = teamResults.map(team => team.position).sort((a, b) => a - b);
  for (let i = 0; i < positions.length; i++) {
    if (positions[i] !== i + 1) {
      return false;
    }
  }
  
  // Check if each team has at least one player
  for (const team of teamResults) {
    if (team.players.length === 0) {
      return false;
    }
  }
  
  return true;
}

/**
 * Get points distribution for a specific game mode (for UI display)
 */
export function getPointsDistribution(totalTeams: number): number[] {
  return POINTS_DISTRIBUTION[totalTeams as keyof typeof POINTS_DISTRIBUTION] || [];
}

/**
 * Get experience info for a specific game mode (for UI display)
 */
export function getExperienceInfo(totalTeams: number) {
  return EXPERIENCE_DISTRIBUTION[totalTeams as keyof typeof EXPERIENCE_DISTRIBUTION];
}