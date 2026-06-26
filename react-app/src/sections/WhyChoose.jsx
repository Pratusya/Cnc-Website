import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Shield, Clock, Wrench, Users } from 'lucide-react'
import { useTheme } from '../hooks/ThemeContext'

const features = [
  { icon: Shield, title: 'Quality Assurance', desc: 'Rigorous quality control ensures every project meets the highest standards.' },
  { icon: Clock, title: 'Timely Delivery', desc: 'We respect deadlines and ensure prompt delivery without compromising quality.' },
  { icon: Wrench, title: 'Custom Solutions', desc: 'Tailored solutions designed to meet your specific industrial requirements.' },
  { icon: Users, title: 'Skilled Team', desc: 'Experienced professionals dedicated to delivering exceptional results.' },
]

export default function WhyChoose() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const { theme } = useTheme()

  return (
    <section id="why-choose" ref={ref} style={{ position: 'relative', padding: '5rem 0', background: theme.bgPrimary }}>
      <div className="container-main" style={{ position: 'relative', zIndex: 10 }}>
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <motion.span initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}}
            style={{ display: 'block', fontFamily: "'Roboto Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: theme.accent, marginBottom: '0.5rem' }}>OUR ADVANTAGE</motion.span>
          <motion.h2 initial={{ y: 30, opacity: 0 }} animate={isInView ? { y: 0, opacity: 1 } : {}} transition={{ duration: 0.4 }}
            style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(2.2rem, 5vw, 4rem)', letterSpacing: '0.04em', color: theme.textPrimary, lineHeight: 1 }}>WHY CHOOSE US</motion.h2>
          <motion.p initial={{ y: 20, opacity: 0 }} animate={isInView ? { y: 0, opacity: 1 } : {}} transition={{ delay: 0.1 }}
            style={{ color: theme.textSecondary, marginTop: '0.75rem', maxWidth: '500px', marginLeft: 'auto', marginRight: 'auto', lineHeight: 1.6, fontSize: '0.9rem' }}>
            Our commitment to excellence sets us apart in the industry
          </motion.p>
          <motion.div initial={{ scaleX: 0 }} animate={isInView ? { scaleX: 1 } : {}} transition={{ delay: 0.2, duration: 0.4 }}
            style={{ width: '80px', height: '3px', background: theme.lineGradient, margin: '1.25rem auto 0' }} />
        </div>

        <div className="why-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.25rem' }}>
          {features.map((feat, i) => {
            const Icon = feat.icon
            return (
              <motion.div key={feat.title} initial={{ scale: 0.85, opacity: 0 }} animate={isInView ? { scale: 1, opacity: 1 } : {}}
                transition={{ delay: 0.15 + i * 0.1, duration: 0.4 }}
                style={{
                  textAlign: 'center', padding: '2rem 1.25rem 1.75rem', overflow: 'hidden',
                  border: `1px solid ${theme.border}`, background: `linear-gradient(to bottom, ${theme.bgSecondary}, ${theme.bgPrimary})`,
                  transition: 'border-color 0.3s, box-shadow 0.3s',
                  clipPath: theme.cardClip ? 'polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px))' : 'none',
                  borderRadius: theme.cardClip ? 0 : '12px',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = theme.accent; e.currentTarget.style.boxShadow = `0 0 25px ${theme.accentGlow}` }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = theme.border; e.currentTarget.style.boxShadow = 'none' }}>
                <div style={{
                  width: '56px', height: '56px', margin: '0 auto 1.25rem',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  border: `1px solid ${theme.border}`, transform: 'rotate(45deg)',
                }}>
                  <Icon size={24} style={{ color: theme.accent, transform: 'rotate(-45deg)' }} />
                </div>
                <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '1.1rem', letterSpacing: '0.06em', marginBottom: '0.6rem', color: theme.textPrimary }}>{feat.title}</h3>
                <p style={{ color: theme.textSecondary, fontSize: '0.82rem', lineHeight: 1.55 }}>{feat.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
      <style>{`@media(min-width:1024px) { .why-grid { grid-template-columns: repeat(4, 1fr) !important; } }`}</style>
    </section>
  )
}
