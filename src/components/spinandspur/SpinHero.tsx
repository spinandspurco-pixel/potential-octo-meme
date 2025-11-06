import { motion } from 'framer-motion';
import { ArrowDown, Instagram } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Button } from '../ui/button';
import { GlowingSpurIcon, LassoIcon, CowboyBootIcon, PlayingCardIcon } from './CustomIcons';

export function SpinHero() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || 'ontouchstart' in window);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const scrollToNext = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black"
    >
      {/* Layered smoky texture backgrounds - desert sunset tones */}
      <div className="absolute inset-0">
        {/* Base dark layer */}
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950 via-stone-900 to-black" />
        
        {/* Rich leather/wood texture overlay */}
        <div 
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage: `
              linear-gradient(45deg, rgba(120,53,15,0.3) 25%, transparent 25%),
              linear-gradient(-45deg, rgba(120,53,15,0.3) 25%, transparent 25%),
              linear-gradient(45deg, transparent 75%, rgba(120,53,15,0.3) 75%),
              linear-gradient(-45deg, transparent 75%, rgba(120,53,15,0.3) 75%)
            `,
            backgroundSize: '60px 60px',
            backgroundPosition: '0 0, 0 30px, 30px -30px, -30px 0px'
          }}
        />

        {/* Desert sunset gradient - warm tones */}
        <div className="absolute inset-0 bg-gradient-to-br from-amber-950/40 via-orange-950/50 to-red-950/60" />
        
        {/* Animated smoke layers */}
        <motion.div
          className="absolute inset-0 opacity-20"
          style={{
            background: 'radial-gradient(ellipse at 20% 30%, rgba(139,69,19,0.6) 0%, transparent 50%)',
            filter: 'blur(60px)'
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.15, 0.25, 0.15],
            x: [-20, 20, -20]
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
        <motion.div
          className="absolute inset-0 opacity-20"
          style={{
            background: 'radial-gradient(ellipse at 80% 60%, rgba(92,54,15,0.5) 0%, transparent 50%)',
            filter: 'blur(70px)'
          }}
          animate={{
            scale: [1.1, 1, 1.1],
            opacity: [0.18, 0.28, 0.18],
            x: [20, -20, 20]
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
      </div>

      {/* Fire glow effects - pulsing embers behind content - responsive sizing */}
      <div className="absolute inset-0 overflow-hidden z-10">
        <motion.div
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
          className="absolute top-0 right-1/4 rounded-full"
          style={{
            width: isMobile ? '300px' : '800px',
            height: isMobile ? '300px' : '800px',
            background: 'radial-gradient(circle, rgba(255,100,0,0.4) 0%, rgba(220,38,38,0.2) 50%, transparent 70%)',
            filter: isMobile ? 'blur(60px)' : 'blur(90px)'
          }}
        />
        <motion.div
          animate={{
            scale: [1.3, 1, 1.3],
            opacity: [0.25, 0.5, 0.25]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
          className="absolute bottom-0 left-1/4 rounded-full"
          style={{
            width: isMobile ? '250px' : '700px',
            height: isMobile ? '250px' : '700px',
            background: 'radial-gradient(circle, rgba(249,115,22,0.4) 0%, rgba(251,191,36,0.25) 50%, transparent 70%)',
            filter: isMobile ? 'blur(50px)' : 'blur(90px)'
          }}
        />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.4, 0.2],
            x: isMobile ? [0, 30, 0] : [0, 100, 0]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
          className="absolute top-1/2 left-1/2 rounded-full"
          style={{
            width: isMobile ? '200px' : '600px',
            height: isMobile ? '200px' : '600px',
            background: 'radial-gradient(circle, rgba(255,80,0,0.35) 0%, rgba(255,50,0,0.15) 50%, transparent 70%)',
            filter: isMobile ? 'blur(40px)' : 'blur(80px)'
          }}
        />

        {/* Floating embers - glowing particles rising - reduced count for mobile */}
        {[...Array(isMobile ? 15 : 50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${100 + Math.random() * 20}%`,
              width: i % 5 === 0 ? '4px' : i % 3 === 0 ? '3px' : '2px',
              height: i % 5 === 0 ? '4px' : i % 3 === 0 ? '3px' : '2px',
              background: i % 4 === 0 ? '#fbbf24' : i % 4 === 1 ? '#f97316' : i % 4 === 2 ? '#ef4444' : '#fb923c',
              boxShadow: `0 0 ${12 + Math.random() * 12}px ${
                i % 4 === 0 ? 'rgba(251,191,36,1)' : i % 4 === 1 ? 'rgba(249,115,22,1)' : i % 4 === 2 ? 'rgba(239,68,68,1)' : 'rgba(251,146,60,1)'
              }`
            }}
            animate={{
              y: [-50, -1300],
              x: [0, (Math.random() - 0.5) * 180],
              opacity: [0, 0.8, 1, 0.8, 0],
              scale: [0, 1.5, 1.2, 1, 0]
            }}
            transition={{
              duration: 4 + Math.random() * 5,
              repeat: Infinity,
              delay: Math.random() * 6,
              ease: 'easeOut'
            }}
          />
        ))}

        {/* Subtle sparkles - minimal shimmer effect - reduced for mobile */}
        {[...Array(isMobile ? 8 : 20)].map((_, i) => (
          <motion.div
            key={`sparkle-${i}`}
            className="absolute"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: '1.5px',
              height: '1.5px',
              background: i % 2 === 0 ? '#fbbf24' : '#fde68a',
              borderRadius: '50%',
              boxShadow: `0 0 8px ${i % 2 === 0 ? 'rgba(251,191,36,0.7)' : 'rgba(253,230,138,0.6)'}`
            }}
            animate={{
              opacity: [0, 0.6, 0],
              scale: [0, 1.2, 0]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: 'easeInOut'
            }}
          />
        ))}

        {/* Subtle western icon motifs floating in background - less obtrusive */}
        {[
          { Icon: GlowingSpurIcon, pos: { left: '10%', top: '20%' } },
          { Icon: LassoIcon, pos: { right: '15%', top: '30%' } },
          { Icon: GlowingSpurIcon, pos: { left: '8%', bottom: '25%' } },
          { Icon: LassoIcon, pos: { right: '12%', bottom: '22%' } }
        ].map((item, i) => (
          <motion.div
            key={`icon-${i}`}
            className="absolute"
            style={{ ...item.pos, opacity: 0.025 }}
            animate={{
              y: [0, -15, 0],
              opacity: [0.02, 0.04, 0.02]
            }}
            transition={{
              duration: 12 + i * 2,
              repeat: Infinity,
              delay: i * 2,
              ease: 'easeInOut'
            }}
          >
            <item.Icon className="text-amber-400 w-16 h-16 md:w-20 md:h-20" />
          </motion.div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.div
            className="inline-block mb-4 md:mb-6 relative"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            {/* Animated glow behind badge */}
            <motion.div 
              className="absolute inset-0 bg-gradient-to-r from-orange-500/40 to-red-500/40 blur-xl rounded-full"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.6, 0.3]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
            />
            <div className="relative bg-gradient-to-r from-orange-500/20 via-red-500/20 to-pink-500/20 backdrop-blur-sm border border-orange-500/50 rounded-full px-4 py-1.5 md:px-6 md:py-2 flex items-center gap-2 md:gap-3 justify-center">
              <GlowingSpurIcon className="text-amber-400 w-4 h-4 md:w-5 md:h-5" />
              <span className="text-amber-400 tracking-[0.2em] md:tracking-[0.25em] uppercase text-xs md:text-sm">Ranch Pole Saloon</span>
              <GlowingSpurIcon className="text-amber-400 w-4 h-4 md:w-5 md:h-5" />
            </div>
          </motion.div>

          <motion.p
            className="text-lg sm:text-xl md:text-2xl lg:text-3xl mb-6 md:mb-8 tracking-[0.15em] md:tracking-[0.2em] px-2"
            style={{
              background: 'linear-gradient(to right, #fbbf24, #f97316, #ec4899)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ 
              opacity: 1, 
              y: 0,
              textShadow: [
                '0 0 30px rgba(251,191,36,0.4)',
                '0 0 50px rgba(251,191,36,0.6)',
                '0 0 30px rgba(251,191,36,0.4)'
              ]
            }}
            transition={{ 
              opacity: { duration: 0.8, delay: 0.6 },
              y: { duration: 0.8, delay: 0.6 },
              textShadow: { duration: 3, repeat: Infinity, ease: 'easeInOut' }
            }}
          >
            BORN FROM FIRE, BUILT FOR THE STAGE
          </motion.p>

          <motion.p
            className="text-base sm:text-lg md:text-xl text-gray-200 mb-8 md:mb-12 max-w-3xl mx-auto leading-relaxed px-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            Where Coyote Ugly meets the Wild, Wild West. Experience pole dancing with a luxe-western twist 
            at our ranch-based studio in Merricks North.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center items-center mb-8 md:mb-12 px-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            {/* View Classes Button - Refined */}
            <motion.button
              className="group relative px-6 py-3 sm:px-8 sm:py-3.5 md:px-10 md:py-4 bg-black/60 backdrop-blur-sm rounded-lg border border-amber-600/40 overflow-hidden transition-all w-full sm:w-auto max-w-xs sm:max-w-none"
              onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
              whileHover={{ scale: 1.03, borderColor: 'rgba(217,119,6,0.6)' }}
              whileTap={{ scale: 0.98 }}
            >
              {/* Subtle ember glow on hover */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-orange-500/10 to-transparent opacity-0 group-hover:opacity-100"
                animate={{
                  x: ['-100%', '100%']
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'linear'
                }}
              />
              
              {/* Text */}
              <span 
                className="relative z-10 tracking-[0.15em] md:tracking-[0.2em] uppercase text-amber-400/90 text-sm md:text-base"
                style={{
                  textShadow: '0 2px 8px rgba(0,0,0,0.8)'
                }}
              >
                View Classes
              </span>
            </motion.button>

            {/* Shop Collection Button - Refined */}
            <motion.button
              className="group relative px-6 py-3 sm:px-8 sm:py-3.5 md:px-10 md:py-4 bg-black/60 backdrop-blur-sm rounded-lg border border-amber-600/40 overflow-hidden transition-all w-full sm:w-auto max-w-xs sm:max-w-none"
              onClick={() => document.getElementById('clothing')?.scrollIntoView({ behavior: 'smooth' })}
              whileHover={{ scale: 1.03, borderColor: 'rgba(217,119,6,0.6)' }}
              whileTap={{ scale: 0.98 }}
            >
              {/* Subtle ember glow on hover */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-orange-500/10 to-transparent opacity-0 group-hover:opacity-100"
                animate={{
                  x: ['-100%', '100%']
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'linear'
                }}
              />
              
              {/* Text */}
              <span 
                className="relative z-10 tracking-[0.15em] md:tracking-[0.2em] uppercase text-amber-400/90 text-sm md:text-base"
                style={{
                  textShadow: '0 2px 8px rgba(0,0,0,0.8)'
                }}
              >
                Shop Collection
              </span>
            </motion.button>
          </motion.div>

          {/* Social Media Links */}
          <motion.div
            className="flex gap-4 justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
          >
            <motion.a
              href="https://www.instagram.com/spinandspurco/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-gradient-to-br from-pink-600/30 to-purple-600/30 backdrop-blur-sm border border-pink-500/50 rounded-full hover:border-pink-400/70 transition-colors shadow-lg shadow-pink-500/30"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <Instagram className="text-pink-400" size={24} />
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator with flame flicker */}
      <motion.button
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-amber-400 transition-colors z-20"
        onClick={scrollToNext}
        animate={{ 
          y: [0, 10, 0],
          filter: [
            'drop-shadow(0 0 8px rgba(251,191,36,0.8))',
            'drop-shadow(0 0 12px rgba(251,191,36,1))',
            'drop-shadow(0 0 8px rgba(251,191,36,0.8))'
          ]
        }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ArrowDown size={32} />
      </motion.button>
    </section>
  );
}
