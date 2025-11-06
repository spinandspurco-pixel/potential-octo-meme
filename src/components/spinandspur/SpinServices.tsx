import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Flame } from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import { FirePoleIcon, FireHatIcon, FireCardIcon, FireMicBootsIcon, GlowingSpurIcon } from './CustomIcons';

export function SpinServices() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const services = [
    {
      icon: FirePoleIcon,
      title: 'Pole Classes',
      subtitle: 'All Levels Welcome',
      description: 'Group classes for all skill levels, from beginner to advanced'
    },
    {
      icon: FireHatIcon,
      title: 'Private Sessions',
      subtitle: 'Personalized Training',
      description: 'One-on-one personalized instruction'
    },
    {
      icon: FireCardIcon,
      title: 'Workshops',
      subtitle: 'Specialized Skills',
      description: 'Learn specialized techniques and styles'
    },
    {
      icon: FireMicBootsIcon,
      title: 'Event Performances',
      subtitle: 'Custom Routines',
      description: 'Book unforgettable live shows'
    }
  ];

  return (
    <section id="services" className="py-32 bg-black relative overflow-hidden" ref={ref}>
      {/* Dark background with subtle texture */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(41,37,36,0.4)_0%,_rgba(0,0,0,1)_100%)]" />
      
      {/* Fire glow backgrounds - subtle */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-1/4 left-1/3 w-[600px] h-[600px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(249,115,22,0.15) 0%, transparent 70%)',
            filter: 'blur(100px)'
          }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.5, 0.3],
            x: [-50, 50, -50]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/3 w-[600px] h-[600px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(251,191,36,0.12) 0%, transparent 70%)',
            filter: 'blur(100px)'
          }}
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.25, 0.45, 0.25],
            x: [50, -50, 50]
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />

        {/* Floating embers - sparse */}
        {[...Array(25)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${100 + Math.random() * 10}%`,
              width: i % 4 === 0 ? '2.5px' : '2px',
              height: i % 4 === 0 ? '2.5px' : '2px',
              background: i % 3 === 0 ? '#fbbf24' : i % 3 === 1 ? '#f97316' : '#ef4444',
              boxShadow: `0 0 10px ${i % 3 === 0 ? 'rgba(251,191,36,0.9)' : i % 3 === 1 ? 'rgba(249,115,22,0.9)' : 'rgba(239,68,68,0.9)'}`
            }}
            animate={{
              y: [-40, -1200],
              x: [0, (Math.random() - 0.5) * 100],
              opacity: [0, 0.8, 0.5, 0],
              scale: [0, 1.4, 1, 0]
            }}
            transition={{
              duration: 8 + Math.random() * 5,
              repeat: Infinity,
              delay: Math.random() * 8,
              ease: 'easeOut'
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-block mb-8 relative"
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-orange-500/40 to-red-500/40 blur-xl rounded-full"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.4, 0.6, 0.4]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
            />
            <div className="relative bg-gradient-to-r from-orange-500/20 via-red-500/20 to-pink-500/20 backdrop-blur-sm border-2 border-orange-500/50 rounded-full px-10 py-3">
              <span className="text-amber-400 tracking-[0.25em] uppercase text-sm">Our Services</span>
            </div>
          </motion.div>

          {/* Main Title */}
          <motion.h2
            className="mb-6"
            style={{
              background: 'linear-gradient(to right, #fbbf24, #f59e0b, #d97706)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              fontFamily: 'Georgia, serif',
              lineHeight: '1.3'
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { 
              opacity: 1, 
              y: 0,
              textShadow: [
                '0 0 40px rgba(251,191,36,0.4)',
                '0 0 60px rgba(251,191,36,0.6)',
                '0 0 40px rgba(251,191,36,0.4)'
              ]
            } : {}}
            transition={{ 
              opacity: { duration: 0.8, delay: 0.3 },
              y: { duration: 0.8, delay: 0.3 },
              textShadow: { duration: 4, repeat: Infinity, ease: 'easeInOut' }
            }}
          >
            Classes & Experiences
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-gray-200 max-w-3xl mx-auto text-lg"
            style={{ lineHeight: '1.8' }}
          >
            From regular classes to exclusive workshops and event performances, we offer a complete pole experience with western style. Whether you're a beginner or seasoned pro, there's a place for you at the ranch.
          </motion.p>
        </motion.div>

        {/* Decorative Flame Divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={isInView ? { opacity: 1, scaleX: 1 } : {}}
          transition={{ duration: 1, delay: 0.6 }}
          className="flex items-center justify-center mb-16"
        >
          <div className="h-px w-32 bg-gradient-to-r from-transparent via-orange-500/60 to-orange-500/60" />
          <motion.div
            animate={{ 
              rotate: [0, 360],
              scale: [1, 1.2, 1]
            }}
            transition={{ 
              duration: 12,
              repeat: Infinity,
              ease: 'linear'
            }}
            className="mx-8"
          >
            <GlowingSpurIcon className="text-orange-500 drop-shadow-[0_0_20px_rgba(249,115,22,1)]" style={{ width: '32px', height: '32px' }} />
          </motion.div>
          <div className="h-px w-32 bg-gradient-to-r from-orange-500/60 via-orange-500/60 to-transparent" />
        </motion.div>

        {/* Service Cards - Horizontal Layout */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.7 + index * 0.1 }}
            >
              <Card className="relative bg-gradient-to-br from-stone-950/95 to-black/95 border-2 border-orange-500/40 hover:border-orange-500/80 hover:shadow-2xl hover:shadow-orange-500/50 transition-all duration-500 backdrop-blur-sm group overflow-hidden h-full">
                {/* Fire glow on hover */}
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-br from-orange-500/0 to-red-500/0 group-hover:from-orange-500/15 group-hover:to-red-500/15 transition-all duration-500"
                />
                
                {/* Rope border effect - decorative corners */}
                <div className="absolute top-2 left-2 w-8 h-8 border-l-2 border-t-2 border-amber-600/40 rounded-tl-lg" />
                <div className="absolute top-2 right-2 w-8 h-8 border-r-2 border-t-2 border-amber-600/40 rounded-tr-lg" />
                <div className="absolute bottom-2 left-2 w-8 h-8 border-l-2 border-b-2 border-amber-600/40 rounded-bl-lg" />
                <div className="absolute bottom-2 right-2 w-8 h-8 border-r-2 border-b-2 border-amber-600/40 rounded-br-lg" />
                
                <CardContent className="p-8 relative z-10 flex flex-col items-center text-center">
                  {/* Icon top center */}
                  <motion.div
                    className="mb-6"
                    whileHover={{ 
                      scale: 1.15,
                      rotate: [0, -5, 5, 0]
                    }}
                    transition={{ duration: 0.4 }}
                  >
                    <div className="relative">
                      {/* Icon glow background */}
                      <motion.div
                        className="absolute inset-0 blur-xl rounded-full"
                        style={{
                          background: 'radial-gradient(circle, rgba(251,191,36,0.4) 0%, transparent 70%)'
                        }}
                        animate={{
                          scale: [1, 1.3, 1],
                          opacity: [0.5, 0.8, 0.5]
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          ease: 'easeInOut'
                        }}
                      />
                      <service.icon 
                        className="text-amber-400 drop-shadow-[0_0_20px_rgba(251,191,36,1)] relative z-10" 
                        style={{ width: '64px', height: '64px' }}
                      />
                    </div>
                  </motion.div>
                  
                  {/* Title in gold serif */}
                  <h3 
                    className="mb-2 text-2xl"
                    style={{
                      background: 'linear-gradient(to bottom, #fbbf24, #f59e0b)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                      fontFamily: 'Georgia, serif',
                      textShadow: '0 0 30px rgba(251,191,36,0.5)'
                    }}
                  >
                    {service.title}
                  </h3>
                  
                  {/* Subtitle */}
                  <p className="text-orange-400 mb-4 text-sm tracking-wide">
                    {service.subtitle}
                  </p>
                  
                  {/* Description in warm beige */}
                  <p className="text-stone-300" style={{ lineHeight: '1.7' }}>
                    {service.description}
                  </p>
                  
                  {/* Decorative flame accent at bottom */}
                  <motion.div
                    className="mt-6"
                    animate={{
                      opacity: [0.5, 1, 0.5]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: index * 0.3
                    }}
                  >
                    <Flame className="text-orange-500 drop-shadow-[0_0_12px_rgba(249,115,22,0.9)]" size={20} />
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Bottom Decorative Rope Divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={isInView ? { opacity: 1, scaleX: 1 } : {}}
          transition={{ duration: 1.2, delay: 1.2 }}
          className="relative max-w-3xl mx-auto"
        >
          {/* Rope effect */}
          <div className="h-1 bg-gradient-to-r from-transparent via-amber-700/50 to-transparent rounded-full relative">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-600/30 to-transparent rounded-full blur-sm" />
            {/* Rope texture */}
            <div 
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage: `repeating-linear-gradient(
                  90deg,
                  transparent,
                  transparent 8px,
                  rgba(217,119,6,0.3) 8px,
                  rgba(217,119,6,0.3) 10px
                )`
              }}
            />
          </div>
          
          {/* Central knot/spur decoration */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <motion.div
              animate={{
                rotate: [0, -360]
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: 'linear'
              }}
            >
              <div className="w-8 h-8 bg-gradient-to-br from-amber-600 to-orange-700 rounded-full flex items-center justify-center shadow-lg shadow-orange-500/60">
                <div className="w-3 h-3 bg-amber-400 rounded-full shadow-inner" />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
