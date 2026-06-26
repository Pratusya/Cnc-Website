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
  useEffect(() => {
    const t = setTimeout(onComplete, 1600);
    return () => clearTimeout(t);
  }, [onComplete]);

  return (
    <motion.div
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      style={{
        position: "fixed",
        inset: 0,
        background: theme.bgPrimary,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: "1.25rem",
        zIndex: 99999,
        padding: "1.5rem",
        textAlign: "center",
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, rotate: -6 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 0.45 }}
        style={{
          width: "clamp(96px, 18vw, 140px)",
          height: "clamp(96px, 18vw, 140px)",
          position: "relative",
          display: "grid",
          placeItems: "center",
        }}
      >
        <img
          src="/Images/logo-precision-cutting.svg"
          alt="Gujarat Profil"
          style={{ width: "72%", height: "72%", objectFit: "contain" }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "50%",
            border: `2px solid ${theme.border}`,
            borderTopColor: theme.accent,
            animation: "spin 0.9s linear infinite",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: "12%",
            borderRadius: "50%",
            border: `1px dashed ${theme.accentAlt}`,
            opacity: 0.6,
            animation: "spin 4s linear infinite reverse",
          }}
        />
      </motion.div>
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        style={{
          fontFamily: "'Roboto Mono', monospace",
          fontSize: "0.68rem",
          letterSpacing: "0.28em",
          textTransform: "uppercase",
          color: theme.textMuted,
          maxWidth: "22rem",
          lineHeight: 1.6,
        }}
      >
        Loading the industrial experience
      </motion.p>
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
