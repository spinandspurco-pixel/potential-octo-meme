import { useState } from 'react';
import { motion } from 'framer-motion';
import { Instagram } from 'lucide-react';
import { FireCowboyHatIcon, FireFlameIcon } from './CustomIcons';

export function SpinFooter() {
  const [isHovered, setIsHovered] = useState(false);

  const footerLinks = {
    Services: [
      { label: 'Pole Classes', href: '#services' },
      { label: 'Private Sessions', href: '#services' },
      { label: 'Workshops', href: '#services' },
      { label: 'Event Bookings', href: '#contact' }
    ]
  };

  return (
    <footer 
      className="bg-black relative overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Burnt gradient line/ember border above footer */}
      <div className="absolute top-0 left-0 right-0 h-[3px]">
        <div 
          className="h-full w-full"
          style={{
            background: 'linear-gradient(to right, transparent, #dc2626, #f97316, #fbbf24, #f97316, #dc2626, transparent)',
            boxShadow: '0 0 20px rgba(249,115,22,0.8), 0 4px 30px rgba(220,38,38,0.6)'
          }}
        />
      </div>

      {/* Ambient fire glow background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(55,21,3,0.4)_0%,_rgba(0,0,0,1)_70%)]" />

      {/* Rising ember particles on hover */}
      {isHovered && [...Array(25)].map((_, i) => (
        <motion.div
          key={`footer-ember-${i}`}
          className="absolute rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            bottom: '0%',
            width: i % 4 === 0 ? '3px' : '2px',
            height: i % 4 === 0 ? '3px' : '2px',
            background: i % 3 === 0 ? '#fbbf24' : i % 3 === 1 ? '#f97316' : '#dc2626',
            boxShadow: `0 0 10px ${i % 3 === 0 ? 'rgba(251,191,36,1)' : i % 3 === 1 ? 'rgba(249,115,22,1)' : 'rgba(220,38,38,1)'}`
          }}
          initial={{ y: 0, opacity: 0 }}
          animate={{
            y: -300,
            x: (Math.random() - 0.5) * 100,
            opacity: [0, 1, 0.8, 0],
            scale: [0, 1.5, 1, 0]
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
            ease: 'easeOut'
          }}
        />
      ))}

      {/* Scattered ember particles (always visible) */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={`static-ember-${i}`}
          className="absolute rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: '2px',
            height: '2px',
            background: i % 2 === 0 ? '#fbbf24' : '#f97316',
            boxShadow: `0 0 8px ${i % 2 === 0 ? 'rgba(251,191,36,1)' : 'rgba(249,115,22,1)'}`
          }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1.5, 0]
          }}
          transition={{
            duration: 2 + Math.random() * 1.5,
            repeat: Infinity,
            delay: Math.random() * 3,
            ease: 'easeInOut'
          }}
        />
      ))}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        {/* Final CTA Moment - HAT TIPPED. FIRE LIT. */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          {/* Floating Icons */}
          <div className="flex items-center justify-center gap-8 mb-8">
            {/* Hat Icon */}
            <motion.div
              animate={{
                y: [0, -10, 0],
                rotate: [0, -8, 0, 8, 0]
              }}
              transition={{
                y: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
                rotate: { duration: 5, repeat: Infinity, ease: 'easeInOut' }
              }}
            >
              <div className="relative">
                <motion.div
                  className="absolute inset-0 blur-2xl"
                  style={{
                    background: 'radial-gradient(circle, rgba(251,191,36,0.6) 0%, transparent 70%)'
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
                <FireCowboyHatIcon 
                  className="relative z-10 drop-shadow-[0_0_30px_rgba(251,191,36,1)]" 
                  style={{ width: '80px', height: '80px' }}
                />
              </div>
            </motion.div>

            {/* Fire Flame Icon */}
            <motion.div
              animate={{
                y: [0, -15, 0],
                scale: [1, 1.15, 1]
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
            >
              <div className="relative">
                <motion.div
                  className="absolute inset-0 blur-2xl"
                  style={{
                    background: 'radial-gradient(circle, rgba(249,115,22,0.7) 0%, transparent 70%)'
                  }}
                  animate={{
                    scale: [1, 1.4, 1],
                    opacity: [0.6, 0.9, 0.6]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'easeInOut'
                  }}
                />
                <FireFlameIcon 
                  className="relative z-10 drop-shadow-[0_0_35px_rgba(249,115,22,1)]" 
                  style={{ width: '80px', height: '80px' }}
                />
              </div>
            </motion.div>
          </div>

          {/* Main CTA Tagline - All Caps Serif */}
          <motion.h2
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl lg:text-7xl mb-6 tracking-wider"
            style={{
              fontFamily: 'Georgia, serif',
              fontWeight: 'bold',
              background: 'linear-gradient(to right, #fbbf24, #f59e0b, #d97706, #f59e0b, #fbbf24)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              textShadow: '0 0 60px rgba(251,191,36,0.6)',
              filter: 'drop-shadow(0 8px 24px rgba(0,0,0,0.9))'
            }}
          >
            HAT TIPPED. FIRE LIT.
          </motion.h2>

          {/* Subtitle - Sans Serif */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-white text-xl md:text-2xl mb-12"
          >
            Thanks for riding with us. We'll see you on stage.
          </motion.p>

          {/* Separator line */}
          <div className="max-w-4xl mx-auto h-[2px] mb-12">
            <div 
              className="h-full w-full"
              style={{
                background: 'linear-gradient(to right, transparent, #dc2626, #f97316, #fbbf24, #f97316, #dc2626, transparent)',
                boxShadow: '0 0 15px rgba(249,115,22,0.6)'
              }}
            />
          </div>
        </motion.div>

        {/* Footer Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
          {/* Left Column - Brand Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 
              className="text-white text-2xl mb-4 tracking-[0.3em]"
              style={{
                textShadow: '0 0 20px rgba(251,191,36,0.5)'
              }}
            >
              SPIN & SPUR CO.
            </h3>
            <p 
              className="text-xl mb-6 tracking-wider uppercase"
              style={{
                background: 'linear-gradient(to right, #f59e0b, #f97316, #dc2626)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                fontWeight: 'bold',
                textShadow: '0 0 30px rgba(249,115,22,0.5)',
                filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.8))'
              }}
            >
              BORN FROM FIRE, BUILT FOR THE STAGE
            </p>
            <p className="text-gray-300 mb-8 leading-relaxed max-w-lg">
              Boutique pole studio with a luxe-western twist, located on a ranch in Merricks North. Where Coyote Ugly meets the Wild, Wild West.
            </p>
            
            {/* Instagram Link */}
            <motion.a
              href="https://www.instagram.com/spinandspurco/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-6 py-3 rounded-full border-2 transition-all group"
              style={{
                background: 'linear-gradient(135deg, rgba(236,72,153,0.15), rgba(168,85,247,0.15))',
                borderColor: 'rgba(236,72,153,0.4)',
                backdropFilter: 'blur(8px)'
              }}
              whileHover={{ 
                scale: 1.05,
                borderColor: 'rgba(236,72,153,0.7)'
              }}
              transition={{ duration: 0.3 }}
            >
              <Instagram size={24} className="text-pink-400 group-hover:text-pink-300 transition-colors" />
              <span className="text-pink-400 group-hover:text-pink-300 transition-colors">@spinandspurco</span>
            </motion.a>
          </motion.div>

          {/* Right Column - Services */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="md:pl-12"
          >
            <h4 className="text-white text-xl mb-6">Services</h4>
            <ul className="space-y-4">
              {footerLinks.Services.map((link, index) => (
                <motion.li 
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-amber-400 transition-colors text-lg inline-block relative group"
                  >
                    {link.label}
                    <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-orange-500 to-amber-400 group-hover:w-full transition-all duration-300" />
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar - Copyright & Legal Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="border-t border-orange-500/20 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              © 2025 Spin & Spur Co. All rights reserved.
            </p>
            <div className="flex gap-8">
              <a 
                href="#" 
                className="text-gray-500 hover:text-amber-400 transition-colors text-sm"
              >
                Privacy Policy
              </a>
              <a 
                href="#" 
                className="text-gray-500 hover:text-amber-400 transition-colors text-sm"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
