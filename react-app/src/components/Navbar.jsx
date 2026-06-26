import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Palette } from 'lucide-react'
import { useNavbarScroll } from '../hooks/useAnimations'
import { useTheme } from '../hooks/ThemeContext'

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#products', label: 'Products' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#why-choose', label: 'Why Us' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const scrolled = useNavbarScroll(80)
  const { theme, themeId, toggleTheme } = useTheme()

  const scrollTo = (e, href) => {
    e.preventDefault()
    setMobileOpen(false)
    document.body.style.overflow = ''
    const el = document.querySelector(href)
    if (el) window.scrollTo({ top: el.offsetTop - 72, behavior: 'smooth' })
  }

  return (
    <>
      <motion.nav
        initial={{ y: -100 }} animate={{ y: 0 }} transition={{ duration: 0.6, ease: 'easeOut' }}
        style={{
          position: 'fixed', top: 0, left: 0, width: '100%', zIndex: 1000,
          transition: 'all 0.3s ease',
          background: scrolled ? theme.navBg : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderBottom: scrolled ? `2px solid ${theme.navBorder}` : '1px solid transparent',
          boxShadow: scrolled ? `0 4px 30px ${theme.accentGlow}` : 'none',
        }}>
        <div className="container-main" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '72px' }}>
          {/* Logo */}
          <a href="#home" onClick={(e) => scrollTo(e, '#home')} style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', flexShrink: 0 }}>
            <img src="/Images/logo-precision-cutting.svg" alt="Gujarat Profil" style={{ height: '40px' }} />
          </a>

          {/* Desktop Nav */}
          <div className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '0.15rem' }}>
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={(e) => scrollTo(e, link.href)}
                style={{
                  padding: '0.5rem 0.85rem', fontFamily: "'Roboto Mono', monospace",
                  fontSize: '0.68rem', fontWeight: 500, letterSpacing: '0.12em',
                  textTransform: 'uppercase', color: theme.textSecondary,
                  textDecoration: 'none', transition: 'color 0.2s', whiteSpace: 'nowrap',
                }}
                onMouseEnter={(e) => { e.target.style.color = theme.accent }}
                onMouseLeave={(e) => { e.target.style.color = theme.textSecondary }}>
                {link.label}
              </a>
            ))}
          </div>

          {/* Mobile Toggle */}
          <button onClick={() => { setMobileOpen(!mobileOpen); document.body.style.overflow = !mobileOpen ? 'hidden' : '' }}
            className="mobile-toggle"
            style={{ display: 'none', padding: '0.5rem', color: theme.textPrimary, background: 'none', border: 'none', cursor: 'pointer', zIndex: 1001 }}
            aria-label="Toggle menu">
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', zIndex: 998 }}
              onClick={() => { setMobileOpen(false); document.body.style.overflow = '' }} />
            <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              style={{
                position: 'fixed', top: 0, right: 0, width: '280px', height: '100%',
                background: theme.bgSecondary, borderLeft: `1px solid ${theme.border}`,
                zIndex: 999, display: 'flex', flexDirection: 'column', paddingTop: '5rem', paddingLeft: '1.5rem', paddingRight: '1.5rem',
                overflowY: 'auto',
              }}>
              {navLinks.map((link, i) => (
                <motion.a key={link.href} href={link.href} onClick={(e) => scrollTo(e, link.href)}
                  initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.05 + i * 0.04 }}
                  style={{
                    padding: '1rem 0', fontFamily: "'Roboto Mono', monospace",
                    fontSize: '0.85rem', letterSpacing: '0.12em', textTransform: 'uppercase',
                    color: theme.textSecondary, textDecoration: 'none',
                    borderBottom: `1px solid ${theme.bgCard}`, transition: 'color 0.2s',
                  }}
                  onMouseEnter={(e) => { e.target.style.color = theme.accent }}
                  onMouseLeave={(e) => { e.target.style.color = theme.textSecondary }}>
                  {link.label}
                </motion.a>
              ))}

              {/* Theme Toggle inside mobile menu */}
              <motion.button
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.05 + navLinks.length * 0.04 }}
                onClick={toggleTheme}
                style={{
                  display: 'flex', alignItems: 'center', gap: '0.75rem',
                  padding: '1.25rem 0', marginTop: '0.5rem',
                  fontFamily: "'Roboto Mono', monospace", fontSize: '0.75rem',
                  letterSpacing: '0.12em', textTransform: 'uppercase',
                  color: theme.accent, background: 'none', border: 'none',
                  borderTop: `1px solid ${theme.border}`, cursor: 'pointer',
                  width: '100%', textAlign: 'left',
                }}>
                <Palette size={18} />
                <span>{themeId === 'forge' ? 'CLASSIC THEME' : 'FORGE THEME'}</span>
              </motion.button>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 1023px) { .desktop-nav { display: none !important; } .mobile-toggle { display: flex !important; } }
      `}</style>
    </>
  )
}
