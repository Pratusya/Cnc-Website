import { createContext, useContext, useState, useEffect } from "react";

const ThemeContext = createContext();

/* ============ THEME DEFINITIONS ============ */
export const themes = {
  forge: {
    id: "forge",
    label: "Old Theme",
    name: "Industrial Forge",
    // Backgrounds
    bgPrimary: "#0d0d0d",
    bgSecondary: "#1a1a1a",
    bgCard: "#2c2c2c",
    bgCardGradient: "linear-gradient(145deg, #2c2c2c, #1a1a1a)",
    bgHover: "rgba(255,107,26,0.1)",
    // Borders
    border: "#3a3a3a",
    borderHover: "#FF6B1A",
    // Text
    textPrimary: "#F5F5F5",
    textSecondary: "#9a9a9a",
    textMuted: "#666666",
    // Accents
    accent: "#FF6B1A",
    accentAlt: "#00AAFF",
    accentGlow: "rgba(255,107,26,0.3)",
    accentAltGlow: "rgba(0,170,255,0.3)",
    // Gradients
    accentGradient: "linear-gradient(90deg, #FF6B1A, #FF9A5C)",
    lineGradient: "linear-gradient(90deg, #FF6B1A, #00AAFF)",
    // Nav
    navBg: "rgba(26,26,26,0.97)",
    navBorder: "rgba(255,107,26,0.5)",
    // Special
    cardClip: true,
    showNoise: false,
  },
  classic: {
    id: "classic",
    label: "New Theme",
    name: "Classic Steel",
    // Backgrounds
    bgPrimary: "#111827",
    bgSecondary: "#1F2937",
    bgCard: "#374151",
    bgCardGradient: "linear-gradient(145deg, #374151, #1F2937)",
    bgHover: "rgba(59,130,246,0.1)",
    // Borders
    border: "#4B5563",
    borderHover: "#3B82F6",
    // Text
    textPrimary: "#F9FAFB",
    textSecondary: "#9CA3AF",
    textMuted: "#6B7280",
    // Accents
    accent: "#3B82F6",
    accentAlt: "#F59E0B",
    accentGlow: "rgba(59,130,246,0.3)",
    accentAltGlow: "rgba(245,158,11,0.3)",
    // Gradients
    accentGradient: "linear-gradient(90deg, #3B82F6, #60A5FA)",
    lineGradient: "linear-gradient(90deg, #3B82F6, #F59E0B)",
    // Nav
    navBg: "rgba(31,41,55,0.97)",
    navBorder: "rgba(59,130,246,0.5)",
    // Special
    cardClip: false,
    showNoise: false,
  },
};

export function ThemeProvider({ children }) {
  const [themeId, setThemeId] = useState(() => {
    try {
      return localStorage.getItem("gp-theme") || "forge";
    } catch {
      return "forge";
    }
  });

  const theme = themes[themeId] || themes.forge;

  useEffect(() => {
    try {
      localStorage.setItem("gp-theme", themeId);
    } catch {}
    // Apply to root for CSS custom properties
    const root = document.documentElement;
    root.style.setProperty("--page-bg", theme.bgPrimary);
    root.style.setProperty("--page-bg-secondary", theme.bgSecondary);
    root.style.setProperty("--bg-primary", theme.bgPrimary);
    root.style.setProperty("--bg-secondary", theme.bgSecondary);
    root.style.setProperty("--accent", theme.accent);
    root.style.setProperty("--accent-alt", theme.accentAlt);
    root.style.setProperty("--text-primary", theme.textPrimary);
    root.style.setProperty("--text-secondary", theme.textSecondary);
    root.style.setProperty("--border-color", theme.border);
    document.body.style.backgroundColor = theme.bgPrimary;
    document.body.style.color = theme.textPrimary;
  }, [themeId, theme]);

  const setTheme = (nextThemeId) => {
    if (themes[nextThemeId]) setThemeId(nextThemeId);
  };

  const toggleTheme = () => {
    setThemeId((prev) => (prev === "forge" ? "classic" : "forge"));
  };

  return (
    <ThemeContext.Provider value={{ theme, themeId, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
