import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import logoImage from 'figma:asset/0101b48c9f79d80dde97bb3c168c4a5dc6641294.png';
import saloonBackdrop from 'figma:asset/5c306409b0afcca25652f55272945211f62a92ea.png';
import { FlickeringFlameCursor } from './FlickeringFlameCursor';

interface SpinIntroProps {
  onEnter: () => void;
}

export function SpinIntro({ onEnter }: SpinIntroProps) {
  const [showEnter, setShowEnter] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Detect mobile
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || 'ontouchstart' in window);
    };
    checkMobile();
    
    const enterTimer = setTimeout(() => {
      setShowEnter(true);
    }, 3000);

    return () => {
      clearTimeout(enterTimer);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-black overflow-hidden" style={{ cursor: isMobile ? 'auto' : 'none' }}>
      {/* Custom Flame Cursor - Desktop only */}
      {!isMobile && <FlickeringFlameCursor />}
      {/* Saloon Pole Backdrop - Blended */}
      <motion.div
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${saloonBackdrop})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.35
        }}
        animate={{
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
      />

      {/* Dark overlay for logo contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60" />

      {/* Animated fire background layers */}
      <div className="absolute inset-0">
        {/* Main fire glow - center */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(255,100,0,0.4) 0%, rgba(255,50,0,0.25) 40%, rgba(220,38,38,0.15) 60%, transparent 100%)'
          }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
        
        {/* Secondary fire glow - offset */}
        <motion.div
          className="absolute top-1/3 left-1/3 w-96 h-96 rounded-full blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(251,191,36,0.3) 0%, rgba(249,115,22,0.2) 50%, transparent 100%)'
          }}
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.3, 0.6, 0.3],
            x: [0, 50, 0],
            y: [0, -30, 0]
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />

        {/* Tertiary fire glow - opposite corner */}
        <motion.div
          className="absolute bottom-1/3 right-1/3 w-96 h-96 rounded-full blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(239,68,68,0.3) 0%, rgba(220,38,38,0.2) 50%, transparent 100%)'
          }}
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.4, 0.7, 0.4],
            x: [0, -50, 0],
            y: [0, 30, 0]
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1
          }}
        />

        {/* Floating embers - reduced for mobile performance */}
        {[...Array(isMobile ? 12 : 30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${1 + Math.random() * 4}px`,
              height: `${1 + Math.random() * 4}px`,
              background: i % 3 === 0 ? '#fbbf24' : i % 3 === 1 ? '#f97316' : '#dc2626',
              boxShadow: `0 0 ${8 + Math.random() * 12}px ${i % 3 === 0 ? 'rgba(251,191,36,0.9)' : i % 3 === 1 ? 'rgba(249,115,22,0.9)' : 'rgba(220,38,38,0.9)'}`
            }}
            animate={{
              y: [-20, -150 - Math.random() * 100],
              x: [(Math.random() - 0.5) * 50, (Math.random() - 0.5) * 100],
              opacity: [0, 1, 0],
              scale: [0.5, 1.5, 0]
            }}
            transition={{
              duration: 3 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 3,
              ease: 'easeOut'
            }}
          />
        ))}

        {/* Flame licks from bottom - reduced for mobile */}
        {[...Array(isMobile ? 6 : 12)].map((_, i) => {
          const flameColor = i % 3 === 0 ? '#f97316' : i % 3 === 1 ? '#dc2626' : '#fbbf24';
          const glowColor = i % 3 === 0 ? 'rgba(249,115,22,0.9)' : i % 3 === 1 ? 'rgba(220,38,38,0.9)' : 'rgba(251,191,36,0.9)';
          const size = 20 + (i % 3) * 8;
          
          return (
            <motion.div
              key={`flame-${i}`}
              className="absolute bottom-0"
              style={{
                left: `${5 + i * 8}%`,
              }}
              animate={{
                y: [0, -100 - Math.random() * 100, -200],
                opacity: [0, 0.8, 0],
                scaleY: [0.5, 1.2, 0.3],
                scaleX: [1, 0.8, 1.2]
              }}
              transition={{
                duration: 2 + Math.random() * 2,
                repeat: Infinity,
                delay: i * 0.15,
                ease: 'easeOut'
              }}
            >
              <svg 
                width={size} 
                height={size} 
                viewBox="0 0 24 24" 
                fill="none"
                style={{
                  filter: `drop-shadow(0 0 ${12 + (i % 3) * 4}px ${glowColor})`
                }}
              >
                <path 
                  d="M12 2C12 2 8 6 8 10C8 13 9.79 15 12 15C14.21 15 16 13 16 10C16 6 12 2 12 2Z" 
                  fill={flameColor}
                  opacity="0.9"
                />
                <path 
                  d="M12 6C12 6 10 8 10 10C10 11.5 10.9 12.5 12 12.5C13.1 12.5 14 11.5 14 10C14 8 12 6 12 6Z" 
                  fill="#fbbf24"
                  opacity="0.8"
                />
                <circle cx="12" cy="18" r="3" fill={flameColor} opacity="0.4" />
                <circle cx="12" cy="20" r="2" fill={flameColor} opacity="0.3" />
              </svg>
            </motion.div>
          );
        })}

        {/* Spiraling fire particles around logo area - reduced for mobile */}
        {[...Array(isMobile ? 4 : 8)].map((_, i) => {
          const angle = (i * 360) / 8;
          const radius = 200;
          return (
            <motion.div
              key={`spiral-${i}`}
              className="absolute top-1/2 left-1/2 w-3 h-3 rounded-full"
              style={{
                background: i % 2 === 0 ? '#f97316' : '#fbbf24',
                boxShadow: `0 0 15px ${i % 2 === 0 ? 'rgba(249,115,22,1)' : 'rgba(251,191,36,1)'}`,
              }}
              animate={{
                x: [
                  Math.cos((angle * Math.PI) / 180) * radius,
                  Math.cos(((angle + 360) * Math.PI) / 180) * radius,
                ],
                y: [
                  Math.sin((angle * Math.PI) / 180) * radius,
                  Math.sin(((angle + 360) * Math.PI) / 180) * radius,
                ],
                opacity: [0, 1, 1, 0],
                scale: [0, 1.5, 1.5, 0]
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                delay: i * 0.5,
                ease: 'linear'
              }}
            />
          );
        })}
      </div>

      {/* Logo with enhanced animations */}
      <div className="relative h-full flex items-center justify-center">
        <motion.div
          initial={{ scale: 0.5, opacity: 0, rotate: -10 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{
            duration: 1.5,
            ease: [0.34, 1.56, 0.64, 1]
          }}
          className="relative"
        >
          {/* Multi-layer pulsing glow behind logo */}
          <motion.div
            className="absolute inset-0 rounded-full blur-3xl"
            style={{
              background: 'radial-gradient(circle, rgba(255,100,0,0.6) 0%, rgba(249,115,22,0.4) 40%, transparent 70%)',
              transform: 'scale(1.5)'
            }}
            animate={{
              scale: [1.4, 1.6, 1.4],
              opacity: [0.5, 0.9, 0.5]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          />

          <motion.div
            className="absolute inset-0 rounded-full blur-2xl"
            style={{
              background: 'radial-gradient(circle, rgba(251,191,36,0.5) 0%, rgba(249,115,22,0.3) 50%, transparent 70%)',
              transform: 'scale(1.3)'
            }}
            animate={{
              scale: [1.2, 1.4, 1.2],
              opacity: [0.6, 1, 0.6],
              rotate: [0, 180, 360]
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'linear'
            }}
          />

          {/* Main logo with enhanced color pop */}
          <motion.img
            src={logoImage}
            alt="Spin & Spur Co."
            className="relative w-[400px] h-[400px] md:w-[550px] md:h-[550px] object-contain"
            style={{
              filter: 'drop-shadow(0 0 30px rgba(255,100,0,0.8)) saturate(1.4) brightness(1.1)',
            }}
            animate={{
              filter: [
                'drop-shadow(0 0 30px rgba(255,100,0,0.8)) saturate(1.4) brightness(1.1)',
                'drop-shadow(0 0 50px rgba(249,115,22,1)) saturate(1.5) brightness(1.2)',
                'drop-shadow(0 0 30px rgba(255,100,0,0.8)) saturate(1.4) brightness(1.1)'
              ]
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          />

          {/* Rope fire trail animation - enhanced */}
          <motion.div
            className="absolute top-[15%] right-[10%] w-40 h-40"
            initial={{ opacity: 0, scale: 0 }}>
            <motion.div 
              className="w-full h-full rounded-full"
              style={{
                background: 'radial-gradient(circle, rgba(255,200,0,0.9) 0%, rgba(255,100,0,0.6) 30%, rgba(255,50,0,0.3) 50%, transparent 70%)',
                filter: 'blur(12px)'
              }}
              animate={{
                opacity: [0, 0.8, 0],
                scale: [0.3, 2, 3],
                rotate: [0, 360]
              }}
              transition={{
                duration: 2.5,
                delay: 0.5,
                ease: 'easeOut'
              }}
            />
          </motion.div>

          {/* Fire burst sparks around logo - reduced for mobile */}
          {[...Array(isMobile ? 8 : 16)].map((_, i) => {
            const angle = (i * 360) / 16;
            const distance = 180 + Math.random() * 60;
            return (
              <motion.div
                key={`spark-${i}`}
                className="absolute w-2 h-2 rounded-full"
                style={{
                  top: '50%',
                  left: '50%',
                  background: i % 3 === 0 ? '#fbbf24' : i % 3 === 1 ? '#f97316' : '#dc2626',
                  boxShadow: `0 0 20px ${i % 3 === 0 ? 'rgba(251,191,36,1)' : i % 3 === 1 ? 'rgba(249,115,22,1)' : 'rgba(220,38,38,1)'}`
                }}
                initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                animate={{
                  opacity: [0, 1, 0],
                  scale: [0, 1.5, 0],
                  x: [0, Math.cos((angle * Math.PI) / 180) * distance],
                  y: [0, Math.sin((angle * Math.PI) / 180) * distance]
                }}
                transition={{
                  duration: 1.8,
                  delay: 0.5 + i * 0.05,
                  ease: 'easeOut'
                }}
              />
            );
          })}
        </motion.div>
      </div>

      {/* Enter button - Ember outlined and noticeable */}
      <AnimatePresence>
        {showEnter && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="absolute bottom-16 sm:bottom-20 left-1/2 -translate-x-1/2"
          >
            {/* Ember glow outline - pulsing */}
            <motion.div
              className="absolute inset-0 rounded-lg blur-md"
              style={{
                background: 'linear-gradient(135deg, rgba(249,115,22,0.6), rgba(251,191,36,0.5), rgba(220,38,38,0.4))',
                padding: '2px'
              }}
              animate={{
                opacity: [0.6, 0.9, 0.6],
                scale: [1, 1.03, 1]
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
            />

            <motion.button
              onClick={onEnter}
              className="relative group px-10 sm:px-12 py-3 sm:py-3.5 overflow-hidden rounded-lg border-2 bg-black/60 backdrop-blur-sm"
              style={{
                borderImage: 'linear-gradient(135deg, #f97316, #fbbf24, #dc2626) 1',
                boxShadow: '0 0 20px rgba(249,115,22,0.4), inset 0 0 20px rgba(0,0,0,0.6)'
              }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              {/* Ember sweep on hover */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-orange-500/15 to-transparent opacity-0 group-hover:opacity-100"
                animate={{
                  x: ['-100%', '100%']
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'linear'
                }}
              />

              {/* Floating ember particles around text */}
              {[...Array(4)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 rounded-full bg-orange-400"
                  style={{
                    left: `${20 + i * 20}%`,
                    top: '50%',
                    boxShadow: '0 0 8px rgba(251,191,36,0.9)'
                  }}
                  animate={{
                    y: [-8, -16, -8],
                    opacity: [0.3, 0.8, 0.3],
                    scale: [0.8, 1.2, 0.8]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.5,
                    ease: 'easeInOut'
                  }}
                />
              ))}
              
              {/* Text - Western Style */}
              <span 
                className="relative z-10 tracking-[0.25em] uppercase text-base sm:text-lg"
                style={{
                  fontFamily: "'Playfair Display SC', Georgia, serif",
                  fontWeight: 600,
                  background: 'linear-gradient(to bottom, #fbbf24, #f59e0b)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.9)) drop-shadow(0 0 12px rgba(251,191,36,0.5))'
                }}
              >
                Scoot' on In
              </span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
