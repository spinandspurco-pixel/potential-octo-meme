import { useState, useEffect, RefObject } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, Volume2, VolumeX } from 'lucide-react';

interface SpinNavigationProps {
  activeSection: string;
  audioRef?: RefObject<HTMLAudioElement>;
}

export function SpinNavigation({ activeSection, audioRef }: SpinNavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const toggleMute = () => {
    if (audioRef?.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'clothing', label: 'Clothing' },
    { id: 'services', label: 'Classes' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-black/95 backdrop-blur-md shadow-lg shadow-orange-500/10 border-b border-orange-500/20' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex items-center"
          >
            <span 
              className={`transition-colors duration-300 tracking-wider ${
                isScrolled ? 'text-amber-400' : 'text-amber-400'
              }`}
              style={{
                textShadow: '0 0 20px rgba(251,191,36,0.5)'
              }}
            >
              SPIN & SPUR CO.
            </span>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item, index) => (
              <motion.button
                key={item.id}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                onClick={() => scrollToSection(item.id)}
                className={`relative transition-colors duration-300 tracking-wider ${
                  activeSection === item.id
                    ? 'text-amber-400'
                    : isScrolled
                    ? 'text-gray-400 hover:text-amber-400'
                    : 'text-gray-400 hover:text-amber-400'
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <motion.div
                    layoutId="activeSpinSection"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500"
                    style={{
                      boxShadow: '0 0 10px rgba(249,115,22,0.8)'
                    }}
                  />
                )}
              </motion.button>
            ))}
            
            {/* Music Toggle Button */}
            {audioRef && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                onClick={toggleMute}
                className="p-2 bg-gradient-to-br from-orange-500/20 to-red-500/20 backdrop-blur-sm border border-orange-500/30 rounded-full hover:border-orange-500/50 transition-colors"
                title={isMuted ? 'Unmute Music' : 'Mute Music'}
              >
                {isMuted ? (
                  <VolumeX className="text-amber-400" size={20} />
                ) : (
                  <Volume2 className="text-amber-400" size={20} />
                )}
              </motion.button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            {audioRef && (
              <button
                onClick={toggleMute}
                className="p-2 bg-gradient-to-br from-orange-500/20 to-red-500/20 backdrop-blur-sm border border-orange-500/30 rounded-full"
              >
                {isMuted ? (
                  <VolumeX className="text-amber-400" size={18} />
                ) : (
                  <Volume2 className="text-amber-400" size={18} />
                )}
              </button>
            )}
            <button
              className={`p-2 ${isScrolled ? 'text-amber-400' : 'text-amber-400'}`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black/95 backdrop-blur-md border-t border-orange-500/20"
          >
            <div className="py-4 space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`block w-full text-left px-4 py-2 tracking-wider ${
                    activeSection === item.id
                      ? 'text-amber-400 bg-orange-500/10'
                      : 'text-gray-400 hover:bg-orange-500/5 hover:text-amber-400'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}
