import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

const galleryImages = [
  {
    url: 'https://images.unsplash.com/photo-1727518154538-59e7dc479f8f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZXN0ZXJuJTIwbGVhdGhlciUyMGphY2tldCUyMG5pZ2h0fGVufDF8fHx8MTc2MjMxOTQ4MXww&ixlib=rb-4.1.0&q=80&w=1080',
    alt: 'Western Leather',
    caption: 'Leather. Fire. Fearless.'
  },
  {
    url: 'https://images.unsplash.com/photo-1696856038960-ecb0951b7ac2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3dib3klMjBib290cyUyMGxlYXRoZXIlMjBkYXJrfGVufDF8fHx8MTc2MjMxOTQ4Mnww&ixlib=rb-4.1.0&q=80&w=1080',
    alt: 'Cowboy Boots',
    caption: 'High Stakes & Bold Leather.'
  },
  {
    url: 'https://images.unsplash.com/photo-1654113295371-ddf0b6b74ee9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb2xlJTIwZGFuY2UlMjBzcG90bGlnaHR8ZW58MXx8fHwxNzYyMzE5NDgyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    alt: 'Pole Performance',
    caption: 'Alluring Moves. Luxurious Grooves.'
  },
  {
    url: 'https://images.unsplash.com/photo-1762236095811-27c0c12de4a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3dnaXJsJTIwaGF0JTIwZHJhbWF0aWN8ZW58MXx8fHwxNzYyMzE5NDgzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    alt: 'Cowgirl Style',
    caption: 'Outlaw Luxe. Western Edge.'
  },
  {
    url: 'https://images.unsplash.com/photo-1564842505181-8862a3b9b173?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZXN0ZXJuJTIwZnJpbmdlJTIwbGVhdGhlcnxlbnwxfHx8fDE3NjIzMTk0ODN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    alt: 'Leather & Fringe',
    caption: 'Fierce. Fire. Fringe.'
  },
  {
    url: 'https://images.unsplash.com/photo-1708820760469-7bcae28ebe95?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXJlJTIwcGVyZm9ybWVyJTIwbmlnaHR8ZW58MXx8fHwxNzYyMzE5NDg0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    alt: 'Fire Performance',
    caption: 'Backstage Fire. Stage-Ready Flare.'
  }
];

