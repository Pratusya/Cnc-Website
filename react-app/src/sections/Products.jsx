import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Scissors, Grip, Recycle, Cog, Zap, CircleDot, Square, Circle, ArrowRight } from 'lucide-react'
import { useTheme } from '../hooks/ThemeContext'

const products = [
  { icon: Scissors, title: 'Profile Cutting', desc: 'High-precision profile cutting solutions for industrial applications' },
  { icon: Grip, title: 'Press Machine', desc: 'Industrial-grade press machines for metal forming and shaping' },
  { icon: Recycle, title: 'Profile Cutting Scrap', desc: 'Quality metal scraps from profile cutting for recycling' },
  { icon: Cog, title: 'CNC Machine', desc: 'CNC machines for precision manufacturing and cutting' },
  { icon: Zap, title: 'Diesel Generator', desc: 'Reliable diesel generators for continuous power supply' },
  { icon: CircleDot, title: 'MS Scrap', desc: 'Mild steel scrap materials for recycling and applications' },
  { icon: Square, title: 'MS Plate', desc: 'Mild steel plates in various sizes for construction' },
  { icon: Circle, title: 'MS Pipe', desc: 'Durable mild steel pipes for plumbing and structures' },
]

export default function Products() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const { theme } = useTheme()
  const scrollTo = (href) => { const el = document.querySelector(href); if (el) window.scrollTo({ top: el.offsetTop - 72, behavior: 'smooth' }) }

  return (
    <section id="products" ref={ref} style={{ position: 'relative', padding: '5rem 0', background: theme.bgPrimary }}>
      <div className="container-main" style={{ position: 'relative', zIndex: 10 }}>
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <motion.span initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}}
            style={{ display: 'block', fontFamily: "'Roboto Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: theme.accent, marginBottom: '0.5rem' }}>OUR RANGE</motion.span>
          <motion.h2 initial={{ y: 30, opacity: 0 }} animate={isInView ? { y: 0, opacity: 1 } : {}} transition={{ duration: 0.4 }}
            style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(2.2rem, 5vw, 4rem)', letterSpacing: '0.04em', color: theme.textPrimary, lineHeight: 1 }}>OUR PRODUCTS</motion.h2>
          <motion.p initial={{ y: 20, opacity: 0 }} animate={isInView ? { y: 0, opacity: 1 } : {}} transition={{ delay: 0.1 }}
            style={{ color: theme.textSecondary, marginTop: '0.75rem', maxWidth: '500px', marginLeft: 'auto', marginRight: 'auto', lineHeight: 1.6, fontSize: '0.9rem' }}>
            Comprehensive range of industrial products and machinery
          </motion.p>
          <motion.div initial={{ scaleX: 0 }} animate={isInView ? { scaleX: 1 } : {}} transition={{ delay: 0.2, duration: 0.4 }}
            style={{ width: '80px', height: '3px', background: theme.lineGradient, margin: '1.25rem auto 0' }} />
        </div>

        <div className="products-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
          {products.map((p, i) => {
            const Icon = p.icon
            return (
              <motion.div key={p.title} initial={{ y: 40, opacity: 0 }} animate={isInView ? { y: 0, opacity: 1 } : {}}
                transition={{ delay: 0.1 + i * 0.06, duration: 0.35 }}
                onClick={() => scrollTo('#contact')}
                style={{
                  background: theme.bgCardGradient, border: `1px solid ${theme.border}`,
                  padding: '1.5rem', cursor: 'pointer', display: 'flex', flexDirection: 'column',
                  transition: 'border-color 0.3s, box-shadow 0.3s',
                  clipPath: theme.cardClip ? 'polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))' : 'none',
                  borderRadius: theme.cardClip ? 0 : '10px',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = theme.accentAlt; e.currentTarget.style.boxShadow = `0 0 25px ${theme.accentAltGlow}` }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = theme.border; e.currentTarget.style.boxShadow = 'none' }}>
                <div style={{
                  width: '42px', height: '42px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: '0.85rem', border: `1px solid ${theme.border}`, background: theme.bgPrimary,
                  clipPath: theme.cardClip ? 'polygon(0 0, calc(100% - 5px) 0, 100% 5px, 100% 100%, 5px 100%, 0 calc(100% - 5px))' : 'none',
                  borderRadius: theme.cardClip ? 0 : '6px',
                }}>
                  <Icon size={18} style={{ color: theme.accentAlt }} />
                </div>
                <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '1.05rem', letterSpacing: '0.05em', marginBottom: '0.4rem', color: theme.textPrimary }}>{p.title}</h3>
                <p style={{ color: theme.textSecondary, fontSize: '0.78rem', lineHeight: 1.55, marginBottom: '0.75rem', flex: 1 }}>{p.desc}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontFamily: "'Roboto Mono', monospace", fontSize: '0.6rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: theme.textMuted }}>
                  <span>Get Quote</span><ArrowRight size={11} />
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
      <style>{`@media(min-width:1024px) { .products-grid { grid-template-columns: repeat(4, 1fr) !important; } }`}</style>
    </section>
  )
}
