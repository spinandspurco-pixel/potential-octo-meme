import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Card, CardContent } from '../ui/card';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { FireHeartIcon, GlowingSpurIcon, OutlawLuxeCrownIcon, NoBSRevolverIcon, LassoIcon } from './CustomIcons';
import { RemoveWhiteBg } from './RemoveWhiteBg';
import logoImage from 'figma:asset/702577591172147efa711791c0d323b3fd4094fb.png';

export function SpinAbout() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const values = [
    {
      icon: FireHeartIcon,
      title: 'Wild at Heart',
      description: 'We don\'t play by the rules—we write \'em'
    },
    {
      icon: OutlawLuxeCrownIcon,
      title: 'Outlaw Luxe',
      description: 'High-end rebel with a cause (and killer boots)'
    },
    {
      icon: GlowingSpurIcon,
      title: 'Fierce & Fearless',
      description: 'From shy to slay—we unleash your inner outlaw'
    },
    {
      icon: NoBSRevolverIcon,
      title: 'No BS Policy',
      description: 'Real talk, real results, real badass vibes'
    }
  ];

  return (
    <section id="about" className="py-32 bg-gradient-to-b from-black via-stone-950 to-black relative overflow-hidden" ref={ref}>
      {/* Deep gradient background with western glow */}
      <div className="absolute inset-0">
        {/* Smoky texture overlay */}
        <motion.div
          className="absolute inset-0 opacity-20"
          style={{
            background: 'radial-gradient(ellipse at 30% 40%, rgba(92,54,15,0.6) 0%, transparent 60%)',
            filter: 'blur(70px)'
          }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.15, 0.25, 0.15],
            x: [-30, 30, -30]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
        <motion.div
          className="absolute inset-0 opacity-20"
          style={{
            background: 'radial-gradient(ellipse at 70% 60%, rgba(139,69,19,0.5) 0%, transparent 60%)',
            filter: 'blur(80px)'
          }}
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.18, 0.28, 0.18],
            x: [30, -30, 30]
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />

        {/* Flickering light overlays - fire glow */}
        <motion.div
          className="absolute top-1/4 right-1/4 w-[700px] h-[700px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(249,115,22,0.35) 0%, rgba(255,100,0,0.15) 50%, transparent 70%)',
            filter: 'blur(90px)'
          }}
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.25, 0.55, 0.25],
            y: [0, -50, 0]
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
        <motion.div
          className="absolute bottom-1/3 left-1/4 w-[650px] h-[650px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(251,191,36,0.3) 0%, rgba(249,115,22,0.15) 50%, transparent 70%)',
            filter: 'blur(90px)'
          }}
          animate={{
            scale: [1.3, 1, 1.3],
            opacity: [0.2, 0.5, 0.2],
            y: [0, 50, 0]
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 w-[500px] h-[500px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(220,38,38,0.25) 0%, rgba(255,80,0,0.1) 50%, transparent 70%)',
            filter: 'blur(85px)'
          }}
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.15, 0.4, 0.15],
            rotate: [0, 180, 360]
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />

        {/* Floating embers */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${100 + Math.random() * 10}%`,
              width: i % 4 === 0 ? '3px' : '2px',
              height: i % 4 === 0 ? '3px' : '2px',
              background: i % 3 === 0 ? '#fbbf24' : i % 3 === 1 ? '#f97316' : '#ef4444',
              boxShadow: `0 0 12px ${i % 3 === 0 ? 'rgba(251,191,36,1)' : i % 3 === 1 ? 'rgba(249,115,22,1)' : 'rgba(239,68,68,1)'}`
            }}
            animate={{
              y: [-40, -1200],
              x: [0, (Math.random() - 0.5) * 120],
              opacity: [0, 1, 0.8, 0],
              scale: [0, 1.5, 1, 0]
            }}
            transition={{
              duration: 6 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 6,
              ease: 'easeOut'
            }}
          />
        ))}
      </div>

      {/* Main Content - Heroic Side-by-Side */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          {/* LEFT: Powerful Cowgirl Image */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="relative"
          >
            {/* Image container with dramatic lighting */}
            <div className="relative">
              {/* Spotlight glow behind image */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-amber-500/40 via-orange-600/30 to-red-600/20 rounded-3xl blur-3xl"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.4, 0.7, 0.4]
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }}
              />
              
              <div className="relative aspect-[3/4] flex items-center justify-center">
                {/* Ember particles behind logo */}
                {[...Array(30)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute rounded-full pointer-events-none"
                    style={{
                      left: `${40 + Math.random() * 20}%`,
                      bottom: `${-5 + Math.random() * 10}%`,
                      width: i % 5 === 0 ? '6px' : i % 3 === 0 ? '4px' : '3px',
                      height: i % 5 === 0 ? '6px' : i % 3 === 0 ? '4px' : '3px',
                      background: i % 4 === 0 ? '#fbbf24' : i % 4 === 1 ? '#f97316' : i % 4 === 2 ? '#ef4444' : '#fb923c',
                      boxShadow: `0 0 ${i % 5 === 0 ? '20px' : '12px'} ${
                        i % 4 === 0 ? 'rgba(251,191,36,1)' : 
                        i % 4 === 1 ? 'rgba(249,115,22,1)' : 
                        i % 4 === 2 ? 'rgba(239,68,68,1)' : 
                        'rgba(251,146,60,1)'
                      }`,
                      filter: 'blur(0.5px)'
                    }}
                    animate={{
                      y: [-20, -400 - Math.random() * 200],
                      x: [(Math.random() - 0.5) * 30, (Math.random() - 0.5) * 100],
                      opacity: [0, 1, 0.9, 0.6, 0],
                      scale: [0.5, 1.5, 1.2, 0.8, 0]
                    }}
                    transition={{
                      duration: 3 + Math.random() * 3,
                      repeat: Infinity,
                      delay: Math.random() * 4,
                      ease: 'easeOut'
                    }}
                  />
                ))}

                {/* Flickering flame waves behind logo */}
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={`flame-${i}`}
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background: `radial-gradient(ellipse ${60 + i * 10}% 80% at 50% 70%, 
                        rgba(251,191,36,${0.15 - i * 0.02}) 0%, 
                        rgba(249,115,22,${0.1 - i * 0.015}) 30%, 
                        transparent 60%)`,
                      filter: 'blur(20px)'
                    }}
                    animate={{
                      opacity: [0.3, 0.6, 0.4, 0.7, 0.3],
                      scale: [1, 1.1, 0.95, 1.15, 1],
                      y: [0, -10, 5, -15, 0]
                    }}
                    transition={{
                      duration: 2 + i * 0.3,
                      repeat: Infinity,
                      delay: i * 0.2,
                      ease: 'easeInOut'
                    }}
                  />
                ))}

                {/* Logo container */}
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.4 }}
                  className="relative w-3/5 z-10"
                >
                  {/* Intense pulsing glow behind logo */}
                  <motion.div
                    className="absolute inset-0 blur-3xl"
                    style={{
                      background: 'radial-gradient(circle, rgba(251,191,36,0.6) 0%, rgba(249,115,22,0.5) 30%, rgba(239,68,68,0.3) 50%, transparent 70%)'
                    }}
                    animate={{
                      opacity: [0.5, 0.9, 0.6, 0.95, 0.5],
                      scale: [1, 1.3, 1.1, 1.4, 1]
                    }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      ease: 'easeInOut'
                    }}
                  />

                  {/* Secondary flickering glow */}
                  <motion.div
                    className="absolute inset-0 blur-2xl"
                    style={{
                      background: 'radial-gradient(circle, rgba(255,200,87,0.4) 0%, rgba(255,120,50,0.3) 40%, transparent 65%)'
                    }}
                    animate={{
                      opacity: [0.3, 0.7, 0.4, 0.8, 0.3],
                      scale: [0.9, 1.2, 1, 1.25, 0.9],
                      rotate: [0, 45, 90, 135, 180]
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: 'easeInOut'
                    }}
                  />
                  
                  {/* Logo image with white background removed */}
                  <RemoveWhiteBg
                    src={logoImage}
                    alt="Spin & Spur Co. - Born from Fire, Built for the Stage"
                    className="w-full h-auto relative z-10"
                    style={{
                      filter: 'drop-shadow(0 0 30px rgba(251,191,36,0.8)) drop-shadow(0 0 60px rgba(249,115,22,0.6)) drop-shadow(0 0 90px rgba(239,68,68,0.4))',
                      imageRendering: 'high-quality'
                    }}
                  />
                </motion.div>
              </div>

              {/* Corner accent flames */}
              <motion.div
                className="absolute -top-4 -right-4"
                animate={{ 
                  rotate: [0, 15, -15, 0],
                  scale: [1, 1.3, 1]
                }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <FireHeartIcon className="text-orange-500 w-10 h-10 drop-shadow-[0_0_15px_rgba(249,115,22,1)]" />
              </motion.div>
            </div>
          </motion.div>

          {/* RIGHT: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
            className="relative"
          >
            {/* Eyebrow - OUR STORY */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mb-6"
            >
              <motion.h3
                className="tracking-[0.3em] uppercase"
                style={{
                  background: 'linear-gradient(to right, #fbbf24, #f97316)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  textShadow: '0 0 40px rgba(251,191,36,0.5)'
                }}
                animate={{
                  textShadow: [
                    '0 0 30px rgba(251,191,36,0.5)',
                    '0 0 50px rgba(251,191,36,0.7)',
                    '0 0 30px rgba(251,191,36,0.5)'
                  ]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }}
              >
                OUR STORY
              </motion.h3>
              
              {/* Gold accent line */}
              <motion.div
                className="w-24 h-1 bg-gradient-to-r from-amber-500 via-orange-500 to-transparent rounded-full mt-3"
                initial={{ width: 0 }}
                animate={isInView ? { width: '6rem' } : {}}
                transition={{ duration: 0.8, delay: 0.5 }}
                style={{
                  boxShadow: '0 0 20px rgba(251,191,36,0.8)'
                }}
              />
            </motion.div>

            {/* Main Heading */}
            <motion.h2
              className="text-white mb-8"
              style={{
                textShadow: '0 0 30px rgba(251,191,36,0.2)',
                lineHeight: '1.3'
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Not Your Average Studio
            </motion.h2>

            {/* Body Paragraphs with strong line spacing */}
            <motion.p
              className="text-gray-100 mb-6 text-lg"
              style={{ lineHeight: '1.8' }}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              We're not here to <span className="text-amber-400">play nice</span> — Spin & Spur Co. is where country grit meets pole fire.
            </motion.p>

            <motion.p
              className="text-gray-100 mb-6"
              style={{ lineHeight: '1.8' }}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              Born on a ranch in Merricks North, we throw out the rulebook and rewrite it in <span className="italic text-amber-300">fringe and flame</span>.
            </motion.p>

            <motion.p
              className="text-gray-100 mb-6"
              style={{ lineHeight: '1.8' }}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              Think <span className="italic text-amber-300">Coyote Ugly</span> energy with <span className="italic text-orange-400">Wild West</span> rebellion — bar-top dancing meets <span className="text-pink-400">custom boots</span> and <span className="text-amber-400">luxe leather</span>.
            </motion.p>

            <motion.p
              className="text-gray-100 mb-6"
              style={{ lineHeight: '1.8' }}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              We offer pole classes, private vixen sessions, and performances that <span className="text-orange-400">leave trails of smoke</span>.
            </motion.p>

            <motion.p
              className="text-gray-100 mb-8"
              style={{ lineHeight: '1.8' }}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.9 }}
            >
              We're bold, we're luxe, and we're launching the <span className="text-pink-400">fiercest boot & clothing line</span> this side of the saddle.
            </motion.p>

            {/* Divider line */}
            <motion.div
              className="w-full h-px bg-gradient-to-r from-transparent via-orange-500/50 to-transparent mb-8"
              initial={{ opacity: 0, scaleX: 0 }}
              animate={isInView ? { opacity: 1, scaleX: 1 } : {}}
              transition={{ duration: 1, delay: 1 }}
            />

            {/* Pull Quote */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 1.1 }}
              className="relative"
            >
              <motion.blockquote
                className="text-2xl md:text-3xl italic"
                style={{
                  background: 'linear-gradient(to right, #fbbf24, #f97316, #fbbf24)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  lineHeight: '1.5'
                }}
                animate={{
                  textShadow: [
                    '0 0 20px rgba(251,191,36,0.4)',
                    '0 0 35px rgba(251,191,36,0.6)',
                    '0 0 20px rgba(251,191,36,0.4)'
                  ]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }}
              >
                Buckle up, buttercup—<br />
                We don't follow trails,<br />
                we blaze them in heels and spurs.
              </motion.blockquote>
            </motion.div>
          </motion.div>
        </div>

        {/* Icon Cards Below - Full Width */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="relative"
        >
          {/* Section divider with icon */}
          <div className="flex items-center justify-center mb-12">
            <motion.div
              className="h-px w-32 bg-gradient-to-r from-transparent via-orange-500/50 to-orange-500/50"
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.8, delay: 1.3 }}
            />
            <motion.div
              animate={{ 
                rotate: [0, 360],
                scale: [1, 1.2, 1]
              }}
              transition={{ 
                duration: 8,
                repeat: Infinity,
                ease: 'linear'
              }}
              className="mx-4"
            >
              <GlowingSpurIcon className="text-amber-400 w-8 h-8 drop-shadow-[0_0_15px_rgba(251,191,36,1)]" />
            </motion.div>
            <motion.div
              className="h-px w-32 bg-gradient-to-r from-orange-500/50 via-orange-500/50 to-transparent"
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.8, delay: 1.3 }}
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {values.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 1.4 + index * 0.15 }}
              >
                <Card className="relative bg-gradient-to-br from-stone-900/90 to-black/90 border-2 border-orange-500/40 hover:border-orange-500/70 hover:shadow-2xl hover:shadow-orange-500/40 transition-all backdrop-blur-sm group overflow-hidden h-full">
                  {/* Animated fire glow on hover */}
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-br from-orange-500/0 to-red-500/0 group-hover:from-orange-500/15 group-hover:to-red-500/15 transition-all duration-500"
                  />
                  
                  <CardContent className="p-8 relative z-10 flex items-start gap-6">
                    <motion.div
                      whileHover={{ 
                        scale: 1.2,
                        rotate: [0, -8, 8, 0]
                      }}
                      transition={{ duration: 0.4 }}
                      className="flex-shrink-0"
                    >
                      <item.icon 
                        className="text-amber-400 drop-shadow-[0_0_12px_rgba(251,191,36,1)]" 
                        style={{ width: '36px', height: '36px' }}
                      />
                    </motion.div>
                    
                    <div>
                      <h3 className="text-white mb-3 text-xl">{item.title}</h3>
                      <p className="text-gray-300" style={{ lineHeight: '1.7' }}>{item.description}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
