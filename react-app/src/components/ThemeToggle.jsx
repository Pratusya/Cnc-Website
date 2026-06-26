import { useTheme } from '../hooks/ThemeContext'
import { motion } from 'framer-motion'
import { Palette, Sparkles } from 'lucide-react'

export default function ThemeToggle() {
  const { theme, themeId, toggleTheme } = useTheme()

  return (
    <>
      <motion.button
        onClick={toggleTheme}
        className="theme-toggle-desktop"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 2, type: 'spring' }}
        title={`Switch to ${themeId === 'forge' ? 'Classic Steel' : 'Industrial Forge'} theme`}
        aria-label="Toggle theme"
        style={{
          position: 'fixed',
          bottom: '1.25rem',
          left: '1.25rem',
          minWidth: '168px',
          height: '52px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
          padding: '0 0.9rem',
          background: theme.bgCardGradient,
          color: theme.textPrimary,
          border: `1px solid ${theme.border}`,
          cursor: 'pointer',
          zIndex: 999,
          transition: 'all 0.3s ease',
          clipPath: theme.cardClip
            ? 'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))'
            : 'none',
          borderRadius: theme.cardClip ? '0' : '14px',
          boxShadow: `0 0 20px ${theme.accentGlow}`,
        }}
        whileHover={{ scale: 1.03, y: -2 }}
        whileTap={{ scale: 0.95 }}
      >
        <span style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <span style={{
            width: '28px', height: '28px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            background: theme.bgPrimary, border: `1px solid ${theme.border}`,
            borderRadius: theme.cardClip ? 0 : '8px',
          }}>
            {themeId === 'forge' ? <Palette size={16} /> : <Sparkles size={16} />}
          </span>
          <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', lineHeight: 1.1 }}>
            <span style={{ fontFamily: "'Roboto Mono', monospace", fontSize: '0.62rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: theme.textMuted }}>
              Theme
            </span>
            <span style={{ fontFamily: "'Roboto Mono', monospace", fontSize: '0.72rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              {themeId === 'forge' ? 'Classic' : 'Forge'}
            </span>
          </span>
        </span>
        <span style={{ fontFamily: "'Roboto Mono', monospace", fontSize: '0.62rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: theme.accent }}>
          Switch
        </span>
      </motion.button>

      {/* Hide on mobile — theme toggle is inside hamburger menu there */}
      <style>{`
        @media (max-width: 1023px) { .theme-toggle-desktop { display: none !important; } }
      `}</style>
    </>
  )
}
