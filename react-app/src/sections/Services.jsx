import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Scissors, Cog, Hand, Factory, Zap, Recycle, ArrowRight } from 'lucide-react'
import { useTheme } from '../hooks/ThemeContext'

const services = [
  { icon: Scissors, title: 'Profile Cutting', description: 'Precision profile cutting services using advanced technology for perfect results every time.' },
  { icon: Cog, title: 'CNC Machine Services', description: 'State-of-the-art CNC machining for complex industrial applications and requirements.' },
  { icon: Hand, title: 'Manual Cutting', description: 'Expert manual cutting for specialized projects requiring human precision and care.' },
  { icon: Factory, title: 'MS Pipe & Plate Sales', description: 'High-quality MS pipes and plates available for all your industrial construction needs.' },
  { icon: Zap, title: 'Diesel Generator', description: 'Reliable diesel generator solutions for uninterrupted power supply in operations.' },
  { icon: Recycle, title: 'Scrap Collection', description: 'Efficient scrap collection and recycling services supporting sustainable practices.' },
]

export default function Services() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const { theme } = useTheme()
  const scrollTo = (href) => { const el = document.querySelector(href); if (el) window.scrollTo({ top: el.offsetTop - 72, behavior: 'smooth' }) }

  return (
    <section id="services" ref={ref} style={{ position: 'relative', padding: '5rem 0', background: theme.bgSecondary }}>
      <div className="container-main" style={{ position: 'relative', zIndex: 10 }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <motion.span initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}}
            style={{ display: 'block', fontFamily: "'Roboto Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: theme.accent, marginBottom: '0.5rem' }}>WHAT WE DO</motion.span>
          <motion.h2 initial={{ y: 30, opacity: 0 }} animate={isInView ? { y: 0, opacity: 1 } : {}} transition={{ duration: 0.4 }}
            style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(2.2rem, 5vw, 4rem)', letterSpacing: '0.04em', color: theme.textPrimary, lineHeight: 1 }}>OUR SERVICES</motion.h2>
          <motion.p initial={{ y: 20, opacity: 0 }} animate={isInView ? { y: 0, opacity: 1 } : {}} transition={{ delay: 0.1 }}
            style={{ color: theme.textSecondary, marginTop: '0.75rem', maxWidth: '540px', marginLeft: 'auto', marginRight: 'auto', lineHeight: 1.6, fontSize: '0.9rem' }}>
            Comprehensive industrial services tailored to meet your specific needs
          </motion.p>
          <motion.div initial={{ scaleX: 0 }} animate={isInView ? { scaleX: 1 } : {}} transition={{ delay: 0.2, duration: 0.4 }}
            style={{ width: '80px', height: '3px', background: theme.lineGradient, margin: '1.25rem auto 0' }} />
        </div>

        {/* Grid */}
        <div className="services-grid" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.25rem' }}>
          {services.map((s, i) => {
            const Icon = s.icon
            return (
              <motion.div key={s.title} initial={{ y: 50, opacity: 0 }} animate={isInView ? { y: 0, opacity: 1 } : {}}
                transition={{ delay: 0.15 + i * 0.08, duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                onClick={() => scrollTo('#contact')}
                style={{
                  background: theme.bgCardGradient, border: `1px solid ${theme.border}`,
                  padding: '1.75rem', cursor: 'pointer', display: 'flex', flexDirection: 'column',
                  transition: 'border-color 0.3s, box-shadow 0.3s',
                  clipPath: theme.cardClip ? 'polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px))' : 'none',
                  borderRadius: theme.cardClip ? 0 : '12px',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = theme.accent; e.currentTarget.style.boxShadow = `0 0 30px ${theme.accentGlow}` }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = theme.border; e.currentTarget.style.boxShadow = 'none' }}>
                <div style={{
                  width: '48px', height: '48px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: '1rem', border: `1px solid ${theme.border}`, background: theme.bgPrimary,
                  clipPath: theme.cardClip ? 'polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))' : 'none',
                  borderRadius: theme.cardClip ? 0 : '8px',
                }}>
                  <Icon size={22} style={{ color: theme.accent }} />
                </div>
                <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '1.15rem', letterSpacing: '0.06em', marginBottom: '0.6rem', color: theme.textPrimary }}>{s.title}</h3>
                <p style={{ color: theme.textSecondary, fontSize: '0.82rem', lineHeight: 1.65, marginBottom: '1rem', flex: 1 }}>{s.description}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontFamily: "'Roboto Mono', monospace", fontSize: '0.65rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: theme.textMuted }}>
                  <span>Learn More</span><ArrowRight size={13} />
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
      <style>{`
        @media(min-width:640px) { .services-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media(min-width:1024px) { .services-grid { grid-template-columns: repeat(3, 1fr) !important; } }
      `}</style>
    </section>
  )
}
