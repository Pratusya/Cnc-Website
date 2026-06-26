import { Suspense, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { motion, useInView } from 'framer-motion'
import { CheckCircle, ArrowRight } from 'lucide-react'
import WireframeShape from '../components/three/WireframeShape'
import { useCountUp } from '../hooks/useAnimations'
import { useTheme } from '../hooks/ThemeContext'

const features = ['Advanced CNC Technology', 'Skilled Technicians', 'Quality Assurance', 'Timely Delivery']
const stats = [
  { value: 500, suffix: '+', label: 'Projects Completed' },
  { value: 15, suffix: '+', label: 'Years Experience' },
  { value: 50, suffix: '+', label: 'Happy Clients' },
  { value: 24, suffix: '/7', label: 'Support Available' },
]

function StatItem({ value, suffix, label, theme }) {
  const { count, ref } = useCountUp(value, 2000)
  return (
    <div ref={ref} style={{ textAlign: 'center', padding: '1rem 0' }}>
      <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: theme.accent, lineHeight: 1 }}>
        {count}<span style={{ fontSize: '0.6em' }}>{suffix}</span>
      </div>
      <div style={{ fontFamily: "'Roboto Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: theme.textSecondary, marginTop: '0.4rem' }}>{label}</div>
    </div>
  )
}

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const { theme } = useTheme()

  const scrollTo = (href) => { const el = document.querySelector(href); if (el) window.scrollTo({ top: el.offsetTop - 72, behavior: 'smooth' }) }

  return (
    <section id="about" ref={ref} style={{ position: 'relative', padding: '5rem 0', overflow: 'hidden', background: theme.bgPrimary }}>
      <div style={{ position: 'absolute', inset: 0, opacity: 0.2, pointerEvents: 'none' }}>
        <Canvas camera={{ position: [0, 0, 6], fov: 50 }} dpr={1} gl={{ antialias: false, powerPreference: 'low-power' }}><Suspense fallback={null}><WireframeShape /></Suspense></Canvas>
      </div>

      <div className="container-main" style={{ position: 'relative', zIndex: 10 }}>
        <div className="about-grid" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '3rem', alignItems: 'center' }}>
          {/* Text */}
          <motion.div initial={{ x: -60, opacity: 0 }} animate={isInView ? { x: 0, opacity: 1 } : {}} transition={{ duration: 0.5 }}>
            <div style={{ fontFamily: "'Roboto Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: theme.accent, marginBottom: '0.5rem' }}>WHO WE ARE</div>
            <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(2.2rem, 5vw, 4rem)', letterSpacing: '0.04em', color: theme.textPrimary, lineHeight: 1, marginBottom: '0.75rem' }}>ABOUT US</h2>
            <div style={{ width: '80px', height: '3px', background: theme.lineGradient, marginBottom: '1.5rem' }} />

            <p style={{ color: theme.textSecondary, lineHeight: 1.8, marginBottom: '1.5rem', fontSize: 'clamp(0.85rem, 1.5vw, 1rem)' }}>
              Welcome to Gujarat Profil — your trusted provider of high-quality profile cutting services and industrial solutions. With access to advanced machines and skilled operators, we deliver precision results for every project.
            </p>

            <div className="feat-grid" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '0.75rem', marginBottom: '1.5rem' }}>
              {features.map((feat, i) => (
                <motion.div key={feat} initial={{ x: -30, opacity: 0 }} animate={isInView ? { x: 0, opacity: 1 } : {}} transition={{ delay: 0.3 + i * 0.08 }}
                  style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <CheckCircle size={16} style={{ color: theme.accent, flexShrink: 0 }} />
                  <span style={{ fontFamily: "'Roboto Mono', monospace", fontSize: '0.8rem', color: theme.textPrimary }}>{feat}</span>
                </motion.div>
              ))}
            </div>

            <button onClick={() => scrollTo('#contact')}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.6rem', padding: '0.85rem 1.5rem',
                fontFamily: "'Roboto Mono', monospace", fontSize: '0.78rem', fontWeight: 600,
                letterSpacing: '0.1em', textTransform: 'uppercase', color: theme.bgPrimary,
                background: theme.accent, border: 'none', cursor: 'pointer',
                clipPath: theme.cardClip ? 'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))' : 'none',
                borderRadius: theme.cardClip ? 0 : '8px',
              }}>
              <span>LEARN MORE</span><ArrowRight size={15} />
            </button>
          </motion.div>

          {/* Image */}
          <motion.div initial={{ x: 60, opacity: 0 }} animate={isInView ? { x: 0, opacity: 1 } : {}} transition={{ duration: 0.5, delay: 0.2 }}
            style={{ position: 'relative' }}>
            <div style={{
              overflow: 'hidden',
              clipPath: theme.cardClip ? 'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px))' : 'none',
              borderRadius: theme.cardClip ? 0 : '16px',
            }}>
              <img src="/Images/about us.jpg" alt="CNC Cutting Process" style={{ width: '100%', height: 'clamp(280px, 35vw, 420px)', objectFit: 'cover', display: 'block' }} />
              {theme.cardClip && <>
                <div style={{ position: 'absolute', top: 0, right: 0, width: '50px', height: '50px', background: theme.accent, clipPath: 'polygon(100% 0, 0 0, 100% 100%)' }} />
                <div style={{ position: 'absolute', bottom: 0, left: 0, width: '40px', height: '40px', background: theme.accentAlt, clipPath: 'polygon(0 100%, 0 0, 100% 100%)' }} />
              </>}
            </div>

            <motion.div initial={{ scale: 0 }} animate={isInView ? { scale: 1 } : {}} transition={{ delay: 0.8, type: 'spring' }}
              style={{
                position: 'absolute', bottom: '-1rem', left: '-0.5rem', background: theme.accent, color: theme.bgPrimary,
                padding: '1rem 1.25rem', zIndex: 10,
                clipPath: theme.cardClip ? 'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))' : 'none',
                borderRadius: theme.cardClip ? 0 : '10px',
              }}>
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '1.75rem', lineHeight: 1 }}>15+</div>
              <div style={{ fontFamily: "'Roboto Mono', monospace", fontSize: '9px', letterSpacing: '0.15em', textTransform: 'uppercase' }}>Years Experience</div>
            </motion.div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div initial={{ y: 50, opacity: 0 }} animate={isInView ? { y: 0, opacity: 1 } : {}} transition={{ delay: 0.5 }}
          className="stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem', marginTop: '4rem', paddingTop: '2.5rem', borderTop: `1px solid ${theme.border}` }}>
          {stats.map((s) => <StatItem key={s.label} {...s} theme={theme} />)}
        </motion.div>
      </div>

      <style>{`
        @media(min-width:640px) { .feat-grid { grid-template-columns: 1fr 1fr !important; } }
        @media(min-width:1024px) { .about-grid { grid-template-columns: 1fr 1fr !important; } }
        @media(min-width:768px) { .stats-grid { grid-template-columns: repeat(4, 1fr) !important; } }
      `}</style>
    </section>
  )
}
