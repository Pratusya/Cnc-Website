import { useRef, useState, Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { motion, useInView } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, Send, ArrowRight } from 'lucide-react'
import SpinningBolt from '../components/three/SpinningBolt'
import { useTheme } from '../hooks/ThemeContext'

const contactInfo = [
  { icon: MapPin, title: 'Location', value: 'PLOT NO. 40/B, SHREEJI SCRAP YARD, ALANG, Bhavnagar, Gujarat, India' },
  { icon: Phone, title: 'Phone', value: '+91 9375004334', href: 'tel:+919375004334' },
  { icon: Mail, title: 'Email', value: 'id-gujratprofile.7@gmail.com', href: 'mailto:id-gujratprofile.7@gmail.com' },
  { icon: Clock, title: 'Working Hours', value: 'Mon - Sat: 9:00 AM - 6:00 PM' },
]

export default function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const { theme } = useTheme()
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
    setFormData({ name: '', email: '', phone: '', message: '' })
  }

  const inputStyle = {
    width: '100%', padding: '0.85rem 1rem', background: theme.bgCard,
    border: `1px solid ${theme.border}`, color: theme.textPrimary,
    fontFamily: "'Roboto Mono', monospace", fontSize: '0.8rem', outline: 'none',
    transition: 'border-color 0.3s, box-shadow 0.3s',
    borderRadius: theme.cardClip ? 0 : '8px',
  }

  const handleFocus = (e) => { e.target.style.borderColor = theme.accent; e.target.style.boxShadow = `0 0 12px ${theme.accentGlow}` }
  const handleBlur = (e) => { e.target.style.borderColor = theme.border; e.target.style.boxShadow = 'none' }

  return (
    <section id="contact" ref={ref} style={{ position: 'relative', padding: '5rem 0', background: theme.bgSecondary }}>
      <div className="container-main" style={{ position: 'relative', zIndex: 10 }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <motion.span initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}}
            style={{ display: 'block', fontFamily: "'Roboto Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: theme.accent, marginBottom: '0.5rem' }}>CONTACT US</motion.span>
          <motion.h2 initial={{ y: 30, opacity: 0 }} animate={isInView ? { y: 0, opacity: 1 } : {}} transition={{ duration: 0.4 }}
            style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(2.2rem, 5vw, 4rem)', letterSpacing: '0.04em', color: theme.textPrimary, lineHeight: 1 }}>GET IN TOUCH</motion.h2>
          <motion.p initial={{ y: 20, opacity: 0 }} animate={isInView ? { y: 0, opacity: 1 } : {}} transition={{ delay: 0.1 }}
            style={{ color: theme.textSecondary, marginTop: '0.75rem', maxWidth: '500px', marginLeft: 'auto', marginRight: 'auto', lineHeight: 1.6, fontSize: '0.9rem' }}>
            Ready to start your project? Contact us today for a consultation
          </motion.p>
          <motion.div initial={{ scaleX: 0 }} animate={isInView ? { scaleX: 1 } : {}} transition={{ delay: 0.2, duration: 0.4 }}
            style={{ width: '80px', height: '3px', background: theme.lineGradient, margin: '1.25rem auto 0' }} />
        </div>

        {/* 3-column layout: Info | Form | Map */}
        <div className="contact-grid" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>

          {/* Contact Info Column */}
          <motion.div initial={{ y: 40, opacity: 0 }} animate={isInView ? { y: 0, opacity: 1 } : {}} transition={{ delay: 0.2 }}
            style={{
              padding: '2rem', background: `linear-gradient(135deg, ${theme.bgCard}, ${theme.bgPrimary})`,
              border: `1px solid ${theme.border}`,
              clipPath: theme.cardClip ? 'polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px))' : 'none',
              borderRadius: theme.cardClip ? 0 : '14px',
            }}>
            <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '1.3rem', letterSpacing: '0.08em', color: theme.textPrimary, marginBottom: '1.75rem' }}>CONTACT INFORMATION</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {contactInfo.map((item, i) => {
                const Icon = item.icon
                return (
                  <motion.div key={item.title} initial={{ x: -20, opacity: 0 }} animate={isInView ? { x: 0, opacity: 1 } : {}} transition={{ delay: 0.3 + i * 0.08 }}
                    style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                    <div style={{
                      width: '42px', height: '42px', flexShrink: 0,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      border: `1px solid ${theme.border}`, background: theme.bgPrimary,
                      clipPath: theme.cardClip ? 'polygon(0 0, calc(100% - 5px) 0, 100% 5px, 100% 100%, 5px 100%, 0 calc(100% - 5px))' : 'none',
                      borderRadius: theme.cardClip ? 0 : '6px',
                    }}>
                      <Icon size={18} style={{ color: theme.accent }} />
                    </div>
                    <div>
                      <h4 style={{ fontFamily: "'Roboto Mono', monospace", fontSize: '0.65rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: theme.accent, marginBottom: '0.25rem' }}>{item.title}</h4>
                      {item.href ? (
                        <a href={item.href} style={{ color: theme.textPrimary, textDecoration: 'none', fontSize: '0.85rem', transition: 'color 0.2s' }}
                          onMouseEnter={(e) => { e.target.style.color = theme.accent }}
                          onMouseLeave={(e) => { e.target.style.color = theme.textPrimary }}>
                          {item.value}
                        </a>
                      ) : (
                        <p style={{ color: theme.textSecondary, fontSize: '0.85rem', lineHeight: 1.5 }}>{item.value}</p>
                      )}
                    </div>
                  </motion.div>
                )
              })}
            </div>

            {/* 3D Bolt */}
            <div className="bolt-3d" style={{ height: '160px', marginTop: '1.5rem' }}>
              <Canvas camera={{ position: [0, 0, 4], fov: 40 }} dpr={1} gl={{ antialias: false, powerPreference: 'low-power' }}>
                <Suspense fallback={null}><SpinningBolt /></Suspense>
              </Canvas>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div initial={{ y: 40, opacity: 0 }} animate={isInView ? { y: 0, opacity: 1 } : {}} transition={{ delay: 0.3 }}
            style={{
              padding: '2rem', background: `linear-gradient(135deg, ${theme.bgCard}, ${theme.bgPrimary})`,
              border: `1px solid ${theme.border}`,
              clipPath: theme.cardClip ? 'polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px))' : 'none',
              borderRadius: theme.cardClip ? 0 : '14px',
            }}>
            <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '1.3rem', letterSpacing: '0.08em', color: theme.textPrimary, marginBottom: '1.75rem' }}>SEND US A MESSAGE</h3>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <input type="text" placeholder="Your Name *" required value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                style={inputStyle} onFocus={handleFocus} onBlur={handleBlur} />
              <input type="email" placeholder="Your Email *" required value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                style={inputStyle} onFocus={handleFocus} onBlur={handleBlur} />
              <input type="tel" placeholder="Your Phone" value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                style={inputStyle} onFocus={handleFocus} onBlur={handleBlur} />
              <textarea placeholder="Your Message *" required rows={4} value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                style={{ ...inputStyle, resize: 'vertical', minHeight: '100px' }} onFocus={handleFocus} onBlur={handleBlur} />
              <button type="submit"
                style={{
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '0.6rem',
                  padding: '0.9rem 1.5rem', fontFamily: "'Roboto Mono', monospace", fontSize: '0.78rem',
                  fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase',
                  color: theme.bgPrimary, background: theme.accent, border: 'none', cursor: 'pointer', width: '100%',
                  transition: 'all 0.3s',
                  clipPath: theme.cardClip ? 'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))' : 'none',
                  borderRadius: theme.cardClip ? 0 : '8px',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.boxShadow = `0 0 25px ${theme.accentGlow}` }}
                onMouseLeave={(e) => { e.currentTarget.style.boxShadow = 'none' }}>
                {submitted ? '✓ MESSAGE SENT!' : <><span>SEND MESSAGE</span><Send size={15} /></>}
              </button>
            </form>
          </motion.div>

          {/* Map */}
          <motion.div initial={{ y: 40, opacity: 0 }} animate={isInView ? { y: 0, opacity: 1 } : {}} transition={{ delay: 0.4 }}
            style={{
              overflow: 'hidden', border: `1px solid ${theme.border}`,
              clipPath: theme.cardClip ? 'polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px))' : 'none',
              borderRadius: theme.cardClip ? 0 : '14px',
            }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3691.8899999999994!2d72.1716083!3d21.3962436!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be1efcad9a2d34b%3A0x4bbe421fe8baaf51!2sGujrat%20Profile!5e0!3m2!1sen!2sin!4v1625097600000!5m2!1sen!2sin"
              allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              title="Gujarat Profil Location Map"
              style={{ width: '100%', height: '300px', border: 'none', filter: 'grayscale(0.7) contrast(1.1) brightness(0.75)', transition: 'filter 0.3s' }}
              onMouseEnter={(e) => { e.target.style.filter = 'grayscale(0.2) contrast(1) brightness(0.9)' }}
              onMouseLeave={(e) => { e.target.style.filter = 'grayscale(0.7) contrast(1.1) brightness(0.75)' }}
            />
            <div style={{ padding: '1.25rem', background: theme.bgPrimary, borderTop: `1px solid ${theme.border}` }}>
              <h4 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '1rem', letterSpacing: '0.06em', marginBottom: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: theme.textPrimary }}>
                <MapPin size={16} style={{ color: theme.accent }} /> FIND US HERE
              </h4>
              <p style={{ color: theme.textSecondary, fontSize: '0.8rem', lineHeight: 1.5 }}>
                Visit our facility at PLOT NO. 40/B, SHREEJI SCRAP YARD, ALANG, Bhavnagar, Gujarat
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media(min-width:1024px) { .contact-grid { grid-template-columns: 1fr 1fr 1fr !important; } }
        @media(max-width:767px) { .bolt-3d { display: none !important; } }
      `}</style>
    </section>
  )
}
