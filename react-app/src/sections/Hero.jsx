import { Suspense, useState, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { motion } from "framer-motion";
import { ArrowRight, Phone, ChevronDown } from "lucide-react";
import MetalGear from "../components/three/MetalGear";
import SparkParticles from "../components/three/SparkParticles";
import { useTheme } from "../hooks/ThemeContext";

export default function Hero() {
  const { theme } = useTheme();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    let rafId = null;
    let lastX = 0, lastY = 0;
    const h = (e) => {
      lastX = (e.clientX / window.innerWidth - 0.5) * 0.3;
      lastY = (e.clientY / window.innerHeight - 0.5) * 0.3;
    };
    // Update state at ~10fps instead of every mousemove event
    const tick = () => {
      setMousePos((prev) => {
        if (Math.abs(prev.x - lastX) > 0.005 || Math.abs(prev.y - lastY) > 0.005) {
          return { x: lastX, y: lastY };
        }
        return prev;
      });
      rafId = setTimeout(tick, 100);
    };
    tick();
    window.addEventListener('mousemove', h, { passive: true });
    return () => { window.removeEventListener('mousemove', h); clearTimeout(rafId); };
  }, []);

  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) window.scrollTo({ top: el.offsetTop - 72, behavior: "smooth" });
  };

  const lineVar = {
    hidden: { x: -120, opacity: 0, skewX: -8 },
    visible: {
      x: 0,
      opacity: 1,
      skewX: 0,
      transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] },
    },
  };

  return (
    <section
      id="home"
      style={{
        position: "relative",
        minHeight: "100svh",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        background: `linear-gradient(180deg, ${theme.bgPrimary} 0%, ${theme.bgSecondary} 100%)`,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          background: `radial-gradient(circle at 20% 20%, ${theme.accentGlow}, transparent 28%), radial-gradient(circle at 80% 10%, ${theme.accentAltGlow}, transparent 22%), linear-gradient(135deg, ${theme.bgPrimary} 0%, ${theme.bgSecondary} 55%, ${theme.bgPrimary} 100%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          backgroundImage: `linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`,
          backgroundSize: "56px 56px",
          opacity: 0.22,
          maskImage:
            "linear-gradient(180deg, rgba(0,0,0,0.9), transparent 92%)",
          WebkitMaskImage:
            "linear-gradient(180deg, rgba(0,0,0,0.9), transparent 92%)",
        }}
      />
      {/* 3D Sparks — lightweight */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
        <Canvas
          camera={{ position: [0, 0, 8], fov: 50 }}
          dpr={1}
          gl={{ antialias: false, alpha: true, powerPreference: 'low-power' }}
          style={{ background: "transparent" }}
        >
          <Suspense fallback={null}>
            <SparkParticles count={300} />
          </Suspense>
        </Canvas>
      </div>

      {/* BG Image */}
      <div style={{ position: "absolute", inset: 0, zIndex: 1 }}>
        <img
          src="/Images/CNC.jpg"
          alt=""
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: 0.05,
            filter: "grayscale(1) contrast(1.05) brightness(0.55)",
            mixBlendMode: "screen",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(to right, ${theme.bgPrimary} 0%, ${theme.bgPrimary}de 36%, transparent 100%)`,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(to top, ${theme.bgPrimary} 0%, transparent 58%)`,
          }}
        />
      </div>

      <div
        className="container-main"
        style={{
          position: "relative",
          zIndex: 10,
          paddingTop: "clamp(5.5rem, 10vw, 7rem)",
          paddingBottom: "clamp(4rem, 8vw, 6rem)",
        }}
      >
        <div
          className="hero-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "clamp(1.5rem, 4vw, 3rem)",
            alignItems: "center",
          }}
        >
          {/* Left Text */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              style={{
                fontFamily: "'Roboto Mono', monospace",
                fontSize: "0.68rem",
                letterSpacing: "0.28em",
                textTransform: "uppercase",
                color: theme.accent,
                marginBottom: "1rem",
              }}
            >
              INDUSTRIAL EXCELLENCE SINCE 2010
            </motion.div>

            <motion.h1
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
              style={{ marginBottom: "1.25rem" }}
            >
              <motion.span
                variants={lineVar}
                style={{
                  display: "block",
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: "clamp(2.5rem, 7vw, 5rem)",
                  lineHeight: 0.95,
                  letterSpacing: "0.04em",
                  color: theme.textPrimary,
                }}
              >
                PRECISION PROFILE
              </motion.span>
              <motion.span
                variants={lineVar}
                style={{
                  display: "block",
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: "clamp(2.5rem, 7vw, 5rem)",
                  lineHeight: 0.95,
                  letterSpacing: "0.04em",
                  backgroundImage: theme.accentGradient,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  color: "transparent",
                }}
              >
                CUTTING SOLUTIONS
              </motion.span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              style={{
                color: theme.textSecondary,
                fontSize: "clamp(0.92rem, 2vw, 1.05rem)",
                maxWidth: "540px",
                marginBottom: "1.75rem",
                fontWeight: 300,
                lineHeight: 1.7,
              }}
            >
              Delivering high-quality CNC cutting, welding, sheet metal
              fabrication and custom industrial solutions with precision and
              expertise.
            </motion.p>

            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "0.75rem",
                justifyContent: "center",
                alignItems: "center",
                width: "100%",
                maxWidth: "620px",
              }}
            >
              <button
                className="hero-action hero-action-primary"
                onClick={() => scrollTo("#services")}
                style={{
                  display: "inline-flex",
                  flex: "0 0 auto",
                  alignItems: "center",
                  gap: "0.6rem",
                  padding: "0.9rem 1.75rem",
                  fontFamily: "'Roboto Mono', monospace",
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  whiteSpace: "nowrap",
                  color: theme.bgPrimary,
                  background: theme.accent,
                  border: "none",
                  cursor: "pointer",
                  transition: "all 0.3s",
                  clipPath: theme.cardClip
                    ? "polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))"
                    : "none",
                  borderRadius: theme.cardClip ? 0 : "8px",
                }}
              >
                <span>EXPLORE SERVICES</span>
                <ArrowRight size={15} />
              </button>
              <button
                className="hero-action hero-action-secondary"
                onClick={() => scrollTo("#contact")}
                style={{
                  display: "inline-flex",
                  flex: "0 0 auto",
                  alignItems: "center",
                  gap: "0.6rem",
                  padding: "0.9rem 1.75rem",
                  fontFamily: "'Roboto Mono', monospace",
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  whiteSpace: "nowrap",
                  color: theme.textPrimary,
                  background: "transparent",
                  border: `1px solid ${theme.border}`,
                  cursor: "pointer",
                  transition: "all 0.3s",
                  clipPath: theme.cardClip
                    ? "polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))"
                    : "none",
                  borderRadius: theme.cardClip ? 0 : "8px",
                }}
              >
                <span>GET QUOTE</span>
                <Phone size={15} />
              </button>
            </motion.div>
          </div>

          {/* Right 3D Gear */}
          <motion.div
            className="hero-3d"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            style={{
              height: "clamp(280px, 38vw, 460px)",
              position: "relative",
            }}
          >
            <Canvas
              camera={{ position: [0, 0, 6], fov: 45 }}
              dpr={[1, 1.5]}
              gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
              style={{ background: "transparent" }}
            >
              <Suspense fallback={null}>
                <MetalGear mousePos={mousePos} />
              </Suspense>
            </Canvas>
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%,-50%)",
                width: "250px",
                height: "250px",
                background: `${theme.accent}18`,
                borderRadius: "50%",
                filter: "blur(80px)",
                pointerEvents: "none",
              }}
            />
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        onClick={() => scrollTo("#about")}
        style={{
          position: "absolute",
          bottom: "1.25rem",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 10,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.35rem",
          cursor: "pointer",
        }}
      >
        <span
          style={{
            fontFamily: "'Roboto Mono', monospace",
            fontSize: "9px",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: theme.textMuted,
          }}
        >
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ChevronDown size={18} style={{ color: theme.accent }} />
        </motion.div>
      </motion.div>

      <style>{`
        @media(min-width:1024px) { .hero-grid { grid-template-columns: 1.05fr 0.95fr !important; } }
        @media(max-width:1023px) {
          .hero-grid { justify-items: center; text-align: center; }
          .hero-grid > div:first-child { width: 100%; max-width: 680px; margin-left: auto; margin-right: auto; }
          .hero-grid .btn-primary,
          .hero-grid .btn-secondary { margin-left: auto; margin-right: auto; }
          .hero-3d { display: none !important; }
        }
        @media(max-width:640px) {
          .hero-actions {
            display: flex !important;
            flex-wrap: wrap;
            justify-content: center;
            width: 100%;
          }
          .hero-actions .hero-action {
            width: auto;
            min-width: 0;
          }
        }
        @media(max-width:420px) {
          .hero-actions {
            flex-direction: column;
            align-items: center;
          }
          .hero-actions .hero-action {
            width: min(100%, 280px);
          }
        }
      `}</style>
    </section>
  );
}
