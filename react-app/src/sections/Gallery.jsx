import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Search, Eye, X, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react'
import { useTheme } from '../hooks/ThemeContext'

const galleryData = [
  { id: 1, src: '/Images/profile cutting/profile cuting.jfif', title: 'Profile Cutting', desc: 'Precision cutting solutions for industrial applications' },
  { id: 2, src: '/Images/press machine/1.jpeg', title: 'Press Machine', desc: 'Press machines for metal forming and shaping' },
  { id: 3, src: '/Images/scarp pipes/1.jpeg', title: 'Scrap Pipes', desc: 'Quality scrap pipe collection and recycling' },
  { id: 4, src: '/Images/CNC.jpg', title: 'CNC Machine', desc: 'Precision manufacturing CNC equipment' },
  { id: 5, src: '/Images/genrator/1.jpeg', title: 'Diesel Generator', desc: 'Continuous power supply generators' },
  { id: 6, src: '/Images/Ms scrap/ms scrap.jfif', title: 'MS Scrap', desc: 'Mild steel scrap for recycling' },
  { id: 7, src: '/Images/ms plates.jpg', title: 'MS Plate', desc: 'Steel plates for construction' },
  { id: 8, src: '/Images/scarp pipes/2.jpeg', title: 'MS Pipe', desc: 'Steel pipes for structural use' },
  { id: 9, src: '/Images/motor scrap/motor.jpg', title: 'Motor Scrap', desc: 'Motor scrap recycling services' },
]

