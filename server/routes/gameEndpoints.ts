import { Router } from "express";
import { PlayerStatsService, TeamResultWithPlayers } from "../services/playerStatsService.js";
import { calculateTeamRewards, getPointsDistribution, getExperienceInfo } from "../../shared/gameRewardsSystem.js";

const router = Router();
const playerStatsService = new PlayerStatsService();

// Endpoint to get points and experience distribution for a game mode
router.get("/rewards-info/:teamCount", (req, res) => {
  const teamCount = parseInt(req.params.teamCount);
  
  if (![3, 4, 5, 6].includes(teamCount)) {
    return res.status(400).json({ 
      error: "Invalid team count. Supported values: 3, 4, 5, 6" 
    });
  }
  
  const pointsDistribution = getPointsDistribution(teamCount);
  const experienceInfo = getExperienceInfo(teamCount);
  
  res.json({
    teamCount,
    pointsDistribution,
    experienceInfo,
    totalPoints: pointsDistribution.reduce((sum, points) => sum + points, 0)
  });
});

// Endpoint to calculate specific team rewards
router.post("/calculate-rewards", (req, res) => {
  const { teamPosition, totalTeams } = req.body;
  
  if (!teamPosition || !totalTeams) {
    return res.status(400).json({ 
      error: "teamPosition and totalTeams are required" 
    });
  }
  
  try {
    const rewards = calculateTeamRewards(teamPosition, totalTeams);
    res.json(rewards);
  } catch (error) {
    res.status(400).json({ 
      error: error instanceof Error ? error.message : "Invalid parameters" 
    });
  }
});

// Endpoint to end a game and record results
router.post("/end-game", async (req, res) => {
  try {
    const { gameId, teamResults, gameDuration, teamPlayersData } = req.body;
    
    if (!gameId || !teamResults || !gameDuration || !teamPlayersData) {
      return res.status(400).json({ 
        error: "gameId, teamResults, gameDuration, and teamPlayersData are required" 
      });
    }
    
    // Validate that teamPlayersData has the correct structure
    const validatedTeamData: TeamResultWithPlayers[] = teamPlayersData.map((team: any) => ({
      teamColor: team.teamColor,
      position: team.position,
      players: team.players // Should be HabboUser objects
    }));
    
    await playerStatsService.recordGameResultsWithUsers(
      { gameId, teamResults, gameDuration },
      validatedTeamData
    );
    
    res.json({ 
      success: true, 
      message: "Game results recorded successfully" 
    });
    
  } catch (error) {
    console.error("Error ending game:", error);
    res.status(500).json({ 
      error: "Internal server error" 
    });
  }
});

export default router;