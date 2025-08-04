import { useState } from "react";
import { Button } from "./UI/button";
import { Card, CardContent, CardHeader, CardTitle } from "./UI/card";
import { usePlayerStats } from "../hooks/usePlayerStats";
import Leaderboard from "./Leaderboard";

interface HabboUser {
  uniqueId: string;
  name: string;
  figureString: string;
  motto: string;
}

interface MainMenuProps {
  user: HabboUser;
  onGameModeSelect: (mode: 'local' | 'online' | 'private' | 'spectator') => void;
  onShowRules: () => void;
  onShowCredits: () => void;
}

export default function MainMenu({ user, onGameModeSelect, onShowRules, onShowCredits }: MainMenuProps) {
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  
  // Get real player stats for verified users
  const { stats, loading } = usePlayerStats(user.uniqueId);
  
  // Default stats for guest users or users without online game history
  const playerStats = stats ? {
    gamesPlayed: stats.gamesPlayed,
    firstPlaces: stats.gamesWon,
    totalScore: stats.totalPoints,
    level: Math.floor(stats.totalPoints / 100) + 1 // Simple level calculation
  } : {
    gamesPlayed: 0,
    firstPlaces: 0,
    totalScore: 0,
    level: 1
  };

  if (showLeaderboard) {
    return <Leaderboard onClose={() => setShowLeaderboard(false)} />;
  }

  return (
    <div 
      className="w-full h-full relative overflow-hidden"
      style={{
        backgroundImage: `url('/assets/fondo mosaico.png')`,
        backgroundRepeat: 'repeat',
        imageRendering: 'pixelated'
      }}
    >

      {/* Main content container */}
      <div className="w-full h-full flex justify-center items-center">
        {/* Left side - Player profile */}
        <div className="w-80 p-6 flex flex-col items-center justify-center">
          <div className="text-center p-6 pixel-text pixel-scale-50"
               style={{
                 background: '#F4E4BC',
                 border: '3px solid #8B4513',
                 borderRadius: '0px',
                 imageRendering: 'pixelated',
                 boxShadow: '4px 4px 0px #654321'
               }}>
            <div className="flex flex-col items-center space-y-3">
              {/* Player Habbo avatar */}
              <div className="flex items-center justify-center p-2">
                <img
                  src={`https://www.habbo.com/habbo-imaging/avatarimage?figure=${user.figureString}&gender=M&direction=2&head_direction=2&action=gesture=nrm&headonly=0&size=l`}
                  alt={`Avatar de ${user.name}`}
                  className="border-2 border-amber-900 bg-amber-100"
                  style={{
                    imageRendering: 'pixelated',
                    width: 'auto',
                    height: 'auto',
                    maxWidth: 'none',
                    maxHeight: 'none'
                  }}
                  onError={(e) => {
                    // Fallback to default avatar if image fails to load
                    const target = e.target as HTMLImageElement;
                    target.src = 'https://www.habbo.com/habbo-imaging/avatarimage?figure=hd-180-1001.ch-210-1189.lg-270-1189&gender=M&direction=2&head_direction=2&action=gesture=nrm&headonly=0&size=l';
                  }}
                />
              </div>
              
              {/* Player info */}
              <div className="text-amber-900">
                <h3 className="font-bold text-lg pixel-text">{user.name}</h3>
                <p className="text-sm pixel-text italic">"{user.motto}"</p>
              </div>

              {/* Player stats - Only show if user has played online games */}
              <div className="grid grid-cols-2 gap-2 w-full text-xs pixel-text text-amber-900">
                {loading && (
                  <div className="col-span-2 text-center text-amber-700 text-xs">
                    Cargando estadísticas...
                  </div>
                )}
                {!loading && !stats && (
                  <div className="col-span-2 text-center text-amber-700 text-xs">
                    ¡Juega online para ver tus estadísticas!
                  </div>
                )}
                {!loading && stats && (
                  <>
                    <div className="col-span-2 text-center text-amber-700 text-xs mb-1">
                      Ranking: #{stats.rank || '—'} | Racha: {stats.currentStreak}
                    </div>
                    {stats.gamesPlayed > 0 && (
                      <div className="col-span-2 text-center">
                        <div className="bg-green-100 border border-green-600 rounded px-2 py-1 inline-block">
                          <span className="text-xs text-green-800 font-bold" style={{ fontFamily: 'EXEPixelPerfect, monospace', fontSize: '10px' }}>
                            ÍNDICE: {(stats.totalPoints / stats.gamesPlayed).toFixed(1)}
                          </span>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
              
              {/* Stats buttons */}
              <div className="grid grid-cols-2 gap-2 w-full text-xs pixel-text text-amber-900">
                <Button 
                  className="h-8 text-xs pixel-text font-bold text-white pixel-scale-100"
                  style={{
                       backgroundImage: `url('/assets/RECUADROS DE MADERA.png')`,
                       backgroundSize: '100% 100%',
                       backgroundPosition: 'center',
                       backgroundRepeat: 'no-repeat',
                       border: 'none',
                       borderRadius: '0px',
                       imageRendering: 'pixelated',
                       fontSize: '10px',
                       textShadow: '1px 1px 0px #000000',
                       boxShadow: 'none'
                     }}>
                  {playerStats.gamesPlayed} PARTIDAS
                </Button>
                <Button 
                  className="h-8 text-xs pixel-text font-bold text-white pixel-scale-100"
                  style={{
                       backgroundImage: `url('/assets/RECUADROS DE MADERA.png')`,
                       backgroundSize: '100% 100%',
                       backgroundPosition: 'center',
                       backgroundRepeat: 'no-repeat',
                       border: 'none',
                       borderRadius: '0px',
                       imageRendering: 'pixelated',
                       fontSize: '10px',
                       textShadow: '1px 1px 0px #000000',
                       boxShadow: 'none'
                     }}>
                  {playerStats.firstPlaces} PRIMEROS
                </Button>
                <Button 
                  className="h-8 text-xs pixel-text font-bold text-white pixel-scale-100"
                  style={{
                       backgroundImage: `url('/assets/RECUADROS DE MADERA.png')`,
                       backgroundSize: '100% 100%',
                       backgroundPosition: 'center',
                       backgroundRepeat: 'no-repeat',
                       border: 'none',
                       borderRadius: '0px',
                       imageRendering: 'pixelated',
                       fontSize: '10px',
                       textShadow: '1px 1px 0px #000000',
                       boxShadow: 'none'
                     }}>
                  NIVEL {playerStats.level}
                </Button>
                <Button 
                  className="h-8 text-xs pixel-text font-bold text-white pixel-scale-100"
                  style={{
                       backgroundImage: `url('/assets/RECUADROS DE MADERA.png')`,
                       backgroundSize: '100% 100%',
                       backgroundPosition: 'center',
                       backgroundRepeat: 'no-repeat',
                       border: 'none',
                       borderRadius: '0px',
                       imageRendering: 'pixelated',
                       fontSize: '10px',
                       textShadow: '1px 1px 0px #000000',
                       boxShadow: 'none'
                     }}>
                  {playerStats.totalScore} PTS
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Center - Main menu */}
        <div className="w-full max-w-4xl flex flex-col items-center space-y-6">
          {/* Logo or title */}
          <div className="text-center mb-2">
            <img 
              src="/assets/titulo del juego.png" 
              alt="LA ISLA"
              className="mx-auto mb-6"
              style={{ 
                imageRendering: 'pixelated',
                width: 'auto',
                height: '100px'
              }}
            />
            <p className="text-4xl pixel-text font-bold text-yellow-300 pixel-scale-150 mb-8"
               style={{ 
                 textShadow: '3px 3px 0px #000000',
                 letterSpacing: '2px'
               }}>
              CONSTRUYE TU PUENTE
            </p>
          </div>

          {/* Game mode buttons - reorganized in a 2x2 grid */}
          <div className="grid grid-cols-2 gap-8 w-full max-w-2xl">
            {/* First row */}
            <Button 
              onClick={() => onGameModeSelect('local')}
              className="w-full h-20 text-lg pixel-text font-bold text-white pixel-scale-50"
              style={{
                backgroundImage: `url('/assets/TABLA HORIZONTAL.png')`,
                backgroundSize: '100% 100%',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
                border: 'none',
                borderRadius: '0px',
                imageRendering: 'pixelated',
                fontSize: '16px',
                textShadow: '2px 2px 0px #000000',
                boxShadow: 'none',
                transition: 'transform 0.1s'
              }}
              onMouseDown={(e) => e.currentTarget.style.transform = 'translateY(2px)'}
              onMouseUp={(e) => e.currentTarget.style.transform = 'translateY(0px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0px)'}
            >
              <div className="flex items-center justify-center space-x-2">
                <img 
                  src="/assets/MODO INDIVIDUAL.png" 
                  alt="Individual Mode Icon"
                  style={{ imageRendering: 'pixelated' }}
                />
                <span>MODO LOCAL</span>
              </div>
            </Button>

            <Button 
              onClick={() => onGameModeSelect('online')}
              className="w-full h-20 text-lg pixel-text font-bold text-white pixel-scale-50"
              style={{
                backgroundImage: `url('/assets/TABLA HORIZONTAL.png')`,
                backgroundSize: '100% 100%',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
                border: 'none',
                borderRadius: '0px',
                imageRendering: 'pixelated',
                fontSize: '16px',
                textShadow: '2px 2px 0px #000000',
                boxShadow: 'none',
                transition: 'transform 0.1s'
              }}
              onMouseDown={(e) => e.currentTarget.style.transform = 'translateY(2px)'}
              onMouseUp={(e) => e.currentTarget.style.transform = 'translateY(0px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0px)'}
            >
              <div className="flex items-center justify-center space-x-2">
                <img 
                  src="/assets/ICONO PROGRESO 2.png" 
                  alt="Multiplayer Icon"
                  style={{ imageRendering: 'pixelated' }}
                />
                <span>MODO ONLINE</span>
              </div>
            </Button>

            {/* Second row */}
            <Button 
              onClick={() => onGameModeSelect('private')}
              className="w-full h-20 text-lg pixel-text font-bold text-white pixel-scale-50"
              style={{
                backgroundImage: `url('/assets/TABLA HORIZONTAL.png')`,
                backgroundSize: '100% 100%',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
                border: 'none',
                borderRadius: '0px',
                imageRendering: 'pixelated',
                fontSize: '16px',
                textShadow: '2px 2px 0px #000000',
                boxShadow: 'none',
                transition: 'transform 0.1s'
              }}
              onMouseDown={(e) => e.currentTarget.style.transform = 'translateY(2px)'}
              onMouseUp={(e) => e.currentTarget.style.transform = 'translateY(0px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0px)'}
            >
              <div className="flex items-center justify-center space-x-2">
                <img 
                  src="/assets/PARTIDA PRIVADA.png" 
                  alt="Private Room Icon"
                  style={{ imageRendering: 'pixelated' }}
                />
                <span>SALA PRIVADA</span>
              </div>
            </Button>

            <Button 
              onClick={() => onGameModeSelect('spectator')}
              className="w-full h-20 text-lg pixel-text font-bold text-white pixel-scale-50"
              style={{
                backgroundImage: `url('/assets/TABLA HORIZONTAL.png')`,
                backgroundSize: '100% 100%',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
                border: 'none',
                borderRadius: '0px',
                imageRendering: 'pixelated',
                fontSize: '16px',
                textShadow: '2px 2px 0px #000000',
                boxShadow: 'none',
                transition: 'transform 0.1s'
              }}
              onMouseDown={(e) => e.currentTarget.style.transform = 'translateY(2px)'}
              onMouseUp={(e) => e.currentTarget.style.transform = 'translateY(0px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0px)'}
            >
              <div className="flex items-center justify-center space-x-2">
                <img 
                  src="/assets/MODO ESPECTADOS.png" 
                  alt="Spectator Mode Icon"
                  style={{ imageRendering: 'pixelated' }}
                />
                <span>MODO ESPECTADOR</span>
              </div>
            </Button>
          </div>

          {/* Secondary buttons - centered below the grid */}
          <div className="flex space-x-4 justify-center mt-6">
            <Button 
              onClick={() => setShowLeaderboard(true)}
              className="w-32 h-12 text-lg pixel-text font-bold text-white pixel-scale-100"
              style={{
                backgroundImage: `url('/assets/RECUADROS DE MADERA.png')`,
                backgroundSize: '100% 100%',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
                border: 'none',
                borderRadius: '0px',
                imageRendering: 'pixelated',
                fontSize: '14px',
                textShadow: '2px 2px 0px #000000',
                boxShadow: 'none',
                transition: 'transform 0.1s'
              }}
              onMouseDown={(e) => e.currentTarget.style.transform = 'translateY(2px)'}
              onMouseUp={(e) => e.currentTarget.style.transform = 'translateY(0px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0px)'}
            >
              <span>🏆 RANKING</span>
            </Button>
            
            <Button 
              onClick={onShowRules}
              className="w-32 h-12 text-lg pixel-text font-bold text-white pixel-scale-100"
              style={{
                backgroundImage: `url('/assets/RECUADROS DE MADERA.png')`,
                backgroundSize: '100% 100%',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
                border: 'none',
                borderRadius: '0px',
                imageRendering: 'pixelated',
                fontSize: '16px',
                textShadow: '2px 2px 0px #000000',
                boxShadow: 'none',
                transition: 'transform 0.1s'
              }}
              onMouseDown={(e) => e.currentTarget.style.transform = 'translateY(2px)'}
              onMouseUp={(e) => e.currentTarget.style.transform = 'translateY(0px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0px)'}
            >
              <div className="flex items-center justify-center space-x-2">
                <img 
                  src="/assets/reglas o dudas.png" 
                  alt="Rules Icon"
                  style={{ imageRendering: 'pixelated' }}
                />
                <span>REGLAS</span>
              </div>
            </Button>

            <Button 
              onClick={onShowCredits}
              className="w-32 h-12 text-lg pixel-text font-bold text-white pixel-scale-100"
              style={{
                backgroundImage: `url('/assets/RECUADROS DE MADERA.png')`,
                backgroundSize: '100% 100%',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
                border: 'none',
                borderRadius: '0px',
                imageRendering: 'pixelated',
                fontSize: '16px',
                textShadow: '2px 2px 0px #000000',
                boxShadow: 'none',
                transition: 'transform 0.1s'
              }}
              onMouseDown={(e) => e.currentTarget.style.transform = 'translateY(2px)'}
              onMouseUp={(e) => e.currentTarget.style.transform = 'translateY(0px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0px)'}
            >
              <div className="flex items-center justify-center space-x-2">
                <img 
                  src="/assets/creditos.png" 
                  alt="Credits Icon"
                  style={{ imageRendering: 'pixelated' }}
                />
                <span>CRÉDITOS</span>
              </div>
            </Button>
          </div>

          {/* Decorative shark and Habbo element */}
          <div className="flex justify-center mt-6">
            <img 
              src="/assets/tiburon y habbo.png" 
              alt="Tiburon y Habbo"
              className="opacity-90"
              style={{ 
                imageRendering: 'pixelated',
                filter: 'drop-shadow(2px 2px 4px rgba(0,0,0,0.5))'
              }}
            />
          </div>
        </div>

        {/* Right side - space for future content or decorative elements */}
        <div className="w-80 p-6 flex flex-col items-center justify-center">
          <div className="text-center text-amber-900 p-4 pixel-text pixel-scale-50"
               style={{
                 background: '#F4E4BC',
                 border: '3px solid #8B4513',
                 borderRadius: '0px',
                 imageRendering: 'pixelated',
                 boxShadow: '4px 4px 0px #654321'
               }}>
            <p className="text-xs pixel-text font-bold mb-2">LA ISLA PUEDE USAR LAS</p>
            <p className="text-xs pixel-text font-bold mb-1">MARCAS COMERCIALES Y</p>
            <p className="text-xs pixel-text font-bold mb-1">PROPIEDAD INTELECTUAL</p>
            <p className="text-xs pixel-text font-bold mb-1">DE HABBO, LO CUAL ESTÁ</p>
            <p className="text-xs pixel-text font-bold">PERMITIDO POR LA POLÍTICA</p>
            <p className="text-xs pixel-text font-bold">DEL SITIO DE FANS DE HABBO</p>
          </div>
        </div>
      </div>
    </div>
  );
}