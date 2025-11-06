import { motion } from 'framer-motion';
import { useState, useEffect, useId } from 'react';

export function FlickeringFlameCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const id = useId();
  const flameGradId = `flameCursorGrad-${id}`;
  const glowId = `flameCursorGlow-${id}`;

  useEffect(() => {
    // Don't show cursor on touch devices
    if ('ontouchstart' in window || window.innerWidth < 768) {
      return;
    }

    let rafId: number;
    const updateMousePosition = (e: MouseEvent) => {
      // Use RAF to throttle updates and reduce flickering
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
      rafId = requestAnimationFrame(() => {
        setMousePosition({ x: e.clientX, y: e.clientY });
        if (!isVisible) setIsVisible(true);
      });
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener('mousemove', updateMousePosition, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
      window.removeEventListener('mousemove', updateMousePosition);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <motion.div
      className="fixed pointer-events-none z-[10000]"
      style={{
        left: mousePosition.x,
        top: mousePosition.y,
        transform: 'translate(-50%, -50%)'
      }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2 }}
    >
      {/* Outer glow pulse */}
      <motion.div
        className="absolute inset-0 rounded-full blur-xl"
        style={{
          background: 'radial-gradient(circle, rgba(251,191,36,0.4) 0%, rgba(249,115,22,0.3) 40%, transparent 70%)',
          width: '60px',
          height: '60px',
          transform: 'translate(-50%, -50%)',
          left: '50%',
          top: '50%'
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.4, 0.6, 0.4]
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
      />

      {/* Main flame SVG */}
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative"
        style={{
          filter: 'drop-shadow(0 0 4px rgba(251,191,36,0.8))'
        }}
      >
        <defs>
          <linearGradient id={flameGradId} x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="30%" stopColor="#fbbf24" />
            <stop offset="60%" stopColor="#f97316" />
            <stop offset="100%" stopColor="#dc2626" />
          </linearGradient>
          <filter id={glowId} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Main flame body - flickers */}
        <motion.path
          d="M16 4 C14 6, 12 10, 12 14 C12 20, 14 24, 16 26 C18 24, 20 20, 20 14 C20 10, 18 6, 16 4 Z"
          fill={`url(#${flameGradId})`}
          filter={`url(#${glowId})`}
          animate={{
            d: [
              "M16 4 C14 6, 12 10, 12 14 C12 20, 14 24, 16 26 C18 24, 20 20, 20 14 C20 10, 18 6, 16 4 Z",
              "M16 3 C13.5 5.5, 11 10.5, 11 15 C11 21, 13.5 25, 16 27 C18.5 25, 21 21, 21 15 C21 10.5, 18.5 5.5, 16 3 Z",
              "M16 5 C14.5 6.5, 13 9.5, 13 13 C13 19, 14.5 23, 16 25 C17.5 23, 19 19, 19 13 C19 9.5, 17.5 6.5, 16 5 Z",
              "M16 4 C14 6, 12 10, 12 14 C12 20, 14 24, 16 26 C18 24, 20 20, 20 14 C20 10, 18 6, 16 4 Z"
            ],
            opacity: [0.95, 1, 0.9, 0.95]
          }}
          transition={{
            duration: 1.2,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />

        {/* Secondary flame layer - adds depth */}
        <motion.path
          d="M16 8 C15 9, 14 11, 14 14 C14 18, 15 21, 16 23 C17 21, 18 18, 18 14 C18 11, 17 9, 16 8 Z"
          fill="#fbbf24"
          opacity="0.7"
          animate={{
            scaleY: [1, 1.1, 0.95, 1],
            opacity: [0.7, 0.85, 0.6, 0.7]
          }}
          transition={{
            duration: 1,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.15
          }}
        />

        {/* Inner flame core - white hot center */}
        <motion.path
          d="M16 11 C15.5 12, 15 13, 15 15 C15 17, 15.5 19, 16 20 C16.5 19, 17 17, 17 15 C17 13, 16.5 12, 16 11 Z"
          fill="#fde68a"
          opacity="0.9"
          animate={{
            scaleY: [1, 1.15, 0.9, 1],
            opacity: [0.9, 1, 0.85, 0.9]
          }}
          transition={{
            duration: 0.8,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.3
          }}
        />

        {/* Flame wisp at top */}
        <motion.path
          d="M14.5 6 Q15.5 3, 16.5 2"
          stroke="#fbbf24"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
          opacity="0.8"
          animate={{
            d: [
              "M14.5 6 Q15.5 3, 16.5 2",
              "M14 5.5 Q15 2.5, 16 1.5",
              "M15 6.5 Q16 3.5, 17 2.5",
              "M14.5 6 Q15.5 3, 16.5 2"
            ],
            opacity: [0.8, 0.6, 0.9, 0.8]
          }}
          transition={{
            duration: 0.7,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
        
        <motion.path
          d="M17.5 6 Q16.5 3.5, 15.5 2.5"
          stroke="#f97316"
          strokeWidth="1.2"
          strokeLinecap="round"
          fill="none"
          opacity="0.7"
          animate={{
            d: [
              "M17.5 6 Q16.5 3.5, 15.5 2.5",
              "M18 5.5 Q17 3, 16 2",
              "M17 6.5 Q16 4, 15 3",
              "M17.5 6 Q16.5 3.5, 15.5 2.5"
            ],
            opacity: [0.7, 0.5, 0.8, 0.7]
          }}
          transition={{
            duration: 0.6,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.1
          }}
        />

        {/* Tiny sparks */}
        {[0, 1, 2].map((i) => (
          <motion.circle
            key={i}
            cx={12 + i * 4}
            cy={16 + i * 2}
            r="0.5"
            fill={i % 2 === 0 ? '#fbbf24' : '#f97316'}
            filter={`url(#${glowId})`}
            animate={{
              opacity: [0, 0.8, 0],
              cy: [16 + i * 2, 12 + i * 2, 8 + i * 2],
              scale: [0, 1, 0]
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              delay: i * 0.3,
              ease: 'easeOut'
            }}
          />
        ))}
      </svg>
    </motion.div>
  );
}
