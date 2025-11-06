import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Send, Instagram } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Card, CardContent } from '../ui/card';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { toast } from 'sonner@2.0.3';
import { CowboyBootIcon, GlowingSpurIcon, SpurIcon, FireBootPrintIcon, FireEnvelopeIcon, FireLassoCalendarIcon } from './CustomIcons';

export function SpinContact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    interest: 'classes',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Message sent successfully!', {
      description: 'We\'ll get back to you soon. Can\'t wait to see you at the studio!'
    });
    setFormData({ name: '', email: '', phone: '', interest: 'classes', message: '' });
  };

  return (
    <section id="contact" className="py-32 bg-black relative overflow-hidden" ref={ref}>
      {/* Deeper ember background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(55,21,3,0.6)_0%,_rgba(0,0,0,1)_70%)]" />
      
      {/* Fire glow backgrounds - intensified */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-1/2 left-1/4 w-[900px] h-[900px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(220,38,38,0.35) 0%, rgba(249,115,22,0.2) 50%, transparent 70%)',
            filter: 'blur(110px)'
          }}
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.4, 0.7, 0.4],
            x: [0, -100, 0],
            y: [0, 60, 0]
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
        <motion.div
          className="absolute top-1/2 right-1/4 w-[900px] h-[900px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(251,191,36,0.3) 0%, rgba(249,115,22,0.25) 50%, transparent 70%)',
            filter: 'blur(110px)'
          }}
          animate={{
            scale: [1.3, 1, 1.3],
            opacity: [0.5, 0.8, 0.5],
            x: [0, 100, 0],
            y: [0, -60, 0]
          }}
          transition={{
            duration: 16,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />

        {/* Floating embers - increased */}
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${100 + Math.random() * 10}%`,
              width: i % 5 === 0 ? '3px' : '2px',
              height: i % 5 === 0 ? '3px' : '2px',
              background: i % 3 === 0 ? '#fbbf24' : i % 3 === 1 ? '#f97316' : '#dc2626',
              boxShadow: `0 0 14px ${i % 3 === 0 ? 'rgba(251,191,36,1)' : i % 3 === 1 ? 'rgba(249,115,22,1)' : 'rgba(220,38,38,1)'}`
            }}
            animate={{
              y: [-40, -1200],
              x: [0, (Math.random() - 0.5) * 120],
              opacity: [0, 0.9, 0.6, 0],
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

        {/* Sparkles - intensified */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={`sparkle-${i}`}
            className="absolute rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: i % 3 === 0 ? '2px' : '1.5px',
              height: i % 3 === 0 ? '2px' : '1.5px',
              background: i % 2 === 0 ? '#fbbf24' : '#f97316',
              boxShadow: `0 0 12px ${i % 2 === 0 ? 'rgba(251,191,36,1)' : 'rgba(249,115,22,1)'}`
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1.8, 0]
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              delay: Math.random() * 4,
              ease: 'easeInOut'
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Hero Callout - Brand Your Bootprint */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="relative mb-20 rounded-3xl overflow-hidden border-2 border-orange-500/50 shadow-2xl shadow-orange-500/40"
        >
          <div className="relative aspect-[21/9] bg-gradient-to-br from-stone-950 via-black to-stone-950">
            {/* Dark texture overlay */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(120,53,15,0.2)_0%,_rgba(0,0,0,0.9)_70%)]" />
            
            {/* Animated fire glow under text */}
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full"
              style={{
                background: 'radial-gradient(circle, rgba(249,115,22,0.4) 0%, rgba(220,38,38,0.2) 50%, transparent 70%)',
                filter: 'blur(80px)'
              }}
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.4, 0.7, 0.4]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
            />
            
            {/* Quote Overlay with decorative elements */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 relative z-10">
              {/* Playing cards decoration - left - Enhanced with depth */}
              <motion.div
                initial={{ opacity: 0, x: -100, rotate: -20, scale: 0.8 }}
                animate={isInView ? { 
                  opacity: 1, 
                  x: 0, 
                  rotate: [-15, -12, -18, -15],
                  scale: 1,
                  y: [0, -10, 5, 0]
                } : {}}
                transition={{ 
                  opacity: { duration: 1, delay: 0.3 },
                  x: { duration: 1, delay: 0.3 },
                  scale: { duration: 1, delay: 0.3 },
                  rotate: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
                  y: { duration: 6, repeat: Infinity, ease: 'easeInOut' }
                }}
                className="absolute left-[10%] top-1/2 -translate-y-1/2"
                style={{
                  perspective: '1000px',
                  transformStyle: 'preserve-3d'
                }}
              >
                {/* Outer glow pulse */}
                <motion.div
                  className="absolute -inset-4 rounded-2xl blur-2xl"
                  style={{
                    background: 'radial-gradient(circle, rgba(251,191,36,0.6) 0%, rgba(249,115,22,0.4) 50%, transparent 70%)'
                  }}
                  animate={{
                    scale: [1, 1.4, 1],
                    opacity: [0.4, 0.8, 0.4],
                    rotate: [0, 180, 360]
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut'
                  }}
                />

                {/* Card with 3D tilt */}
                <motion.div 
                  className="relative"
                  animate={{
                    rotateY: [0, 5, -5, 0],
                    rotateX: [0, -3, 3, 0]
                  }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: 'easeInOut'
                  }}
                  style={{
                    transformStyle: 'preserve-3d'
                  }}
                >
                  {/* Card shadow - depth layer */}
                  <motion.div
                    className="absolute -inset-1 bg-gradient-to-br from-black/60 to-orange-900/40 rounded-lg blur-md"
                    animate={{
                      opacity: [0.6, 0.9, 0.6],
                      scale: [1, 1.05, 1]
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: 'easeInOut'
                    }}
                  />

                  {/* Main card body */}
                  <div 
                    className="relative w-24 h-32 bg-gradient-to-br from-stone-50 via-stone-100 to-stone-200 rounded-lg border-2 border-amber-600/60 shadow-2xl overflow-hidden"
                    style={{
                      transformStyle: 'preserve-3d',
                      boxShadow: '0 10px 40px rgba(0,0,0,0.8), 0 0 30px rgba(249,115,22,0.6), inset 0 2px 0 rgba(255,255,255,0.5)'
                    }}
                  >
                    {/* Card texture overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-black/10" />
                    
                    {/* Top corner - Ace and Spade */}
                    <div className="absolute top-2 left-2">
                      <div className="text-black text-lg leading-none" style={{ fontFamily: 'Georgia, serif' }}>A</div>
                      <div className="text-black text-xs">♠</div>
                    </div>

                    {/* Bottom corner - Ace and Spade (upside down) */}
                    <div className="absolute bottom-2 right-2 rotate-180">
                      <div className="text-black text-lg leading-none" style={{ fontFamily: 'Georgia, serif' }}>A</div>
                      <div className="text-black text-xs">♠</div>
                    </div>

                    {/* Center spade - large and animated */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div
                        animate={{
                          scale: [1, 1.05, 1]
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          ease: 'easeInOut'
                        }}
                        style={{
                          filter: 'drop-shadow(0 0 10px rgba(0,0,0,0.6))'
                        }}
                      >
                        <span className="text-6xl text-black">♠</span>
                      </motion.div>
                    </div>
                    
                    {/* Fire glow sweep across card */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-orange-500/40 to-transparent rounded-lg"
                      animate={{
                        x: ['-100%', '200%'],
                        opacity: [0, 0.8, 0]
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: 'linear',
                        repeatDelay: 1
                      }}
                    />

                    {/* Bottom fire glow - pulsing */}
                    <motion.div
                      className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-orange-500/40 via-orange-500/20 to-transparent rounded-b-lg"
                      animate={{
                        opacity: [0.3, 0.7, 0.3],
                        height: ['40%', '60%', '40%']
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: 'easeInOut'
                      }}
                    />

                    {/* Edge highlight - gives card depth */}
                    <div 
                      className="absolute inset-0 rounded-lg pointer-events-none"
                      style={{
                        boxShadow: 'inset -2px -2px 4px rgba(0,0,0,0.3), inset 2px 2px 4px rgba(255,255,255,0.4)'
                      }}
                    />

                    {/* Floating embers around card */}
                    {[...Array(6)].map((_, i) => (
                      <motion.div
                        key={`card-ember-${i}`}
                        className="absolute rounded-full"
                        style={{
                          width: '3px',
                          height: '3px',
                          background: i % 2 === 0 ? '#fbbf24' : '#f97316',
                          boxShadow: `0 0 8px ${i % 2 === 0 ? 'rgba(251,191,36,1)' : 'rgba(249,115,22,1)'}`,
                          left: `${10 + Math.random() * 80}%`,
                          top: `${100}%`
                        }}
                        animate={{
                          y: [0, -80 - Math.random() * 40],
                          x: [(Math.random() - 0.5) * 30, (Math.random() - 0.5) * 50],
                          opacity: [0, 1, 0],
                          scale: [0, 1.5, 0]
                        }}
                        transition={{
                          duration: 2 + Math.random(),
                          repeat: Infinity,
                          delay: i * 0.4,
                          ease: 'easeOut'
                        }}
                      />
                    ))}
                  </div>
                </motion.div>
              </motion.div>

              {/* Spinning spur decoration - right */}
              <motion.div
                initial={{ opacity: 0, x: 100 }}
                animate={isInView ? { 
                  opacity: 1, 
                  x: 0,
                  rotate: [0, 360]
                } : {}}
                transition={{ 
                  opacity: { duration: 1, delay: 0.3 },
                  x: { duration: 1, delay: 0.3 },
                  rotate: { duration: 12, repeat: Infinity, ease: 'linear' }
                }}
                className="absolute right-[10%] top-1/2 -translate-y-1/2"
              >
                <GlowingSpurIcon 
                  className="text-orange-500 drop-shadow-[0_0_30px_rgba(249,115,22,1)]" 
                  style={{ width: '80px', height: '80px' }}
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="mb-8"
              >
                <h3 
                  className="text-5xl md:text-7xl lg:text-8xl mb-6 tracking-tight"
                  style={{
                    background: 'linear-gradient(to right, #fbbf24, #f59e0b, #d97706, #fbbf24)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    fontFamily: 'Georgia, serif',
                    fontWeight: 'bold',
                    textShadow: '0 0 60px rgba(251,191,36,0.6), 0 0 100px rgba(249,115,22,0.4)',
                    filter: 'drop-shadow(0 8px 24px rgba(0,0,0,0.9))'
                  }}
                >
                  BRAND YOUR BOOTPRINT.
                </h3>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="max-w-3xl space-y-4"
              >
                <p className="text-stone-200 text-xl md:text-2xl">
                  This isn't just a studio. It's your stomping ground.
                </p>
                <p className="text-stone-300 text-lg md:text-xl">
                  Make your mark. Burn it bold.
                </p>
              </motion.div>

              {/* Floating ember particles around text */}
              {[...Array(12)].map((_, i) => (
                <motion.div
                  key={`cta-ember-${i}`}
                  className="absolute rounded-full"
                  style={{
                    left: `${20 + Math.random() * 60}%`,
                    top: `${20 + Math.random() * 60}%`,
                    width: '3px',
                    height: '3px',
                    background: i % 2 === 0 ? '#fbbf24' : '#f97316',
                    boxShadow: `0 0 12px ${i % 2 === 0 ? 'rgba(251,191,36,1)' : 'rgba(249,115,22,1)'}`
                  }}
                  animate={{
                    y: [0, -80, 0],
                    opacity: [0, 1, 0],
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
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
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
            <div className="relative bg-gradient-to-r from-orange-500/20 via-red-500/20 to-orange-500/20 backdrop-blur-sm border-2 border-orange-500/50 rounded-full px-10 py-3">
              <span className="text-amber-400 tracking-[0.25em] uppercase text-sm">Get In Touch</span>
            </div>
          </motion.div>
          
          <h2 
            className="mb-6"
            style={{
              background: 'linear-gradient(to right, #fbbf24, #f59e0b, #d97706)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              fontFamily: 'Georgia, serif',
              textShadow: '0 0 40px rgba(251,191,36,0.4)'
            }}
          >
            Start Your Journey
          </h2>
          <p className="text-stone-300 max-w-2xl mx-auto text-lg">
            Ready to experience pole with a western twist? Reach out to book a class, workshop, or event performance.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Cards */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <Card className="relative bg-gradient-to-br from-stone-900/90 to-stone-950/90 border border-orange-500/30 hover:border-orange-500/60 hover:shadow-xl hover:shadow-orange-500/30 transition-all backdrop-blur-sm group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/0 to-red-500/0 group-hover:from-orange-500/10 group-hover:to-red-500/10 transition-all" />
              <CardContent className="p-6 relative z-10">
                <div className="flex items-start gap-4">
                  <motion.div 
                    className="flex-shrink-0"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="relative">
                      <motion.div
                        className="absolute inset-0 blur-lg rounded-full"
                        style={{
                          background: 'radial-gradient(circle, rgba(251,191,36,0.4) 0%, transparent 70%)'
                        }}
                        animate={{
                          scale: [1, 1.3, 1],
                          opacity: [0.5, 0.8, 0.5]
                        }}
                        transition={{
                          duration: 2.5,
                          repeat: Infinity,
                          ease: 'easeInOut'
                        }}
                      />
                      <FireBootPrintIcon 
                        className="relative z-10 drop-shadow-[0_0_12px_rgba(251,191,36,0.9)]" 
                        style={{ width: '48px', height: '48px' }}
                      />
                    </div>
                  </motion.div>
                  <div>
                    <div className="text-white mb-1">Location</div>
                    <div className="text-gray-300">Merricks North Ranch</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="relative bg-gradient-to-br from-stone-900/90 to-stone-950/90 border border-orange-500/30 hover:border-orange-500/60 hover:shadow-xl hover:shadow-orange-500/30 transition-all backdrop-blur-sm group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/0 to-red-500/0 group-hover:from-orange-500/10 group-hover:to-red-500/10 transition-all" />
              <CardContent className="p-6 relative z-10">
                <div className="flex items-start gap-4">
                  <motion.div 
                    className="flex-shrink-0"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="relative">
                      <motion.div
                        className="absolute inset-0 blur-lg rounded-full"
                        style={{
                          background: 'radial-gradient(circle, rgba(251,191,36,0.4) 0%, transparent 70%)'
                        }}
                        animate={{
                          scale: [1, 1.3, 1],
                          opacity: [0.5, 0.8, 0.5]
                        }}
                        transition={{
                          duration: 2.5,
                          repeat: Infinity,
                          ease: 'easeInOut',
                          delay: 0.5
                        }}
                      />
                      <FireEnvelopeIcon 
                        className="relative z-10 drop-shadow-[0_0_12px_rgba(251,191,36,0.9)]" 
                        style={{ width: '48px', height: '48px' }}
                      />
                    </div>
                  </motion.div>
                  <div>
                    <div className="text-white mb-1">Email</div>
                    <div className="text-gray-300">Get in touch via email</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="relative bg-gradient-to-br from-stone-900/90 to-stone-950/90 border border-orange-500/30 hover:border-orange-500/60 hover:shadow-xl hover:shadow-orange-500/30 transition-all backdrop-blur-sm group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/0 to-red-500/0 group-hover:from-orange-500/10 group-hover:to-red-500/10 transition-all" />
              <CardContent className="p-6 relative z-10">
                <div className="flex items-start gap-4">
                  <motion.div 
                    className="flex-shrink-0"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="relative">
                      <motion.div
                        className="absolute inset-0 blur-lg rounded-full"
                        style={{
                          background: 'radial-gradient(circle, rgba(251,191,36,0.4) 0%, transparent 70%)'
                        }}
                        animate={{
                          scale: [1, 1.3, 1],
                          opacity: [0.5, 0.8, 0.5]
                        }}
                        transition={{
                          duration: 2.5,
                          repeat: Infinity,
                          ease: 'easeInOut',
                          delay: 1
                        }}
                      />
                      <FireLassoCalendarIcon 
                        className="relative z-10 drop-shadow-[0_0_12px_rgba(251,191,36,0.9)]" 
                        style={{ width: '48px', height: '48px' }}
                      />
                    </div>
                  </motion.div>
                  <div>
                    <div className="text-white mb-1">Book a Class</div>
                    <div className="text-gray-300">Schedule your session</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Social Media */}
            <div className="pt-6">
              <h3 className="text-white mb-4">Follow Us</h3>
              <a
                href="https://www.instagram.com/spinandspurco/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 p-3 bg-gradient-to-br from-stone-900/90 to-stone-950/90 border border-pink-500/50 rounded-lg hover:border-pink-500/70 hover:shadow-xl hover:shadow-pink-500/30 transition-all backdrop-blur-sm group"
              >
                <Instagram className="text-pink-400 drop-shadow-[0_0_8px_rgba(236,72,153,0.9)]" size={24} />
                <div>
                  <div className="text-white">@spinandspurco</div>
                  <div className="text-gray-300">Follow our journey</div>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-2"
          >
            <Card className="relative bg-gradient-to-br from-stone-900/90 to-stone-950/90 border border-orange-500/30 shadow-2xl shadow-orange-500/20 backdrop-blur-sm overflow-hidden">
              {/* Fire glow background */}
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-red-500/5" />
              
              <CardContent className="p-8 relative z-10">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-gray-200 mb-2">
                        Your Name *
                      </label>
                      <Input
                        id="name"
                        placeholder="Jane Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="bg-stone-950/70 border-orange-500/40 text-white placeholder:text-gray-500 focus:border-orange-500/70 shadow-inner"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-gray-200 mb-2">
                        Your Email *
                      </label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="jane@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="bg-stone-950/70 border-orange-500/40 text-white placeholder:text-gray-500 focus:border-orange-500/70 shadow-inner"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-gray-200 mb-2">
                      Phone Number
                    </label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="bg-stone-950/70 border-orange-500/40 text-white placeholder:text-gray-500 focus:border-orange-500/70 shadow-inner"
                    />
                  </div>

                  <div>
                    <label htmlFor="interest" className="block text-gray-200 mb-2">
                      What are you interested in? *
                    </label>
                    <select
                      id="interest"
                      className="w-full px-3 py-2 bg-stone-950/70 border border-orange-500/40 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-orange-500/70 shadow-inner"
                      value={formData.interest}
                      onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                    >
                      <option value="classes">Pole Classes</option>
                      <option value="private">Private Sessions</option>
                      <option value="workshop">Workshops</option>
                      <option value="event">Event Performance Booking</option>
                      <option value="float">Float Pole Stage Booking</option>
                      <option value="clothing">Clothing Line Waitlist</option>
                      <option value="other">Other / General Inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-gray-200 mb-2">
                      Your Message *
                    </label>
                    <Textarea
                      id="message"
                      placeholder="Tell us what you're looking for..."
                      rows={6}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="bg-stone-950/70 border-orange-500/40 text-white placeholder:text-gray-500 focus:border-orange-500/70 shadow-inner"
                      required
                    />
                  </div>

                  <motion.div
                    animate={{
                      boxShadow: [
                        '0 0 20px rgba(249,115,22,0.6)',
                        '0 0 40px rgba(249,115,22,0.9)',
                        '0 0 20px rgba(249,115,22,0.6)'
                      ]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: 'easeInOut'
                    }}
                    className="rounded-full w-full"
                  >
                    <Button
                      type="submit"
                      size="lg"
                      className="relative w-full bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 hover:from-orange-700 hover:via-red-700 hover:to-pink-700 text-white shadow-2xl shadow-orange-500/60 group overflow-hidden"
                    >
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-500 opacity-0 group-hover:opacity-50"
                        animate={{
                          x: ['-100%', '100%']
                        }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          ease: 'linear'
                        }}
                      />
                      <span className="relative z-10 flex items-center justify-center gap-2">
                        Send Message
                        <Send className="group-hover:translate-x-1 transition-transform" size={20} />
                      </span>
                    </Button>
                  </motion.div>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
