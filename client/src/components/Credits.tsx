import { useState, useEffect } from "react";
import { Button } from "./UI/button";
import { fetchHabboUser, getHabboAvatarUrl } from "../lib/habboApi";

interface HabboUser {
  uniqueId: string;
  name: string;
  figureString: string;
  motto: string;
}

interface CreditsProps {
  onClose: () => void;
}

export default function Credits({ onClose }: CreditsProps) {
  const [mateplataUser, setMateplataUser] = useState<HabboUser | null>(null);
  const [josefauraUser, setJosefauraUser] = useState<HabboUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDevelopers = async () => {
      setLoading(true);
      try {
        // Fetch both developers' data in parallel
        const [mateplata, josefaura] = await Promise.all([
          fetchHabboUser("MatePlata"),
          fetchHabboUser(".:Josefaura:.")
        ]);
        
        setMateplataUser(mateplata);
        setJosefauraUser(josefaura);
      } catch (error) {
        console.error("Error fetching developer data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDevelopers();
  }, []);

  const getAvatarUrl = (figureString: string) => {
    return `https://www.habbo.com/habbo-imaging/avatarimage?figure=${figureString}&gender=M&direction=2&head_direction=2&action=gesture=nrm&headonly=0&size=l`;
  };

  const getFallbackAvatarUrl = () => {
    return 'https://www.habbo.com/habbo-imaging/avatarimage?figure=hd-180-1001.ch-210-1189.lg-270-1189&gender=M&direction=2&head_direction=2&action=gesture=nrm&headonly=0&size=l';
  };

  return (
    <div 
      className="w-full h-full relative overflow-hidden"
      style={{
        backgroundImage: `url('/assets/fondo mosaico.png')`,
        backgroundRepeat: 'repeat',
        imageRendering: 'pixelated'
      }}
    >
      {/* Header with title */}
      <div className="w-full flex justify-center pt-12 mb-8">
        <div className="text-center"
             style={{
               background: '#F4E4BC',
               border: '4px solid #8B4513',
               borderRadius: '0px',
               imageRendering: 'pixelated',
               boxShadow: '6px 6px 0px #654321',
               padding: '20px 40px'
             }}>
          <h1 className="text-6xl font-bold text-amber-900 pixel-scale-150"
              style={{ 
                fontFamily: 'EXEPixelPerfect, monospace',
                textShadow: '3px 3px 0px #000000',
                letterSpacing: '4px'
              }}>
            CRÉDITOS
          </h1>
        </div>
      </div>

      {/* Main content container */}
      <div className="w-full flex justify-center items-center px-8">
        <div className="w-full max-w-6xl">
          {loading ? (
            <div className="text-center">
              <div className="text-4xl font-bold text-yellow-300 pixel-scale-150"
                   style={{ 
                     fontFamily: 'EXEPixelPerfect, monospace',
                     textShadow: '3px 3px 0px #000000'
                   }}>
                CARGANDO DESARROLLADORES...
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-16">
              {/* MatePlata - Creator */}
              <div className="flex flex-col items-center">
                <div className="text-center p-8"
                     style={{
                       background: '#F4E4BC',
                       border: '4px solid #8B4513',
                       borderRadius: '0px',
                       imageRendering: 'pixelated',
                       boxShadow: '6px 6px 0px #654321',
                       minHeight: '400px',
                       display: 'flex',
                       flexDirection: 'column',
                       justifyContent: 'center',
                       alignItems: 'center'
                     }}>
                  
                  {/* Avatar */}
                  <div className="mb-6 p-4"
                       style={{
                         background: '#E6D3A3',
                         border: '3px solid #8B4513',
                         borderRadius: '0px',
                         imageRendering: 'pixelated',
                         boxShadow: '4px 4px 0px #654321'
                       }}>
                    <img
                      src={mateplataUser ? getAvatarUrl(mateplataUser.figureString) : getFallbackAvatarUrl()}
                      alt="Avatar de MatePlata"
                      className="border-2 border-amber-900"
                      style={{
                        imageRendering: 'pixelated',
                        width: 'auto',
                        height: 'auto',
                        maxWidth: 'none',
                        maxHeight: 'none',
                        transform: 'scale(1.2)'
                      }}
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = getFallbackAvatarUrl();
                      }}
                    />
                  </div>
                  
                  {/* Name */}
                  <div className="mb-4">
                    <h2 className="text-4xl font-bold text-amber-900 pixel-scale-100"
                        style={{ 
                          fontFamily: 'EXEPixelPerfect, monospace',
                          textShadow: '2px 2px 0px #000000',
                          letterSpacing: '2px'
                        }}>
                      {mateplataUser?.name || "MatePlata"}
                    </h2>
                  </div>
                  
                  {/* Role */}
                  <div className="text-center"
                       style={{
                         backgroundImage: `url('/assets/RECUADROS DE MADERA.png')`,
                         backgroundSize: '100% 100%',
                         backgroundPosition: 'center',
                         backgroundRepeat: 'no-repeat',
                         padding: '12px 24px',
                         imageRendering: 'pixelated'
                       }}>
                    <p className="text-2xl font-bold text-white pixel-scale-100"
                       style={{ 
                         fontFamily: 'EXEPixelPerfect, monospace',
                         textShadow: '2px 2px 0px #000000',
                         letterSpacing: '1px'
                       }}>
                      CREADOR DEL JUEGO
                    </p>
                  </div>
                  
                  {/* Motto if available */}
                  {mateplataUser?.motto && (
                    <div className="mt-4">
                      <p className="text-sm text-amber-700 italic pixel-scale-50"
                         style={{ 
                           fontFamily: 'EXEPixelPerfect, monospace'
                         }}>
                        "{mateplataUser.motto}"
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* .:Josefaura:. - Collaborator */}
              <div className="flex flex-col items-center">
                <div className="text-center p-8"
                     style={{
                       background: '#F4E4BC',
                       border: '4px solid #8B4513',
                       borderRadius: '0px',
                       imageRendering: 'pixelated',
                       boxShadow: '6px 6px 0px #654321',
                       minHeight: '400px',
                       display: 'flex',
                       flexDirection: 'column',
                       justifyContent: 'center',
                       alignItems: 'center'
                     }}>
                  
                  {/* Avatar */}
                  <div className="mb-6 p-4"
                       style={{
                         background: '#E6D3A3',
                         border: '3px solid #8B4513',
                         borderRadius: '0px',
                         imageRendering: 'pixelated',
                         boxShadow: '4px 4px 0px #654321'
                       }}>
                    <img
                      src={josefauraUser ? getAvatarUrl(josefauraUser.figureString) : getFallbackAvatarUrl()}
                      alt="Avatar de .:Josefaura:."
                      className="border-2 border-amber-900"
                      style={{
                        imageRendering: 'pixelated',
                        width: 'auto',
                        height: 'auto',
                        maxWidth: 'none',
                        maxHeight: 'none',
                        transform: 'scale(1.2)'
                      }}
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = getFallbackAvatarUrl();
                      }}
                    />
                  </div>
                  
                  {/* Name */}
                  <div className="mb-4">
                    <h2 className="text-4xl font-bold text-amber-900 pixel-scale-100"
                        style={{ 
                          fontFamily: 'EXEPixelPerfect, monospace',
                          textShadow: '2px 2px 0px #000000',
                          letterSpacing: '2px'
                        }}>
                      {josefauraUser?.name || ".:Josefaura:."}
                    </h2>
                  </div>
                  
                  {/* Role */}
                  <div className="text-center"
                       style={{
                         backgroundImage: `url('/assets/RECUADROS DE MADERA.png')`,
                         backgroundSize: '100% 100%',
                         backgroundPosition: 'center',
                         backgroundRepeat: 'no-repeat',
                         padding: '12px 24px',
                         imageRendering: 'pixelated'
                       }}>
                    <p className="text-2xl font-bold text-white pixel-scale-100"
                       style={{ 
                         fontFamily: 'EXEPixelPerfect, monospace',
                         textShadow: '2px 2px 0px #000000',
                         letterSpacing: '1px'
                       }}>
                      COLABORADOR DESTACADO
                    </p>
                  </div>
                  
                  {/* Motto if available */}
                  {josefauraUser?.motto && (
                    <div className="mt-4">
                      <p className="text-sm text-amber-700 italic pixel-scale-50"
                         style={{ 
                           fontFamily: 'EXEPixelPerfect, monospace'
                         }}>
                        "{josefauraUser.motto}"
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer with thank you message */}
      <div className="w-full flex justify-center mt-12 mb-8">
        <div className="text-center p-6"
             style={{
               background: '#F4E4BC',
               border: '3px solid #8B4513',
               borderRadius: '0px',
               imageRendering: 'pixelated',
               boxShadow: '4px 4px 0px #654321',
               maxWidth: '600px'
             }}>
          <p className="text-3xl font-bold text-amber-900 pixel-scale-100 mb-2"
             style={{ 
               fontFamily: 'EXEPixelPerfect, monospace',
               textShadow: '2px 2px 0px #000000'
             }}>
            ¡GRACIAS POR JUGAR!
          </p>
          <p className="text-lg text-amber-700 pixel-scale-50"
             style={{ 
               fontFamily: 'EXEPixelPerfect, monospace'
             }}>
            Disfruta construyendo puentes hacia la isla
          </p>
        </div>
      </div>

      {/* Back to Menu Button - Positioned like Rules component */}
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

      {/* Decorative elements */}
      <div className="absolute bottom-6 right-6 opacity-80">
        <img 
          src="/assets/tiburon y habbo.png" 
          alt="Decoración"
          style={{ 
            imageRendering: 'pixelated',
            transform: 'scale(0.7)',
            filter: 'drop-shadow(2px 2px 4px rgba(0,0,0,0.5))'
          }}
        />
      </div>
    </div>
  );
}