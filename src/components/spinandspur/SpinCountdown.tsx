import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { EmberIcon } from './CustomIcons';

interface CountdownProps {
  targetDate?: Date;
}

export function SpinCountdown({ targetDate = new Date('2025-03-01') }: CountdownProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate.getTime() - now;

      if (distance < 0) {
        clearInterval(timer);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      className="relative max-w-2xl mx-auto"
    >
      {/* Ambient ember glow background */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-red-500/10 blur-3xl -z-10" />
      <motion.div 
        className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-amber-500/20 to-orange-500/20 rounded-full blur-3xl -z-10"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.4, 0.2]
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
      />
      <motion.div 
        className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-br from-red-500/20 to-pink-500/20 rounded-full blur-3xl -z-10"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.25, 0.45, 0.25]
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 0.5
        }}
      />

      {/* Decorative ember icons (balanced, subtle) */}
      <motion.div
        className="absolute -left-12 top-1/2 -translate-y-1/2 hidden lg:block"
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.6, 0.9, 0.6],
          rotate: [0, 10, 0]
        }}
        transition={{ 
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
      >
        <EmberIcon 
          className="drop-shadow-[0_0_20px_rgba(251,191,36,0.9)]" 
          style={{ width: '64px', height: '64px' }}
        />
      </motion.div>
      <motion.div
        className="absolute -right-12 top-1/2 -translate-y-1/2 hidden lg:block"
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.6, 0.9, 0.6],
          rotate: [0, -10, 0]
        }}
        transition={{ 
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1.5
        }}
      >
        <EmberIcon 
          className="drop-shadow-[0_0_20px_rgba(249,115,22,0.9)]" 
          style={{ width: '64px', height: '64px' }}
        />
      </motion.div>

      {/* Glow divider line above timer */}
      <div className="mb-8">
        <motion.div
          className="h-[2px] w-full max-w-md mx-auto"
          style={{
            background: 'linear-gradient(to right, transparent, #dc2626, #f97316, #fbbf24, #f97316, #dc2626, transparent)',
            boxShadow: '0 0 20px rgba(249,115,22,0.8), 0 2px 15px rgba(220,38,38,0.6)'
          }}
          animate={{
            opacity: [0.6, 1, 0.6]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
      </div>

      {/* Header - DROPPIN' IN */}
      <div className="text-center mb-8">
        <motion.h3
          className="text-3xl md:text-4xl tracking-[0.3em] uppercase mb-4"
          style={{
            fontFamily: 'Georgia, serif',
            fontWeight: 'bold',
            background: 'linear-gradient(to right, #fbbf24, #f59e0b, #d97706)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            textShadow: '0 0 40px rgba(251,191,36,0.6)',
            filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.9))'
          }}
          animate={{
            opacity: [0.9, 1, 0.9]
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        >
          DROPPIN' IN
        </motion.h3>
      </div>

      {/* Countdown Display */}
      <div className="relative bg-black/60 backdrop-blur-sm rounded-2xl border-2 px-8 py-10 shadow-2xl overflow-hidden"
        style={{
          borderColor: 'rgba(217,119,6,0.6)',
          boxShadow: '0 0 30px rgba(217,119,6,0.4), inset 0 0 60px rgba(0,0,0,0.5)'
        }}
      >
        {/* Inner glow */}
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-red-500/5" />
        
        <div className="grid grid-cols-4 gap-6 md:gap-8 relative z-10">
          {[
            { value: timeLeft.days, label: 'DAYS' },
            { value: timeLeft.hours, label: 'HOURS' },
            { value: timeLeft.minutes, label: 'MINS' },
            { value: timeLeft.seconds, label: 'SECS' }
          ].map((item, idx) => (
            <div key={item.label} className="text-center">
              <motion.div
                className="text-4xl md:text-5xl lg:text-6xl text-white mb-2 tabular-nums"
                style={{ 
                  textShadow: '0 0 25px rgba(251,191,36,0.5)',
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                  fontWeight: '300'
                }}
                key={item.value}
                initial={{ scale: 1.1, opacity: 0.7 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                {String(item.value).padStart(2, '0')}
              </motion.div>
              <div 
                className="text-xs tracking-[0.2em] uppercase"
                style={{
                  color: '#d97706',
                  fontWeight: '600',
                  textShadow: '0 0 10px rgba(217,119,6,0.8)'
                }}
              >
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Revamped CTA line */}
      <motion.div
        className="text-center mt-8"
        animate={{ opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <p 
          className="text-lg md:text-xl text-gray-200"
          style={{
            textShadow: '0 2px 10px rgba(0,0,0,0.8)'
          }}
        >
          The heat's about to drop. Saddle up or miss out.
        </p>
      </motion.div>

      {/* Subtle floating embers */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={`floating-ember-${i}`}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: `${10 + Math.random() * 80}%`,
            top: `${10 + Math.random() * 80}%`,
            width: '3px',
            height: '3px',
            background: i % 2 === 0 ? '#fbbf24' : '#f97316',
            boxShadow: `0 0 12px ${i % 2 === 0 ? 'rgba(251,191,36,1)' : 'rgba(249,115,22,1)'}`
          }}
          animate={{
            y: [0, -40, 0],
            opacity: [0, 0.8, 0],
            scale: [0, 1.5, 0]
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 3,
            ease: 'easeOut'
          }}
        />
      ))}
    </motion.div>
  );
}