export default function Gallery() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const { theme } = useTheme()
  const [search, setSearch] = useState('')
  const [lightbox, setLightbox] = useState(null)

  const filtered = galleryData.filter((item) => item.title.toLowerCase().includes(search.toLowerCase()) || item.desc.toLowerCase().includes(search.toLowerCase()))
  const scrollTo = (href) => { const el = document.querySelector(href); if (el) window.scrollTo({ top: el.offsetTop - 72, behavior: 'smooth' }) }

  return (
    <section id="gallery" ref={ref} style={{ position: 'relative', padding: '5rem 0', background: theme.bgSecondary }}>
      <div className="container-main" style={{ position: 'relative', zIndex: 10 }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <motion.span initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}}
            style={{ display: 'block', fontFamily: "'Roboto Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: theme.accent, marginBottom: '0.5rem' }}>OUR WORK</motion.span>
          <motion.h2 initial={{ y: 30, opacity: 0 }} animate={isInView ? { y: 0, opacity: 1 } : {}} transition={{ duration: 0.4 }}
            style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(2.2rem, 5vw, 4rem)', letterSpacing: '0.04em', color: theme.textPrimary, lineHeight: 1 }}>OUR GALLERY</motion.h2>
          <motion.p initial={{ y: 20, opacity: 0 }} animate={isInView ? { y: 0, opacity: 1 } : {}} transition={{ delay: 0.1 }}
            style={{ color: theme.textSecondary, marginTop: '0.75rem', maxWidth: '520px', marginLeft: 'auto', marginRight: 'auto', lineHeight: 1.6, fontSize: '0.9rem' }}>
            Explore our machinery, equipment, and industrial capabilities
          </motion.p>
          <motion.div initial={{ scaleX: 0 }} animate={isInView ? { scaleX: 1 } : {}} transition={{ delay: 0.2, duration: 0.4 }}
            style={{ width: '80px', height: '3px', background: theme.lineGradient, margin: '1.25rem auto 0' }} />
        </div>

        {/* Search */}
        <motion.div initial={{ y: 20, opacity: 0 }} animate={isInView ? { y: 0, opacity: 1 } : {}} transition={{ delay: 0.25 }}
          style={{ maxWidth: '380px', margin: '0 auto 2.5rem', position: 'relative' }}>
          <Search size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: theme.textMuted }} />
          <input type="text" placeholder="Search images..." value={search} onChange={(e) => setSearch(e.target.value)}
            style={{
              width: '100%', padding: '0.85rem 1rem 0.85rem 2.75rem', background: theme.bgCard,
              border: `1px solid ${theme.border}`, color: theme.textPrimary,
              fontFamily: "'Roboto Mono', monospace", fontSize: '0.8rem', outline: 'none',
              borderRadius: theme.cardClip ? 0 : '8px', transition: 'border-color 0.3s',
            }}
            onFocus={(e) => { e.target.style.borderColor = theme.accent }}
            onBlur={(e) => { e.target.style.borderColor = theme.border }}
          />
        </motion.div>

        {/* Grid */}
        <div className="gallery-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
          {filtered.map((item, i) => (
            <motion.div key={item.id} initial={{ y: 40, opacity: 0 }} animate={isInView ? { y: 0, opacity: 1 } : {}}
              transition={{ delay: 0.15 + i * 0.05 }}
              onClick={() => setLightbox(i)}
              style={{
                position: 'relative', overflow: 'hidden', aspectRatio: '4/3', background: theme.bgCard, cursor: 'pointer',
                clipPath: theme.cardClip ? 'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))' : 'none',
                borderRadius: theme.cardClip ? 0 : '10px',
              }}>
              <img src={item.src} alt={item.title} loading="lazy"
                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s' }}
                onMouseEnter={(e) => { e.target.style.transform = 'scale(1.08)' }}
                onMouseLeave={(e) => { e.target.style.transform = 'scale(1)' }} />
              <div style={{
                position: 'absolute', inset: 0, background: `${theme.accent}dd`,
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                opacity: 0, transition: 'opacity 0.3s',
              }}
                onMouseEnter={(e) => { e.currentTarget.style.opacity = 1 }}
                onMouseLeave={(e) => { e.currentTarget.style.opacity = 0 }}>
                <h4 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '1.15rem', letterSpacing: '0.06em', color: 'white', marginBottom: '0.35rem' }}>{item.title}</h4>
                <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.7rem', textAlign: 'center', padding: '0 1rem', lineHeight: 1.4 }}>{item.desc}</p>
                <Eye size={20} style={{ marginTop: '0.75rem', color: 'white' }} />
              </div>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '3rem 0', color: theme.textMuted }}>
            <p style={{ fontFamily: "'Roboto Mono', monospace", fontSize: '0.85rem' }}>No images found for "{search}"</p>
          </div>
        )}

        <motion.div initial={{ y: 20, opacity: 0 }} animate={isInView ? { y: 0, opacity: 1 } : {}} transition={{ delay: 0.6 }}
          style={{ textAlign: 'center', marginTop: '2.5rem' }}>
          <button onClick={() => scrollTo('#contact')}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.6rem', padding: '0.85rem 1.5rem',
              fontFamily: "'Roboto Mono', monospace", fontSize: '0.78rem', fontWeight: 600,
              letterSpacing: '0.1em', textTransform: 'uppercase', color: theme.bgPrimary,
              background: theme.accent, border: 'none', cursor: 'pointer',
              clipPath: theme.cardClip ? 'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))' : 'none',
              borderRadius: theme.cardClip ? 0 : '8px',
            }}>
            <span>DISCUSS YOUR PROJECT</span><ArrowRight size={15} />
          </button>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && filtered[lightbox] && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            style={{ position: 'fixed', inset: 0, zIndex: 10000, background: 'rgba(0,0,0,0.95)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              style={{ position: 'relative', maxWidth: '850px', width: '100%', margin: '0 1.5rem' }}>
              <button onClick={() => setLightbox(null)} style={{ position: 'absolute', top: '-2.5rem', right: 0, color: 'rgba(255,255,255,0.6)', background: 'none', border: 'none', cursor: 'pointer' }}><X size={26} /></button>
              <img src={filtered[lightbox].src} alt={filtered[lightbox].title} style={{ width: '100%', maxHeight: '75vh', objectFit: 'contain', border: `2px solid ${theme.border}`, display: 'block' }} />
              <div style={{ marginTop: '0.75rem' }}>
                <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '1.2rem', letterSpacing: '0.06em' }}>{filtered[lightbox].title}</h3>
                <p style={{ color: theme.textSecondary, fontSize: '0.8rem', marginTop: '0.2rem' }}>{filtered[lightbox].desc}</p>
              </div>
              <button onClick={(e) => { e.stopPropagation(); setLightbox((p) => (p > 0 ? p - 1 : filtered.length - 1)) }}
                style={{ position: 'absolute', left: '0.5rem', top: '50%', transform: 'translateY(-50%)', width: '36px', height: '36px', background: 'rgba(0,0,0,0.7)', border: 'none', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><ChevronLeft size={18} /></button>
              <button onClick={(e) => { e.stopPropagation(); setLightbox((p) => (p < filtered.length - 1 ? p + 1 : 0)) }}
                style={{ position: 'absolute', right: '0.5rem', top: '50%', transform: 'translateY(-50%)', width: '36px', height: '36px', background: 'rgba(0,0,0,0.7)', border: 'none', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><ChevronRight size={18} /></button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`@media(min-width:1024px) { .gallery-grid { grid-template-columns: repeat(3, 1fr) !important; } }`}</style>
    </section>
  )
}
