import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Flame, Lock } from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { SpinCountdown } from './SpinCountdown';
import { SpurFlameIcon, HeartLassoIcon, FringeBootIcon, HatSilhouetteIcon, LassoIcon } from './CustomIcons';

export function SpinClothing() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const features = [
    {
      icon: SpurFlameIcon,
      title: 'Performance',
      description: 'Built for the stage, forged in fire'
    },
    {
      icon: HeartLassoIcon,
      title: 'Wild at Heart',
      description: 'Untamed spirit, unmatched style'
    },
    {
      icon: FringeBootIcon,
      title: 'Style',
      description: 'Fringe, leather, and fierce attitude'
    },
    {
      icon: HatSilhouetteIcon,
      title: 'Outlaw Focus',
      description: 'Designed for those who break the mold'
    }
  ];

  return (
    <section id="clothing" className="py-32 bg-gradient-to-b from-black via-stone-950 to-black relative overflow-hidden" ref={ref}>
      {/* Dark leather/smoky backdrop with glowing ember edges */}
      <div className="absolute inset-0">
        {/* Leather texture overlay */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(45deg, rgba(41,37,36,0.5) 25%, transparent 25%),
              linear-gradient(-45deg, rgba(41,37,36,0.5) 25%, transparent 25%),
              linear-gradient(45deg, transparent 75%, rgba(41,37,36,0.5) 75%),
              linear-gradient(-45deg, transparent 75%, rgba(41,37,36,0.5) 75%)
            `,
            backgroundSize: '80px 80px',
            backgroundPosition: '0 0, 0 40px, 40px -40px, -40px 0px'
          }}
        />

        {/* Smoky gradients */}
        <motion.div
          className="absolute inset-0 opacity-25"
          style={{
            background: 'radial-gradient(ellipse at 20% 30%, rgba(57,38,25,0.7) 0%, transparent 50%)',
            filter: 'blur(80px)'
          }}
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.2, 0.35, 0.2],
            x: [-40, 40, -40]
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
        <motion.div
          className="absolute inset-0 opacity-25"
          style={{
            background: 'radial-gradient(ellipse at 80% 70%, rgba(41,37,36,0.6) 0%, transparent 50%)',
            filter: 'blur(90px)'
          }}
          animate={{
            scale: [1.3, 1, 1.3],
            opacity: [0.22, 0.38, 0.22],
            x: [40, -40, 40]
          }}
          transition={{
            duration: 28,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />

        {/* Glowing ember edges - fire glow */}
        <motion.div
          className="absolute top-0 right-0 w-[800px] h-[800px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(249,115,22,0.3) 0%, rgba(220,38,38,0.15) 50%, transparent 70%)',
            filter: 'blur(100px)'
          }}
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.2, 0.45, 0.2],
            y: [0, -80, 0]
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
        <motion.div
          className="absolute bottom-0 left-0 w-[700px] h-[700px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(251,191,36,0.25) 0%, rgba(249,115,22,0.12) 50%, transparent 70%)',
            filter: 'blur(100px)'
          }}
          animate={{
            scale: [1.4, 1, 1.4],
            opacity: [0.18, 0.4, 0.18],
            y: [0, 80, 0]
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />

        {/* Floating embers - subtle */}
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${100 + Math.random() * 10}%`,
              width: i % 5 === 0 ? '3px' : '2px',
              height: i % 5 === 0 ? '3px' : '2px',
              background: i % 3 === 0 ? '#fbbf24' : i % 3 === 1 ? '#f97316' : '#ef4444',
              boxShadow: `0 0 12px ${i % 3 === 0 ? 'rgba(251,191,36,1)' : i % 3 === 1 ? 'rgba(249,115,22,1)' : 'rgba(239,68,68,1)'}`
            }}
            animate={{
              y: [-40, -1300],
              x: [0, (Math.random() - 0.5) * 150],
              opacity: [0, 0.8, 0.6, 0],
              scale: [0, 1.5, 1, 0]
            }}
            transition={{
              duration: 7 + Math.random() * 5,
              repeat: Infinity,
              delay: Math.random() * 8,
              ease: 'easeOut'
            }}
          />
        ))}

        {/* Subtle playing card shadows */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={`card-shadow-${i}`}
            className="absolute opacity-5"
            style={{
              left: `${20 + i * 30}%`,
              top: `${15 + Math.random() * 70}%`,
              width: '70px',
              height: '100px',
              borderRadius: '6px',
              border: '2px solid #fbbf24',
              background: 'linear-gradient(135deg, rgba(251,191,36,0.03), transparent)',
              boxShadow: '0 0 30px rgba(251,191,36,0.1)',
              transform: `rotate(${-15 + i * 10}deg)`
            }}
            animate={{
              y: [0, -20, 0],
              rotate: [-15 + i * 10, -10 + i * 10, -15 + i * 10],
              opacity: [0.03, 0.08, 0.03]
            }}
            transition={{
              duration: 15 + i * 3,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section - Mystery Driven */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20 relative"
        >
          {/* Animated lasso loop around headline */}
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{
              width: '600px',
              height: '400px'
            }}
            animate={{
              scale: [1, 1.1, 1],
              rotate: [0, 5, -5, 0]
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          >
            <LassoIcon className="text-amber-600 opacity-5 w-full h-full" />
          </motion.div>

          {/* Limited Edition Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-block mb-6 relative"
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-orange-500/40 to-red-500/40 blur-xl rounded-full"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.4, 0.7, 0.4]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
            />
            <div className="relative bg-gradient-to-r from-orange-500/20 via-red-500/20 to-pink-500/20 backdrop-blur-sm border-2 border-orange-500/60 rounded-full px-8 py-2 flex items-center gap-3 justify-center">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <Lock className="text-amber-400" size={18} />
              </motion.div>
              <span className="text-amber-400 tracking-[0.3em] uppercase">Limited Edition</span>
            </div>
          </motion.div>

          {/* Main Headline */}
          <motion.h2
            className="mb-6 tracking-wide"
            style={{
              background: 'linear-gradient(to right, #d97706, #f59e0b, #fbbf24)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              lineHeight: '1.3'
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { 
              opacity: 1, 
              y: 0,
              textShadow: [
                '0 0 40px rgba(217,119,6,0.4)',
                '0 0 60px rgba(217,119,6,0.6)',
                '0 0 40px rgba(217,119,6,0.4)'
              ]
            } : {}}
            transition={{ 
              opacity: { duration: 0.6, delay: 0.3 },
              y: { duration: 0.6, delay: 0.3 },
              textShadow: { duration: 4, repeat: Infinity, ease: 'easeInOut' }
            }}
          >
            BOOT & CLOTHING LINE
          </motion.h2>

          {/* Mystery Copy in Serif */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="max-w-3xl mx-auto relative"
          >
            <motion.p
              className="text-4xl md:text-5xl lg:text-6xl text-white mb-8 italic"
              style={{ 
                fontFamily: 'Georgia, serif',
                lineHeight: '1.4',
                textShadow: '0 0 40px rgba(251,191,36,0.3)'
              }}
              animate={{
                textShadow: [
                  '0 0 30px rgba(251,191,36,0.3)',
                  '0 0 50px rgba(251,191,36,0.5)',
                  '0 0 30px rgba(251,191,36,0.3)'
                ]
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
            >
              Something's coming...
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 1, delay: 0.6 }}
              className="space-y-4 text-gray-200 text-lg"
              style={{ lineHeight: '1.9' }}
            >
              <p>
                Born from fringe, fire, and rebellion — this drop isn't just fashion.
              </p>
              <p className="text-xl text-gray-100">
                It's a story <span className="text-amber-400 italic">stitched in smoke</span> and stitched in silence.
              </p>
              <p>
                <span className="text-orange-400">Handcrafted.</span> Fiercely feminine.
              </p>
              <p className="text-gray-300">
                You'll know it when you see it — and you'll <span className="text-pink-400">wish you got it first</span>.
              </p>
            </motion.div>
          </motion.div>

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-12 relative"
          >
            <motion.div
              animate={{
                boxShadow: [
                  '0 0 30px rgba(249,115,22,0.6)',
                  '0 0 60px rgba(249,115,22,0.9)',
                  '0 0 30px rgba(249,115,22,0.6)'
                ]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
              className="inline-block rounded-full"
            >
              <Button
                size="lg"
                className="relative bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 hover:from-orange-700 hover:via-red-700 hover:to-pink-700 text-white border-0 shadow-2xl shadow-orange-500/60 group overflow-hidden px-12 py-6 text-lg"
              >
                {/* Flame flicker on hover */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 opacity-0 group-hover:opacity-60"
                  animate={{
                    x: ['-100%', '100%']
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'linear'
                  }}
                />
                <motion.div
                  className="absolute inset-0"
                  animate={{
                    opacity: [0, 0.3, 0]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'easeInOut'
                  }}
                >
                  <div className="absolute top-0 left-1/4 w-2 h-2 bg-yellow-400 rounded-full blur-sm" />
                  <div className="absolute top-1/2 right-1/3 w-2 h-2 bg-orange-400 rounded-full blur-sm" />
                  <div className="absolute bottom-1/4 left-2/3 w-2 h-2 bg-red-400 rounded-full blur-sm" />
                </motion.div>
                <span className="relative z-10 flex items-center gap-2">
                  <Flame size={20} />
                  JOIN THE WAITLIST
                  <Flame size={20} />
                </span>
              </Button>
            </motion.div>
            <p className="text-gray-400 mt-4 text-sm tracking-wider">
              And don't blink.
            </p>
          </motion.div>
        </motion.div>

        {/* Icon Sections - 4 Total for Balance */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="mb-20"
        >
          {/* Decorative divider */}
          <div className="flex items-center justify-center mb-12">
            <motion.div
              className="h-px w-40 bg-gradient-to-r from-transparent via-orange-500/60 to-orange-500/60"
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ duration: 1, delay: 1.1 }}
            />
            <motion.div
              animate={{ 
                rotate: [0, 360],
                scale: [1, 1.3, 1]
              }}
              transition={{ 
                duration: 10,
                repeat: Infinity,
                ease: 'linear'
              }}
              className="mx-6"
            >
              <Flame className="text-orange-500 drop-shadow-[0_0_15px_rgba(249,115,22,1)]" size={28} />
            </motion.div>
            <motion.div
              className="h-px w-40 bg-gradient-to-r from-orange-500/60 via-orange-500/60 to-transparent"
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ duration: 1, delay: 1.1 }}
            />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 1.2 + index * 0.1 }}
              >
                <Card className="relative bg-gradient-to-br from-stone-900/90 to-black/90 border-2 border-orange-500/30 hover:border-orange-500/70 hover:shadow-2xl hover:shadow-orange-500/40 transition-all duration-500 backdrop-blur-sm group overflow-hidden h-full">
                  {/* Animated fire glow on hover */}
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-br from-orange-500/0 to-red-500/0 group-hover:from-orange-500/20 group-hover:to-red-500/20 transition-all duration-500"
                  />
                  
                  <CardContent className="p-6 relative z-10 flex flex-col items-center text-center">
                    <motion.div
                      className="mb-4"
                      whileHover={{ 
                        scale: 1.2,
                        rotate: [0, -10, 10, 0]
                      }}
                      transition={{ duration: 0.4 }}
                    >
                      <feature.icon 
                        className="text-amber-400 drop-shadow-[0_0_15px_rgba(251,191,36,1)]" 
                        style={{ width: '42px', height: '42px' }}
                      />
                    </motion.div>
                    
                    <h3 className="text-white mb-2 text-lg">{feature.title}</h3>
                    <p className="text-gray-300 text-sm" style={{ lineHeight: '1.7' }}>
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Countdown Timer */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="max-w-4xl mx-auto"
        >
          <SpinCountdown targetDate={new Date('2025-03-01')} />
        </motion.div>
      </div>
    </section>
  );
}
