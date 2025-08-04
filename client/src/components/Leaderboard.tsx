import { useLeaderboard, LeaderboardEntry } from "../hooks/usePlayerStats";
import { Card, CardContent, CardHeader, CardTitle } from "./UI/card";
import { Button } from "./UI/button";

interface LeaderboardProps {
  onClose: () => void;
}

export default function Leaderboard({ onClose }: LeaderboardProps) {
  const { leaderboard, loading, error } = useLeaderboard(20);

  return (
    <div 
      className="w-full h-full flex items-center justify-center p-4 relative overflow-hidden"
      style={{
        backgroundImage: `url('/assets/fondo mosaico.png')`,
        backgroundRepeat: 'repeat',
        imageRendering: 'pixelated'
      }}
    >
      {/* Back to Menu Button - Positioned in top-left corner */}
      <div className="absolute top-4 left-4 z-50">
        <button
          onClick={onClose}
          className="relative group"
          style={{
            backgroundImage: `url('/assets/TABLA HORIZONTAL.png')`,
            backgroundSize: 'contain',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
            width: '220px',
            height: '60px',
            imageRendering: 'pixelated',
            border: 'none',
            cursor: 'pointer',
            transition: 'transform 0.1s'
          }}
          onMouseDown={(e) => e.currentTarget.style.transform = 'translateY(2px)'}
          onMouseUp={(e) => e.currentTarget.style.transform = 'translateY(0px)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0px)'}
        >
          <span 
            className="absolute inset-0 flex items-center justify-center text-white font-bold text-lg"
            style={{ 
              textShadow: '2px 2px 0px #000000',
              fontFamily: 'EXEPixelPerfect, monospace'
            }}
          >
            ⬅ VOLVER AL MENÚ
          </span>
        </button>
      </div>
      <Card className="w-full max-w-4xl text-amber-900 shadow-2xl relative z-10 max-h-[90vh] overflow-hidden"
            style={{
              background: '#F4E4BC',
              border: '4px solid #8B4513',
              borderRadius: '0px',
              imageRendering: 'pixelated',
              boxShadow: '8px 8px 0px #654321'
            }}>
        <CardHeader className="text-center border-b-2 border-amber-800">
          <CardTitle className="text-2xl font-bold text-amber-900 mb-2" style={{ fontFamily: 'EXEPixelPerfect, monospace', fontSize: '24px', imageRendering: 'pixelated' }}>
            🏆 TABLA DE CLASIFICACIÓN GLOBAL
          </CardTitle>
          <p className="text-xl font-bold text-amber-800" style={{ fontFamily: 'EXEPixelPerfect, monospace', fontSize: '20px', imageRendering: 'pixelated', textShadow: '2px 2px 0px #F4E4BC' }}>
            Solo jugadores verificados de Habbo Origins (partidas online)
          </p>
          <p className="text-lg font-bold text-green-800 mt-2" style={{ fontFamily: 'EXEPixelPerfect, monospace', fontSize: '18px', imageRendering: 'pixelated', textShadow: '2px 2px 0px #F4E4BC' }}>
            📊 Ranking por: ÍNDICE (puntos/partida) → % Victorias → Partidas Jugadas → Orden Alfabético
          </p>
        </CardHeader>
        
        <CardContent className="p-6 overflow-y-auto max-h-[60vh]">
          {loading && (
            <div className="text-center text-amber-700 text-lg pixel-text">
              Cargando clasificación...
            </div>
          )}
          
          {error && (
            <div className="text-center text-red-700 text-lg pixel-text">
              Error: {error}
            </div>
          )}
          
          {!loading && !error && leaderboard.length === 0 && (
            <div className="text-center text-amber-700 text-lg pixel-text">
              No hay estadísticas disponibles aún.
              ¡Sé el primero en jugar online!
            </div>
          )}
          
          {!loading && !error && leaderboard.length > 0 && (
            <div className="space-y-3">
              {leaderboard.map((player, index) => (
                <div 
                  key={player.id}
                  className={`flex items-center p-4 rounded border-2 ${
                    index === 0 ? 'bg-yellow-100 border-yellow-600' :
                    index === 1 ? 'bg-gray-100 border-gray-600' :
                    index === 2 ? 'bg-orange-100 border-orange-600' :
                    'bg-amber-50 border-amber-400'
                  }`}
                  style={{ imageRendering: 'pixelated' }}
                >
                  {/* Rank */}
                  <div className="flex-shrink-0 w-12 text-center">
                    <span className={`text-3xl font-bold ${
                      index === 0 ? 'text-yellow-600' :
                      index === 1 ? 'text-gray-600' :
                      index === 2 ? 'text-orange-600' :
                      'text-amber-800'
                    }`} style={{ fontFamily: 'EXEPixelPerfect, monospace', fontSize: '24px', imageRendering: 'pixelated' }}>
                      {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${player.rank}`}
                    </span>
                  </div>
                  
                  {/* Avatar */}
                  <div className="flex-shrink-0 mx-4">
                    <img
                      src={`https://www.habbo.com/habbo-imaging/avatarimage?figure=${player.figureString}&gender=M&direction=2&head_direction=2&action=gesture=nrm&headonly=1&size=m`}
                      alt={`Avatar de ${player.habboUsername}`}
                      className="border border-amber-600 rounded"
                      style={{
                        imageRendering: 'pixelated',
                        width: 'auto',
                        height: 'auto',
                        maxWidth: 'none',
                        maxHeight: 'none'
                      }}
                    />
                  </div>
                  
                  {/* Player info */}
                  <div className="flex-grow">
                    <h3 className="text-2xl font-bold text-amber-900" style={{ fontFamily: 'EXEPixelPerfect, monospace', fontSize: '24px', imageRendering: 'pixelated', textShadow: '2px 2px 0px #F4E4BC' }}>
                      {player.habboUsername}
                    </h3>
                    <div className="text-lg font-bold text-amber-800 grid grid-cols-2 gap-2 mt-2" style={{ fontFamily: 'EXEPixelPerfect, monospace', fontSize: '18px', imageRendering: 'pixelated', textShadow: '1px 1px 0px #F4E4BC' }}>
                      <span>Puntos: {player.totalPoints}</span>
                      <span>Victorias: {player.gamesWon}</span>
                      <span>Partidas: {player.gamesPlayed}</span>
                      <span>% Victoria: {player.winRate}%</span>
                    </div>
                  </div>
                  
                  {/* Index Score - Primary ranking criterion */}
                  <div className="flex-shrink-0 mx-4 text-center">
                    <div className="bg-green-100 border-2 border-green-600 rounded px-4 py-3" style={{ imageRendering: 'pixelated' }}>
                      <div className="text-2xl font-bold text-green-800" style={{ fontFamily: 'EXEPixelPerfect, monospace', fontSize: '24px', imageRendering: 'pixelated', textShadow: '2px 2px 0px #F0F9FF' }}>
                        {player.averagePointsDisplay}
                      </div>
                      <div className="text-base font-bold text-green-700" style={{ fontFamily: 'EXEPixelPerfect, monospace', fontSize: '16px', imageRendering: 'pixelated' }}>
                        ÍNDICE
                      </div>
                    </div>
                  </div>
                  
                  {/* Streak info */}
                  <div className="flex-shrink-0 text-right">
                    <div className="text-lg font-bold text-amber-800" style={{ fontFamily: 'EXEPixelPerfect, monospace', fontSize: '18px', imageRendering: 'pixelated', textShadow: '1px 1px 0px #F4E4BC' }}>
                      <div>Racha: {player.currentStreak}</div>
                      <div>Mejor: {player.bestStreak}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
        
      </Card>
    </div>
  );
}