// Test abandonment penalty system
const fetch = require('node-fetch');

async function testAbandonmentPenalty() {
  console.log('🧪 Testing abandonment penalty system...');
  
  // First check current stats
  const beforeResponse = await fetch('http://localhost:5000/api/stats/player/15ae6732999098d46d674e181c6b8dbf');
  const beforeStats = await beforeResponse.json();
  console.log('📊 Before penalty:', {
    points: beforeStats.totalPoints,
    experience: beforeStats.totalExperience,
    games: beforeStats.gamesPlayed
  });
  
  // Create a mock room for testing
  const testRoom = {
    id: 'PENALTY_TEST_ROOM',
    players: [
      {
        id: 'hhoes-15ae6732999098d46d674e181c6b8dbf',
        name: 'MatePlata',
        figureString: 'hr-828-1057.hd-180-1016.ch-215-1216.lg-275-1205.sh-300-1205.ha-2212-1.wa-2009-1216',
        motto: 'VGZCA8'
      }
    ]
  };
  
  // Apply penalty manually via direct service call
  try {
    const { PlayerStatsService } = await import('./server/services/playerStatsService.js');
    const playerStatsService = new PlayerStatsService();
    
    await playerStatsService.applyAbandonmentPenalty('15ae6732999098d46d674e181c6b8dbf');
    
    // Check stats after penalty
    const afterResponse = await fetch('http://localhost:5000/api/stats/player/15ae6732999098d46d674e181c6b8dbf');
    const afterStats = await afterResponse.json();
    console.log('📊 After penalty:', {
      points: afterStats.totalPoints,
      experience: afterStats.totalExperience,
      games: afterStats.gamesPlayed,
      streak: afterStats.currentStreak
    });
    
    const pointsDiff = beforeStats.totalPoints - afterStats.totalPoints;
    const expDiff = beforeStats.totalExperience - afterStats.totalExperience;
    
    console.log('✅ Penalty applied successfully!');
    console.log(`📉 Points: ${beforeStats.totalPoints} → ${afterStats.totalPoints} (${pointsDiff >= 0 ? '-' : '+'}${Math.abs(pointsDiff)})`);
    console.log(`📉 Experience: ${beforeStats.totalExperience} → ${afterStats.totalExperience} (${expDiff >= 0 ? '-' : '+'}${Math.abs(expDiff)})`);
    console.log(`🔥 Streak reset: ${beforeStats.currentStreak} → ${afterStats.currentStreak}`);
    
  } catch (error) {
    console.error('❌ Error testing penalty:', error);
  }
}

testAbandonmentPenalty();