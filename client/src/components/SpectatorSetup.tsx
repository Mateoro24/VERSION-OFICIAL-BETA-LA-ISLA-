import { useState, useEffect } from 'react';
import { Button } from './UI/button';

interface ActiveGame {
  id: string;
  hostName: string;
  numTeams: number;
  playersPerTeam: number;
  totalPlanks: number;
  currentPlayers: number;
  maxPlayers: number;
  createdAt: string;
  gameState: {
    currentRound: number;
    currentPlayerName: string;
    teams: Array<{
      id: string;
      color: string;
      planksToIsland: number;
      playerCount: number;
    }>;
  };
}

interface SpectatorSetupProps {
  onBackToMenu: () => void;
  onStartSpectating: (gameId: string) => void;
}

export default function SpectatorSetup({ onBackToMenu, onStartSpectating }: SpectatorSetupProps) {
  const [activeGames, setActiveGames] = useState<ActiveGame[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchActiveGames();
    const interval = setInterval(fetchActiveGames, 2000); // Update every 2 seconds
    return () => clearInterval(interval);
  }, []);

  const fetchActiveGames = async () => {
    try {
      const response = await fetch('/api/rooms/active');
      if (!response.ok) {
        throw new Error('Error al obtener partidas activas');
      }
      const data = await response.json();
      setActiveGames(data.activeGames);
      setError(null);
    } catch (err) {
      setError('Error al cargar partidas activas');
      console.error('Error fetching active games:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatTimeAgo = (createdAt: string) => {
    const now = new Date();
    const created = new Date(createdAt);
    const diffMinutes = Math.floor((now.getTime() - created.getTime()) / (1000 * 60));
    
    if (diffMinutes < 1) return 'Recién iniciada';
    if (diffMinutes === 1) return '1 minuto';
    if (diffMinutes < 60) return `${diffMinutes} minutos`;
    
    const hours = Math.floor(diffMinutes / 60);
    if (hours === 1) return '1 hora';
    return `${hours} horas`;
  };

  const getProgressBar = (team: any, totalPlanks: number) => {
    const percentage = (team.planksToIsland / totalPlanks) * 100;
    return (
      <div className="w-full bg-gray-700 rounded-full h-2 mt-1">
        <div 
          className="h-2 rounded-full transition-all duration-300"
          style={{
            width: `${percentage}%`,
            backgroundColor: getTeamColorHex(team.color)
          }}
        />
      </div>
    );
  };

  const getTeamColorHex = (colorName: string) => {
    const colors: Record<string, string> = {
      'Rojo': '#ef4444',
      'Azul': '#3b82f6',
      'Verde': '#22c55e',
      'Amarillo': '#eab308',
      'Púrpura': '#a855f7',
      'Naranja': '#f97316'
    };
    return colors[colorName] || '#6b7280';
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
          <div className="text-amber-900 text-xl font-bold">CARGANDO PARTIDAS...</div>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="w-full h-full overflow-hidden"
      style={{
        backgroundImage: `url('/assets/fondo mosaico.png')`,
        backgroundRepeat: 'repeat',
        imageRendering: 'pixelated'
      }}
    >
      <div className="flex flex-col h-full">
        {/* Title */}
        <div className="flex-shrink-0 flex justify-center py-4">
          <img 
            src="/assets/TITULO.png" 
            alt="LA ISLA"
            className="max-h-16 object-contain"
            style={{ imageRendering: 'pixelated' }}
          />
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col items-center justify-center px-4">
          <div className="w-full max-w-4xl p-6 pixel-text pixel-scale-50"
               style={{
                 background: '#F4E4BC',
                 border: '3px solid #8B4513',
                 borderRadius: '0px',
                 imageRendering: 'pixelated',
                 boxShadow: '4px 4px 0px #654321'
               }}>
            
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-amber-900 pixel-text pixel-scale-100">
                MODO ESPECTADOR
              </h2>
              <p className="text-amber-700 pixel-text mt-2">
                Selecciona una partida activa para observar
              </p>
            </div>

            {error && (
              <div className="mb-4 p-3 bg-red-200 border-2 border-red-600 text-red-800 text-center pixel-text">
                {error}
              </div>
            )}

            {activeGames.length === 0 ? (
              <div className="text-center py-8">
                <div className="text-amber-800 pixel-text text-lg font-bold mb-2">
                  NO HAY PARTIDAS ACTIVAS
                </div>
                <div className="text-amber-700 pixel-text text-sm">
                  No hay partidas en curso disponibles para observar
                </div>
              </div>
            ) : (
              <div className="space-y-4 max-h-80 overflow-y-auto">
                {activeGames.map((game) => (
                  <div 
                    key={game.id}
                    className="p-4 border-2 border-amber-600 bg-amber-50"
                    style={{ imageRendering: 'pixelated' }}
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <div className="text-amber-900 font-bold pixel-text">
                          Sala de {game.hostName}
                        </div>
                        <div className="text-amber-700 text-sm pixel-text">
                          {game.numTeams} equipos • {game.playersPerTeam} jugadores/equipo
                        </div>
                        <div className="text-amber-600 text-xs pixel-text">
                          Ronda {game.gameState.currentRound} • Turno: {game.gameState.currentPlayerName}
                        </div>
                        <div className="text-amber-600 text-xs pixel-text">
                          Iniciada hace {formatTimeAgo(game.createdAt)}
                        </div>
                      </div>
                      
                      <Button
                        onClick={() => onStartSpectating(game.id)}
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
                          minWidth: '120px'
                        }}
                      >
                        OBSERVAR
                      </Button>
                    </div>

                    {/* Teams progress */}
                    <div className="grid grid-cols-2 gap-2">
                      {game.gameState.teams.map((team) => (
                        <div key={team.id} className="text-xs">
                          <div className="flex justify-between text-amber-800 pixel-text">
                            <span>Equipo {team.color}</span>
                            <span>{team.planksToIsland}/{game.totalPlanks}</span>
                          </div>
                          {getProgressBar(team, game.totalPlanks)}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Back button */}
            <div className="flex justify-center mt-6">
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
        </div>
      </div>
    </div>
  );
}