import { MapPin, Phone, Mail } from 'lucide-react'
import { useTheme } from '../hooks/ThemeContext'

const quickLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#products', label: 'Products' },
  { href: '#contact', label: 'Contact' },
]

const serviceLinks = [
  { href: '#services', label: 'Profile Cutting' },
  { href: '#services', label: 'CNC Services' },
  { href: '#services', label: 'Manual Cutting' },
  { href: '#services', label: 'MS Pipe & Plate' },
]

export default function Footer() {
  const { theme } = useTheme()

  const scrollTo = (e, href) => {
    e.preventDefault()
    const el = document.querySelector(href)
    if (el) window.scrollTo({ top: el.offsetTop - 72, behavior: 'smooth' })
  }

  const linkStyle = {
    color: theme.textSecondary, fontSize: '0.82rem', textDecoration: 'none',
    fontFamily: "'Roboto Mono', monospace", letterSpacing: '0.04em', transition: 'color 0.2s',
  }

  return (
    <footer style={{ position: 'relative', background: theme.bgPrimary }}>
      {/* Hatch divider */}
      <div style={{
        width: '100%', height: '36px', opacity: 0.25,
        background: `repeating-linear-gradient(45deg, transparent, transparent 4px, ${theme.border} 4px, ${theme.border} 5px)`,
      }} />

      <div className="container-main" style={{ paddingTop: '3.5rem', paddingBottom: '1.5rem' }}>
        <div className="footer-grid" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2.5rem' }}>
          {/* Brand */}
          <div>
            <img src="/Images/logo-precision-cutting.svg" alt="Gujarat Profil" style={{ height: '44px', marginBottom: '1rem', display: 'block' }} />
            <p style={{ color: theme.textSecondary, fontSize: '0.85rem', lineHeight: 1.7, maxWidth: '260px' }}>
              Leading provider of precision profile cutting solutions and industrial services.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '1.05rem', letterSpacing: '0.08em', marginBottom: '1.25rem', color: theme.textPrimary }}>QUICK LINKS</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} onClick={(e) => scrollTo(e, link.href)} style={linkStyle}
                    onMouseEnter={(e) => { e.target.style.color = theme.accent }}
                    onMouseLeave={(e) => { e.target.style.color = theme.textSecondary }}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '1.05rem', letterSpacing: '0.08em', marginBottom: '1.25rem', color: theme.textPrimary }}>OUR SERVICES</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} onClick={(e) => scrollTo(e, link.href)} style={linkStyle}
                    onMouseEnter={(e) => { e.target.style.color = theme.accent }}
                    onMouseLeave={(e) => { e.target.style.color = theme.textSecondary }}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '1.05rem', letterSpacing: '0.08em', marginBottom: '1.25rem', color: theme.textPrimary }}>CONTACT INFO</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
                <MapPin size={15} style={{ color: theme.accent, flexShrink: 0, marginTop: '2px' }} />
                <span style={{ color: theme.textSecondary, fontSize: '0.82rem', lineHeight: 1.5 }}>PLOT NO. 40/B, SHREEJI SCRAP YARD, ALANG, Bhavnagar, Gujarat</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Phone size={15} style={{ color: theme.accent, flexShrink: 0 }} />
                <a href="tel:+919375004334" style={linkStyle}
                  onMouseEnter={(e) => { e.target.style.color = theme.accent }}
                  onMouseLeave={(e) => { e.target.style.color = theme.textSecondary }}>+91 9375004334</a>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Mail size={15} style={{ color: theme.accent, flexShrink: 0 }} />
                <a href="mailto:id-gujratprofile.7@gmail.com" style={linkStyle}
                  onMouseEnter={(e) => { e.target.style.color = theme.accent }}
                  onMouseLeave={(e) => { e.target.style.color = theme.textSecondary }}>id-gujratprofile.7@gmail.com</a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: `1px solid ${theme.border}`, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
          <p style={{ color: theme.textMuted, fontSize: '0.72rem', fontFamily: "'Roboto Mono', monospace", letterSpacing: '0.04em' }}>
            © {new Date().getFullYear()} Gujarat Profil. All rights reserved.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            {['F', 'T', 'L', 'I'].map((letter) => (
              <a key={letter} href="#" aria-label={letter} style={{
                width: '34px', height: '34px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                border: `1px solid ${theme.border}`, color: theme.textSecondary,
                fontSize: '0.7rem', fontFamily: "'Roboto Mono', monospace", fontWeight: 600,
                textDecoration: 'none', transition: 'all 0.2s',
                borderRadius: theme.cardClip ? 0 : '6px',
              }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = theme.accent; e.currentTarget.style.color = theme.accent; e.currentTarget.style.background = theme.bgHover }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = theme.border; e.currentTarget.style.color = theme.textSecondary; e.currentTarget.style.background = 'transparent' }}>
                {letter}
              </a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media(min-width:640px) { .footer-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media(min-width:1024px) { .footer-grid { grid-template-columns: 1.4fr 1fr 1fr 1.2fr !important; } }
      `}</style>
    </footer>
  )
}
