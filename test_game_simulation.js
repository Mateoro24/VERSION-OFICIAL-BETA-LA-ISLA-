// Test script to simulate a complete 3-team game
// This will test the new points and experience system

const gameSimulation = {
  gameId: "TEST_GAME_" + Date.now(),
  teamResults: [
    {
      teamColor: "red",
      position: 1, // 1st place - gets 3 points + 30 exp
      players: [
        {
          uniqueId: "test_player_1",
          name: "Jugador Rojo 1",
          figureString: "hd-180-1.ch-210-66.lg-270-82.sh-305-62",
          motto: "¡Ganador!"
        },
        {
          uniqueId: "test_player_2", 
          name: "Jugador Rojo 2",
          figureString: "hd-180-1.ch-210-66.lg-270-82.sh-305-62",
          motto: "¡Ganador!"
        }
      ]
    },
    {
      teamColor: "blue",
      position: 2, // 2nd place - gets 2 points + 0 exp
      players: [
        {
          uniqueId: "test_player_3",
          name: "Jugador Azul 1", 
          figureString: "hd-180-1.ch-210-62.lg-270-73.sh-305-62",
          motto: "Segundo lugar"
        },
        {
          uniqueId: "test_player_4",
          name: "Jugador Azul 2",
          figureString: "hd-180-1.ch-210-62.lg-270-73.sh-305-62", 
          motto: "Segundo lugar"
        }
      ]
    },
    {
      teamColor: "green",
      position: 3, // 3rd place - gets 1 point + 0 exp
      players: [
        {
          uniqueId: "test_player_5",
          name: "Jugador Verde 1",
          figureString: "hd-180-1.ch-210-70.lg-270-93.sh-305-62",
          motto: "Tercer lugar"
        },
        {
          uniqueId: "test_player_6",
          name: "Jugador Verde 2", 
          figureString: "hd-180-1.ch-210-70.lg-270-93.sh-305-62",
          motto: "Tercer lugar"
        }
      ]
    }
  ],
  gameDuration: 1200 // 20 minutes
};

console.log("🎮 Simulación de partida:");
console.log("📊 Distribución de puntos para 3 equipos: 3/2/1");
console.log("⭐ Experiencia para 3 equipos: 30 exp solo para 1er lugar");
console.log("\n🏆 Resultados esperados:");
console.log("Equipo Rojo (1er lugar): 3 puntos + 30 exp por jugador");
console.log("Equipo Azul (2do lugar): 2 puntos + 0 exp por jugador");
console.log("Equipo Verde (3er lugar): 1 punto + 0 exp por jugador");

module.exports = gameSimulation;