export function SpinGallery() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const nextLightbox = () => {
    setLightboxIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const prevLightbox = () => {
    setLightboxIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  return (
    <>
      <section id="gallery" className="py-32 bg-black relative overflow-hidden" ref={ref}>
        {/* Dark saloon atmosphere */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(120,53,15,0.15)_0%,_rgba(0,0,0,1)_60%)]" />
        
        {/* Fire glow backgrounds - dim & moody */}
        <div className="absolute inset-0">
          <motion.div
            className="absolute top-1/3 left-1/4 w-[500px] h-[500px] rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(249,115,22,0.2) 0%, transparent 70%)',
              filter: 'blur(90px)'
            }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.25, 0.4, 0.25],
              x: [-30, 30, -30]
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          />
          <motion.div
            className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(220,38,38,0.15) 0%, transparent 70%)',
              filter: 'blur(90px)'
            }}
            animate={{
              scale: [1.1, 1, 1.1],
              opacity: [0.2, 0.35, 0.2],
              x: [30, -30, 30]
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          />

          {/* Floating embers - sparse & subtle */}
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${100 + Math.random() * 10}%`,
                width: '2px',
                height: '2px',
                background: i % 2 === 0 ? '#fbbf24' : '#dc2626',
                boxShadow: `0 0 8px ${i % 2 === 0 ? 'rgba(251,191,36,0.7)' : 'rgba(220,38,38,0.7)'}`
              }}
              animate={{
                y: [-30, -1000],
                x: [0, (Math.random() - 0.5) * 80],
                opacity: [0, 0.6, 0.3, 0],
                scale: [0, 1.2, 0.8, 0]
              }}
              transition={{
                duration: 9 + Math.random() * 4,
                repeat: Infinity,
                delay: Math.random() * 6,
                ease: 'easeOut'
              }}
            />
          ))}
        </div>

        <div className="container mx-auto px-4 relative z-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-block mb-8 relative"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-orange-500/30 to-red-500/30 blur-xl rounded-full"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.5, 0.3]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }}
              />
              <div className="relative bg-gradient-to-r from-orange-500/15 via-red-500/15 to-orange-500/15 backdrop-blur-sm border-2 border-orange-500/40 rounded-full px-10 py-3">
                <span className="text-amber-400 tracking-[0.25em] uppercase text-sm">The Vibe</span>
              </div>
            </motion.div>

            <motion.h2
              className="mb-6"
              style={{
                background: 'linear-gradient(to right, #fbbf24, #f59e0b, #d97706)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                fontFamily: 'Georgia, serif'
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { 
                opacity: 1, 
                y: 0,
                textShadow: [
                  '0 0 30px rgba(251,191,36,0.3)',
                  '0 0 50px rgba(251,191,36,0.5)',
                  '0 0 30px rgba(251,191,36,0.3)'
                ]
              } : {}}
              transition={{ 
                opacity: { duration: 0.8, delay: 0.3 },
                y: { duration: 0.8, delay: 0.3 },
                textShadow: { duration: 4, repeat: Infinity, ease: 'easeInOut' }
              }}
            >
              Backstage Chronicles
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-stone-400 max-w-2xl mx-auto text-lg italic"
              style={{ lineHeight: '1.8' }}
            >
              Where strength, sensuality, and western edge collide
            </motion.p>
          </motion.div>

          {/* Main Carousel - Backstage Saloon Frame */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative max-w-5xl mx-auto"
          >
            {/* Saloon wooden frame effect */}
            <div className="relative p-1 rounded-3xl" 
              style={{
                background: 'linear-gradient(135deg, #78350f 0%, #451a03 50%, #78350f 100%)',
                boxShadow: '0 0 40px rgba(120,53,15,0.4), inset 0 0 30px rgba(0,0,0,0.5)'
              }}
            >
              {/* Main Image Display */}
              <div className="relative aspect-[16/10] rounded-3xl overflow-hidden shadow-2xl shadow-black/60 border-2 border-stone-950">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentIndex}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.6 }}
                    className="absolute inset-0 cursor-pointer"
                    onClick={() => openLightbox(currentIndex)}
                  >
                    <ImageWithFallback
                      src={galleryImages[currentIndex].url}
                      alt={galleryImages[currentIndex].alt}
                      className="w-full h-full object-cover"
                    />
                    
                    {/* Dark vignette overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30" />
                    
                    {/* Ember overlay particles */}
                    {[...Array(8)].map((_, i) => (
                      <motion.div
                        key={`overlay-ember-${i}`}
                        className="absolute rounded-full"
                        style={{
                          left: `${10 + Math.random() * 80}%`,
                          top: `${10 + Math.random() * 80}%`,
                          width: `${2 + Math.random() * 2}px`,
                          height: `${2 + Math.random() * 2}px`,
                          background: i % 2 === 0 ? '#fbbf24' : '#f97316',
                          boxShadow: `0 0 12px ${i % 2 === 0 ? 'rgba(251,191,36,1)' : 'rgba(249,115,22,1)'}`
                        }}
                        animate={{
                          opacity: [0, 0.8, 0],
                          scale: [0, 1.5, 0],
                          y: [0, -50]
                        }}
                        transition={{
                          duration: 2 + Math.random() * 2,
                          repeat: Infinity,
                          delay: Math.random() * 3,
                          ease: 'easeOut'
                        }}
                      />
                    ))}
                    
                    {/* Caption - Backstage Style */}
                    <div className="absolute bottom-0 left-0 right-0 p-8">
                      <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="text-2xl md:text-3xl"
                        style={{ 
                          background: 'linear-gradient(to right, #fbbf24, #f59e0b, #d97706)',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                          backgroundClip: 'text',
                          textShadow: '0 0 40px rgba(251,191,36,0.8), 0 0 80px rgba(249,115,22,0.6)',
                          fontFamily: 'Georgia, serif',
                          fontWeight: 'bold',
                          filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.9))'
                        }}
                      >
                        {galleryImages[currentIndex].caption}
                      </motion.p>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Navigation Arrows - Western Style */}
                <button
                  onClick={prevSlide}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-stone-950/80 backdrop-blur-sm border-2 border-orange-500/50 flex items-center justify-center hover:bg-orange-600/30 hover:border-orange-500/80 transition-all group z-10 shadow-lg shadow-black/50"
                >
                  <ChevronLeft className="text-amber-400 group-hover:text-amber-300 transition-colors drop-shadow-[0_0_8px_rgba(251,191,36,0.8)]" size={24} />
                </button>
                <button
                  onClick={nextSlide}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-stone-950/80 backdrop-blur-sm border-2 border-orange-500/50 flex items-center justify-center hover:bg-orange-600/30 hover:border-orange-500/80 transition-all group z-10 shadow-lg shadow-black/50"
                >
                  <ChevronRight className="text-amber-400 group-hover:text-amber-300 transition-colors drop-shadow-[0_0_8px_rgba(251,191,36,0.8)]" size={24} />
                </button>
              </div>
            </div>

            {/* Thumbnail Navigation - Backstage Reel */}
            <div className="grid grid-cols-6 gap-3 mt-6">
              {galleryImages.map((image, idx) => (
                <motion.button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                    idx === currentIndex
                      ? 'border-orange-500 shadow-lg shadow-orange-500/60'
                      : 'border-stone-700 hover:border-orange-500/60'
                  }`}
                  style={{
                    background: idx === currentIndex ? 'linear-gradient(135deg, #78350f 0%, #451a03 100%)' : undefined
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ImageWithFallback
                    src={image.url}
                    alt={image.alt}
                    className="w-full h-full object-cover"
                  />
                  {idx !== currentIndex && (
                    <div className="absolute inset-0 bg-black/60" />
                  )}
                  {/* Fire glow on active */}
                  {idx === currentIndex && (
                    <div className="absolute inset-0 bg-gradient-to-t from-orange-500/30 to-transparent" />
                  )}
                </motion.button>
              ))}
            </div>

            {/* Dots Indicator - Fire Style */}
            <div className="flex justify-center gap-2 mt-6">
              {galleryImages.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className="group"
                >
                  <div
                    className={`h-2 rounded-full transition-all ${
                      idx === currentIndex
                        ? 'w-8 bg-gradient-to-r from-orange-500 via-red-500 to-orange-500 shadow-[0_0_12px_rgba(249,115,22,0.8)]'
                        : 'w-2 bg-stone-700 group-hover:bg-orange-500/60'
                    }`}
                  />
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/97 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setLightboxOpen(false)}
          >
            {/* Close Button */}
            <button
              onClick={() => setLightboxOpen(false)}
              className="absolute top-4 right-4 w-12 h-12 rounded-full bg-stone-950/80 border-2 border-orange-500/50 flex items-center justify-center hover:bg-orange-600/30 hover:border-orange-500/80 transition-all z-10"
            >
              <X className="text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.8)]" size={24} />
            </button>

            {/* Lightbox Image */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-6xl max-h-[90vh] w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <ImageWithFallback
                src={galleryImages[lightboxIndex].url}
                alt={galleryImages[lightboxIndex].alt}
                className="w-full h-full object-contain rounded-2xl shadow-2xl shadow-orange-500/40"
              />

              {/* Navigation in Lightbox */}
              <button
                onClick={prevLightbox}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-stone-950/80 border-2 border-orange-500/50 flex items-center justify-center hover:bg-orange-600/30 hover:border-orange-500/80 transition-all group"
              >
                <ChevronLeft className="text-amber-400 group-hover:text-amber-300 transition-colors drop-shadow-[0_0_8px_rgba(251,191,36,0.8)]" size={28} />
              </button>
              <button
                onClick={nextLightbox}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-stone-950/80 border-2 border-orange-500/50 flex items-center justify-center hover:bg-orange-600/30 hover:border-orange-500/80 transition-all group"
              >
                <ChevronRight className="text-amber-400 group-hover:text-amber-300 transition-colors drop-shadow-[0_0_8px_rgba(251,191,36,0.8)]" size={28} />
              </button>

              {/* Caption in Lightbox */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 to-transparent rounded-b-2xl">
                <p 
                  className="text-xl md:text-2xl text-center" 
                  style={{ 
                    background: 'linear-gradient(to right, #fbbf24, #f59e0b, #d97706)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    textShadow: '0 0 40px rgba(251,191,36,0.8), 0 0 80px rgba(249,115,22,0.6)',
                    fontFamily: 'Georgia, serif',
                    fontWeight: 'bold',
                    filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.9))'
                  }}
                >
                  {galleryImages[lightboxIndex].caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
