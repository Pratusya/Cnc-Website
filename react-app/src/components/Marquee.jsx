import { useTheme } from '../hooks/ThemeContext'

const items = [
  'CNC CUTTING', 'MIG/TIG WELDING', 'PRECISION MACHINING',
  'MS PIPE & PLATE', 'PROFILE CUTTING', 'INDUSTRIAL STRUCTURES',
  'SCRAP RECYCLING', 'CUSTOM FABRICATION',
]

export default function Marquee() {
  const { theme } = useTheme()
  return (
    <div style={{ overflow: 'hidden', padding: '1.1rem 0', background: theme.bgSecondary, borderTop: `1px solid ${theme.border}`, borderBottom: `1px solid ${theme.border}` }}>
      <div style={{ display: 'flex', width: 'max-content', animation: 'marquee-scroll 30s linear infinite' }}>
        {[...items, ...items].map((item, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '0 1.5rem', fontFamily: "'Bebas Neue', sans-serif", fontSize: '1.35rem', letterSpacing: '0.12em', color: theme.textSecondary, whiteSpace: 'nowrap' }}>
            <span>{item}</span>
            <div style={{ width: '7px', height: '7px', background: theme.accent, transform: 'rotate(45deg)', flexShrink: 0 }} />
          </div>
        ))}
      </div>
      <style>{`@keyframes marquee-scroll { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }`}</style>
    </div>
  )
}
