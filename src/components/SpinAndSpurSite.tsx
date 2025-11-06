import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Sparkles, Calendar } from "lucide-react";
import { SpinIntro } from "./spinandspur/SpinIntro";
import { SpinNavigation } from "./spinandspur/SpinNavigation";
import { SpinHero } from "./spinandspur/SpinHero";
import { SpinAbout } from "./spinandspur/SpinAbout";
import { SpinClothing } from "./spinandspur/SpinClothing";
import { SpinServices } from "./spinandspur/SpinServices";
import { SpinGallery } from "./spinandspur/SpinGallery";
import { SpinContact } from "./spinandspur/SpinContact";
import { SpinFooter } from "./spinandspur/SpinFooter";
import { FlickeringFlameCursor } from "./spinandspur/FlickeringFlameCursor";

export function SpinAndSpurSite() {
  const [showIntro, setShowIntro] = useState(true);
  const [activeSection, setActiveSection] = useState("home");
  const [showStickyCTA, setShowStickyCTA] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Detect mobile/touch devices
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || 'ontouchstart' in window);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (!showIntro) {
      const handleScroll = () => {
        const sections = [
          "home",
          "about",
          "clothing",
          "services",
          "gallery",
          "contact",
        ];
        const current = sections.find((section) => {
          const element = document.getElementById(section);
          if (element) {
            const rect = element.getBoundingClientRect();
            return rect.top <= 100 && rect.bottom >= 100;
          }
          return false;
        });
        if (current) {
          setActiveSection(current);
        }

        // Show sticky CTA after scrolling past hero
        setShowStickyCTA(window.scrollY > 600);
      };

      window.addEventListener("scroll", handleScroll);
      return () =>
        window.removeEventListener("scroll", handleScroll);
    }
  }, [showIntro]);

  const handleEnter = async () => {
    setShowIntro(false);
    // Play music immediately on user click (no setTimeout to maintain user gesture)
    if (audioRef.current) {
      try {
        // Force load the audio first
        audioRef.current.load();
        await audioRef.current.play();
        console.log("✅ Audio playing successfully");
      } catch (err) {
        console.error("❌ Audio playback failed:", err);
      }
    }
  };

  return (
    <>
      {/* Background Music - "Cowboy" by Kid Rock - Always rendered */}
      <audio
        ref={audioRef}
        loop
        preload="auto"
        crossOrigin="anonymous"
        style={{ display: "none" }}
      >
        <source src="https://dl.dropboxusercontent.com/scl/fi/wwk06kaipf5swp3vggcx3/spinandspur_intro_audio.mp3?rlkey=tgxsfv7xj895u5u25lgbmpixc&st=302lzyic&dl=0" type="audio/mpeg" />
        <source src="https://www.dropbox.com/scl/fi/wwk06kaipf5swp3vggcx3/spinandspur_intro_audio.mp3?rlkey=tgxsfv7xj895u5u25lgbmpixc&st=302lzyic&raw=1" type="audio/mpeg" />
      </audio>

      {showIntro ? (
        <SpinIntro onEnter={handleEnter} />
      ) : (
        <div className="min-h-screen bg-black" style={{ cursor: isMobile ? 'auto' : 'none' }}>
          {/* Custom Flame Cursor - Desktop only */}
          {!isMobile && <FlickeringFlameCursor />}
          <SpinNavigation
            activeSection={activeSection}
            audioRef={audioRef}
          />

          {/* Sticky Bottom Navigation Bar for Mobile */}
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{
              y: showStickyCTA ? 0 : 100,
              opacity: showStickyCTA ? 1 : 0,
            }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-0 left-0 right-0 z-40 md:hidden"
          >
            <div className="bg-black/95 backdrop-blur-md border-t-2 border-orange-500/30 shadow-2xl shadow-orange-500/20">
              <div className="grid grid-cols-3 gap-px bg-orange-500/20">
                {/* Shop Button */}
                <motion.button
                  onClick={() =>
                    document
                      .getElementById("clothing")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  whileTap={{ scale: 0.95 }}
                  className="bg-black/95 px-4 py-4 flex flex-col items-center justify-center gap-1 relative group overflow-hidden"
                >
                  <motion.div className="absolute inset-0 bg-gradient-to-t from-orange-500/0 to-orange-500/0 group-active:from-orange-500/20 group-active:to-orange-500/10 transition-all" />
                  <Sparkles
                    className="text-amber-400 relative z-10"
                    size={20}
                  />
                  <span className="text-xs text-gray-300 relative z-10 tracking-wide">
                    Shop
                  </span>
                </motion.button>

                {/* Book Now Button - Highlighted */}
                <motion.button
                  onClick={() =>
                    document
                      .getElementById("contact")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-t from-orange-600/30 to-red-600/30 px-4 py-4 flex flex-col items-center justify-center gap-1 relative group overflow-hidden border-x-2 border-orange-500/40"
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-yellow-400/20 to-orange-500/20"
                    animate={{
                      x: ["-100%", "100%"],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                  <Calendar
                    className="text-white relative z-10"
                    size={22}
                  />
                  <span className="text-xs text-white relative z-10 tracking-wide">
                    Book Now
                  </span>
                </motion.button>

                {/* Events Button */}
                <motion.button
                  onClick={() =>
                    document
                      .getElementById("services")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  whileTap={{ scale: 0.95 }}
                  className="bg-black/95 px-4 py-4 flex flex-col items-center justify-center gap-1 relative group overflow-hidden"
                >
                  <motion.div className="absolute inset-0 bg-gradient-to-t from-orange-500/0 to-orange-500/0 group-active:from-orange-500/20 group-active:to-orange-500/10 transition-all" />
                  <motion.div
                    animate={{
                      rotate: [0, 10, -10, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                    }}
                    className="relative z-10"
                  >
                    <Sparkles
                      className="text-amber-400"
                      size={20}
                    />
                  </motion.div>
                  <span className="text-xs text-gray-300 relative z-10 tracking-wide">
                    Events
                  </span>
                </motion.button>
              </div>
            </div>
          </motion.div>

          <SpinHero />
          <SpinAbout />
          <SpinClothing />
          <SpinServices />
          <SpinGallery />
          <SpinContact />
          <SpinFooter />
        </div>
      )}
    </>
  );
}
