import { useState, useEffect } from 'react';
import { Button } from './UI/button';
import GameScene from './GameScene';

interface SpectatorGameProps {
  gameId: string;
  onBackToMenu: () => void;
}

interface GameState {
  id: string;
  hostName: string;
  numTeams: number;
  playersPerTeam: number;
  totalPlanks: number;
  players: Array<{
    id: string;
    name: string;
    isHost: boolean;
    figureString?: string;
    motto?: string;
  }>;
  status: 'waiting' | 'playing' | 'finished';
  gameState?: {
    currentTurnIndex: number;
    currentPlayerId: string;
    currentRound: number;
    turnOrder: string[];
    teams: Array<{
      id: string;
      color: string;
      planksToIsland: number;
      distanceToIsland: number;
      players: string[];
    }>;
    diceHistory: Array<{
      playerId: string;
      playerName: string;
      diceValue: number;
      effect: string;
      timestamp: Date;
    }>;
    winningTeam?: string;
  };
  isSpectator: boolean;
}

export default function SpectatorGame({ gameId, onBackToMenu }: SpectatorGameProps) {
  const [gameState, setGameState] = useState<GameState | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchGameState();
    const interval = setInterval(fetchGameState, 1000); // Update every second
    return () => clearInterval(interval);
  }, [gameId]);

  const fetchGameState = async () => {
    try {
      const response = await fetch(`/api/rooms/${gameId}?spectator=true`);
      if (!response.ok) {
        if (response.status === 404) {
          setError('La partida ha terminado o no existe');
          return;
        }
        throw new Error('Error al obtener estado del juego');
      }
      const data = await response.json();
      setGameState(data);
      setError(null);
    } catch (err) {
      setError('Error al conectar con la partida');
      console.error('Error fetching game state:', err);
    } finally {
      setLoading(false);
    }
  };

  const getCurrentPlayerName = () => {
    if (!gameState?.gameState) return 'Desconocido';
    const currentPlayer = gameState.players.find(p => p.id === gameState.gameState?.currentPlayerId);
    return currentPlayer?.name || 'Desconocido';
  };

  const getWinningTeamName = () => {
    if (!gameState?.gameState?.winningTeam) return null;
    const winningTeam = gameState.gameState.teams.find(t => t.id === gameState.gameState?.winningTeam);
    return winningTeam?.color || 'Desconocido';
  };

  if (loading) {
    return (
      <div 
        className="w-full h-full flex items-center justify-center"
        style={{
          backgroundImage: `url('/assets/fondo mosaico.png')`,
          backgroundRepeat: 'repeat',
          imageRendering: 'pixelated'
        }}
      >
        <div className="text-center p-8 pixel-text pixel-scale-100"
             style={{
               background: '#F4E4BC',
               border: '3px solid #8B4513',
               borderRadius: '0px',
               imageRendering: 'pixelated',
               boxShadow: '4px 4px 0px #654321'
             }}>
          <div className="text-amber-900 text-xl font-bold">CONECTANDO A LA PARTIDA...</div>
        </div>
      </div>
    );
  }

  if (error || !gameState) {
    return (
      <div 
        className="w-full h-full flex items-center justify-center"
        style={{
          backgroundImage: `url('/assets/fondo mosaico.png')`,
          backgroundRepeat: 'repeat',
          imageRendering: 'pixelated'
        }}
      >
        <div className="text-center p-8 pixel-text pixel-scale-100"
             style={{
               background: '#F4E4BC',
               border: '3px solid #8B4513',
               borderRadius: '0px',
               imageRendering: 'pixelated',
               boxShadow: '4px 4px 0px #654321'
             }}>
          <div className="text-red-600 text-xl font-bold mb-4">{error}</div>
          <Button
            onClick={onBackToMenu}
            className="h-12 text-base pixel-text font-bold text-white pixel-scale-100"
            style={{
              backgroundImage: `url('/assets/TABLA HORIZONTAL.png')`,
              backgroundSize: '100% 100%',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
              border: 'none',
              borderRadius: '0px',
              imageRendering: 'pixelated',
              textShadow: '1px 1px 0px #000000',
              boxShadow: 'none',
              minWidth: '200px'
            }}
          >
            VOLVER AL MENÚ
          </Button>
        </div>
      </div>
    );
  }

  if (gameState.status === 'finished') {
    return (
      <div 
        className="w-full h-full flex items-center justify-center"
        style={{
          backgroundImage: `url('/assets/fondo mosaico.png')`,
          backgroundRepeat: 'repeat',
          imageRendering: 'pixelated'
        }}
      >
        <div className="text-center p-8 pixel-text pixel-scale-100"
             style={{
               background: '#F4E4BC',
               border: '3px solid #8B4513',
               borderRadius: '0px',
               imageRendering: 'pixelated',
               boxShadow: '4px 4px 0px #654321'
             }}>
          <div className="text-green-600 text-2xl font-bold mb-4">
            ¡PARTIDA TERMINADA!
          </div>
          {getWinningTeamName() && (
            <div className="text-amber-900 text-lg font-bold mb-4">
              Ganador: Equipo {getWinningTeamName()}
            </div>
          )}
          <Button
            onClick={onBackToMenu}
            className="h-12 text-base pixel-text font-bold text-white pixel-scale-100"
            style={{
              backgroundImage: `url('/assets/TABLA HORIZONTAL.png')`,
              backgroundSize: '100% 100%',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
              border: 'none',
              borderRadius: '0px',
              imageRendering: 'pixelated',
              textShadow: '1px 1px 0px #000000',
              boxShadow: 'none',
              minWidth: '200px'
            }}
          >
            VOLVER AL MENÚ
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full relative">
      {/* Spectator indicator */}
      <div className="absolute top-4 left-4 z-50">
        <div className="px-4 py-2 pixel-text pixel-scale-75"
             style={{
               background: 'rgba(244, 228, 188, 0.95)',
               border: '2px solid #8B4513',
               borderRadius: '0px',
               imageRendering: 'pixelated',
               boxShadow: '2px 2px 0px #654321'
             }}>
          <div className="text-amber-900 font-bold text-sm">
            MODO ESPECTADOR
          </div>
          <div className="text-amber-700 text-xs">
            Sala de {gameState.hostName}
          </div>
        </div>
      </div>

      {/* Game info */}
      <div className="absolute top-4 right-4 z-50">
        <div className="px-4 py-2 pixel-text pixel-scale-75"
             style={{
               background: 'rgba(244, 228, 188, 0.95)',
               border: '2px solid #8B4513',
               borderRadius: '0px',
               imageRendering: 'pixelated',
               boxShadow: '2px 2px 0px #654321'
             }}>
          <div className="text-amber-900 font-bold text-sm">
            Ronda {gameState.gameState?.currentRound || 1}
          </div>
          <div className="text-amber-700 text-xs">
            Turno: {getCurrentPlayerName()}
          </div>
        </div>
      </div>

      {/* Exit button */}
      <div className="absolute bottom-4 left-4 z-50">
        <Button
          onClick={onBackToMenu}
          className="h-10 text-sm pixel-text font-bold text-white pixel-scale-100"
          style={{
            backgroundImage: `url('/assets/TABLA HORIZONTAL.png')`,
            backgroundSize: '100% 100%',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            border: 'none',
            borderRadius: '0px',
            imageRendering: 'pixelated',
            textShadow: '1px 1px 0px #000000',
            boxShadow: 'none',
            minWidth: '150px'
          }}
        >
          SALIR
        </Button>
      </div>

      {/* Game scene */}
      <GameScene
        onBackToMenu={onBackToMenu}
        spectatorData={{
          teams: gameState.gameState?.teams || [],
          players: gameState.players,
          diceHistory: gameState.gameState?.diceHistory || [],
          currentRound: gameState.gameState?.currentRound || 1,
          currentPlayerId: gameState.gameState?.currentPlayerId || '',
          totalPlanks: gameState.totalPlanks,
          numTeams: gameState.numTeams,
          playersPerTeam: gameState.playersPerTeam,
          winningTeam: gameState.gameState?.winningTeam
        }}
        isSpectator={true}
      />
    </div>
  );
}