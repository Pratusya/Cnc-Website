import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronUp } from "lucide-react";
import { ThemeProvider, useTheme } from "./hooks/ThemeContext";

import Navbar from "./components/Navbar";
import Marquee from "./components/Marquee";
import ThemeToggle from "./components/ThemeToggle";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Services from "./sections/Services";
import Products from "./sections/Products";
import Gallery from "./sections/Gallery";
import WhyChoose from "./sections/WhyChoose";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

function LoadingScreen({ onComplete }) {
  const { theme } = useTheme();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 250);
          return 100;
        }
        return p + Math.floor(Math.random() * 18) + 4;
      });
    }, 120);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: "fixed",
        inset: 0,
        background: theme.bgPrimary,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        zIndex: 99999,
        padding: "2rem",
      }}
    >
      <div style={{ width: '100%', maxWidth: '300px', display: 'flex', flexDirection: 'column', gap: '1.25rem', alignItems: 'center' }}>
        <motion.img 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          src="/Images/logo-precision-cutting.svg" 
          alt="Gujarat Profil" 
          style={{ height: '55px', width: 'auto', marginBottom: '1rem', filter: `drop-shadow(0 0 10px ${theme.accentGlow})` }} 
        />
        
        <div style={{
          width: '100%',
          height: '3px',
          background: theme.bgCard,
          position: 'relative',
          overflow: 'hidden',
          borderRadius: '2px'
        }}>
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: "easeOut", duration: 0.2 }}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              height: '100%',
              background: theme.lineGradient,
              boxShadow: `0 0 12px ${theme.accent}`
            }}
          />
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              fontFamily: "'Roboto Mono', monospace",
              fontSize: "0.68rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: theme.textSecondary,
            }}
          >
            System Init
          </motion.div>
          <motion.div 
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "1.1rem",
              color: theme.textPrimary,
              letterSpacing: "0.05em"
            }}
          >
            {Math.min(progress, 100)}%
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

function BackToTop() {
  const { theme } = useTheme();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const h = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          style={{
            position: "fixed",
            bottom: "2rem",
            right: "2rem",
            width: "48px",
            height: "48px",
            background: theme.accent,
            color: theme.bgPrimary,
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 999,
            clipPath: theme.cardClip
              ? "polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))"
              : "none",
            borderRadius: theme.cardClip ? 0 : "12px",
          }}
          whileHover={{ y: -4 }}
        >
          <ChevronUp size={20} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

function DiagonalDivider({ flip = false }) {
  const { theme } = useTheme();
  return (
    <div
      style={{
        width: "100%",
        height: "clamp(44px, 6vw, 60px)",
        position: "relative",
        overflow: "hidden",
        transform: flip ? "scaleY(-1)" : "none",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "-5%",
          width: "110%",
          height: "100%",
          background: theme.bgSecondary,
          transform: "skewY(-1.5deg)",
          transformOrigin: "top left",
        }}
      />
    </div>
  );
}

function AppContent() {
  const [loading, setLoading] = useState(true);
  const { theme } = useTheme();

  return (
    <>
      {theme.showNoise && <div className="noise-overlay" />}

      <AnimatePresence>
        {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <>
          <Navbar />
          <main>
            <Hero />
            <Marquee />
            <About />
            <DiagonalDivider />
            <Services />
            <DiagonalDivider flip />
            <Products />
            <Marquee />
            <Gallery />
            <DiagonalDivider />
            <WhyChoose />
            <DiagonalDivider flip />
            <Contact />
          </main>
          <Footer />
          <BackToTop />
          <ThemeToggle />
        </>
      )}

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
