"use client";
import { useState, useEffect, useRef } from "react";

// All palettes derived from logo colors:
// Gold ring: #c9a030 | Sky blue: #78b8e8 | Rain blue: #5090c0
// Dark bg: #050810  | Light burst: #fff8d8 | Outline: #151a22

type Theme = {
  id: string;
  name: string;
  desc: string;
  swatchA: string;
  swatchB?: string;
  vars: Record<string, string>;
};

// Light theme surface vars
const LIGHT = {
  "--page-bg": "#ffffff",
  "--surface": "#ffffff",
  "--surface-mid": "#f8f8f8",
  "--surface-border": "rgba(0,0,0,0.08)",
};

const THEMES: Theme[] = [
  {
    id: "midnight",
    name: "Midnight Revelation",
    desc: "Deep black + gold — chosen theme",
    swatchA: "#0e1420",
    swatchB: "#c9a030",
    vars: {
      "--blush": "#1a2840", "--blush-mid": "#243550", "--pink": "#2e4468",
      "--pink-dark": "#c9a030", "--rose": "#e8bc48",
      "--brown": "#f0f4f8", "--brown-mid": "#a8c0d8", "--brown-light": "#6888a8", "--border": "#2e4460",
      "--page-bg": "#0a1020", "--surface": "#131c2e", "--surface-mid": "#1a2840",
      "--surface-border": "rgba(201,160,48,0.20)",
      "--nav-bg": "rgba(10,16,32,0.98)", "--nav-border": "rgba(201,160,48,.28)",
      "--hero-from": "#0a1020", "--hero-mid": "#0e1830", "--hero-to": "#141e38",
      "--hero-glow-a": "rgba(201,160,48,0.20)", "--hero-glow-b": "rgba(120,184,232,0.14)",
      "--brave-from": "#c9a030", "--brave-to": "#a87e18",
      "--nav-text": "rgba(240,244,248,0.95)", "--nav-text-mid": "#e8bc48",
    },
  },
  {
    id: "cloud-gold",
    name: "Cloud & Gold",
    desc: "Logo palette — sky blue + gold",
    swatchA: "#c9a030",
    swatchB: "#78b8e8",
    vars: {
      ...LIGHT,
      "--blush": "#eef6fd", "--blush-mid": "#d4eaf8", "--pink": "#a0cce8",
      "--pink-dark": "#c9a030", "--rose": "#a87e18",
      "--brown": "#0e1420", "--brown-mid": "#2e4460", "--brown-light": "#6888a8", "--border": "#b8d8f0",
      "--nav-bg": "rgba(238,246,253,0.97)", "--nav-border": "rgba(120,184,232,.25)",
      "--hero-from": "#eef6fd", "--hero-mid": "#d4eaf8", "--hero-to": "#b8d8f0",
      "--hero-glow-a": "rgba(120,184,232,0.14)", "--hero-glow-b": "rgba(201,160,48,0.10)",
      "--brave-from": "#c9a030", "--brave-to": "#a87e18",
      "--nav-text": "", "--nav-text-mid": "",
    },
  },
  {
    id: "soft-rain",
    name: "Soft Rain",
    desc: "Gentle rain — light blue mist",
    swatchA: "#5090c0",
    vars: {
      ...LIGHT,
      "--blush": "#e8f3fb", "--blush-mid": "#c8e4f4", "--pink": "#90c4e4",
      "--pink-dark": "#5090c0", "--rose": "#3870a0",
      "--brown": "#081828", "--brown-mid": "#2a4a68", "--brown-light": "#5878a0", "--border": "#a0cce8",
      "--nav-bg": "rgba(232,243,251,0.97)", "--nav-border": "rgba(80,144,192,.25)",
      "--hero-from": "#e8f3fb", "--hero-mid": "#c8e4f4", "--hero-to": "#a8d4ec",
      "--hero-glow-a": "rgba(80,144,192,0.14)", "--hero-glow-b": "rgba(56,112,160,0.08)",
      "--brave-from": "#5090c0", "--brave-to": "#3870a0",
      "--nav-text": "", "--nav-text-mid": "",
    },
  },
  {
    id: "sunbreak",
    name: "Sunbreak",
    desc: "Light bursting through — warm gold",
    swatchA: "#d4a830",
    vars: {
      ...LIGHT,
      "--blush": "#fdf6e0", "--blush-mid": "#faecc4", "--pink": "#f0d078",
      "--pink-dark": "#d4a830", "--rose": "#b08018",
      "--brown": "#1a1204", "--brown-mid": "#4a3810", "--brown-light": "#907840", "--border": "#f0d078",
      "--nav-bg": "rgba(253,246,224,0.97)", "--nav-border": "rgba(212,168,48,.28)",
      "--hero-from": "#fdf6e0", "--hero-mid": "#faecc4", "--hero-to": "#f4dea0",
      "--hero-glow-a": "rgba(212,168,48,0.16)", "--hero-glow-b": "rgba(176,128,24,0.10)",
      "--brave-from": "#d4a830", "--brave-to": "#b08018",
      "--nav-text": "", "--nav-text-mid": "",
    },
  },
  {
    id: "storm-cloud",
    name: "Storm Cloud",
    desc: "Dramatic deep blue — power & grace",
    swatchA: "#2a5080",
    vars: {
      ...LIGHT,
      "--blush": "#dce8f4", "--blush-mid": "#bcd0e8", "--pink": "#80a8d0",
      "--pink-dark": "#2a5080", "--rose": "#1a3860",
      "--brown": "#060e1a", "--brown-mid": "#1e3050", "--brown-light": "#486080", "--border": "#90b8d8",
      "--nav-bg": "rgba(220,232,244,0.97)", "--nav-border": "rgba(42,80,128,.25)",
      "--hero-from": "#dce8f4", "--hero-mid": "#bcd0e8", "--hero-to": "#9cb8d8",
      "--hero-glow-a": "rgba(42,80,128,0.16)", "--hero-glow-b": "rgba(26,56,96,0.10)",
      "--brave-from": "#2a5080", "--brave-to": "#1a3860",
      "--nav-text": "", "--nav-text-mid": "",
    },
  },
  {
    id: "divine-light",
    name: "Divine Light",
    desc: "Radiant cream — pure revelation",
    swatchA: "#c9a030",
    vars: {
      ...LIGHT,
      "--blush": "#fffdf4", "--blush-mid": "#fff8e0", "--pink": "#f8e8a8",
      "--pink-dark": "#c9a030", "--rose": "#a87e18",
      "--brown": "#140e00", "--brown-mid": "#4a3810", "--brown-light": "#907840", "--border": "#f0d070",
      "--nav-bg": "rgba(255,253,244,0.97)", "--nav-border": "rgba(201,160,48,.22)",
      "--hero-from": "#fffdf4", "--hero-mid": "#fff8e0", "--hero-to": "#fff0c0",
      "--hero-glow-a": "rgba(201,160,48,0.12)", "--hero-glow-b": "rgba(168,126,24,0.08)",
      "--brave-from": "#c9a030", "--brave-to": "#a87e18",
      "--nav-text": "", "--nav-text-mid": "",
    },
  },
  {
    id: "clear-horizon",
    name: "Clear Horizon",
    desc: "Bright open sky — hopeful & free",
    swatchA: "#3898d4",
    vars: {
      ...LIGHT,
      "--blush": "#e4f4ff", "--blush-mid": "#c0e4f8", "--pink": "#7ec4ee",
      "--pink-dark": "#3898d4", "--rose": "#1878b4",
      "--brown": "#041428", "--brown-mid": "#1a3c5c", "--brown-light": "#4878a0", "--border": "#90c8ec",
      "--nav-bg": "rgba(228,244,255,0.97)", "--nav-border": "rgba(56,152,212,.25)",
      "--hero-from": "#e4f4ff", "--hero-mid": "#c0e4f8", "--hero-to": "#9cd0f0",
      "--hero-glow-a": "rgba(56,152,212,0.14)", "--hero-glow-b": "rgba(24,120,180,0.08)",
      "--brave-from": "#3898d4", "--brave-to": "#1878b4",
      "--nav-text": "", "--nav-text-mid": "",
    },
  },
  {
    id: "deep-waters",
    name: "Deep Waters",
    desc: "Ocean depth — rich, spiritual blue",
    swatchA: "#1a4870",
    swatchB: "#c9a030",
    vars: {
      ...LIGHT,
      "--blush": "#d0e2f0", "--blush-mid": "#a8c8e4", "--pink": "#70a0c8",
      "--pink-dark": "#1a4870", "--rose": "#0c3058",
      "--brown": "#04101e", "--brown-mid": "#14304e", "--brown-light": "#3a6080", "--border": "#80b0d0",
      "--nav-bg": "rgba(208,226,240,0.97)", "--nav-border": "rgba(26,72,112,.25)",
      "--hero-from": "#d0e2f0", "--hero-mid": "#a8c8e4", "--hero-to": "#80b0d4",
      "--hero-glow-a": "rgba(26,72,112,0.18)", "--hero-glow-b": "rgba(201,160,48,0.10)",
      "--brave-from": "#1a4870", "--brave-to": "#0c3058",
      "--nav-text": "", "--nav-text-mid": "",
    },
  },
  {
    id: "rain-and-gold",
    name: "Rain & Gold",
    desc: "Blue rain + gold light — the full logo",
    swatchA: "#78b8e8",
    swatchB: "#c9a030",
    vars: {
      ...LIGHT,
      "--blush": "#f0f8ff", "--blush-mid": "#d8eefa", "--pink": "#a8d4f0",
      "--pink-dark": "#5090c0", "--rose": "#3870a0",
      "--brown": "#080e18", "--brown-mid": "#2a3c58", "--brown-light": "#5878a0", "--border": "#a8d0ec",
      "--nav-bg": "rgba(240,248,255,0.97)", "--nav-border": "rgba(80,144,192,.22)",
      "--hero-from": "#f0f8ff", "--hero-mid": "#d8eefa", "--hero-to": "#b8d8f4",
      "--hero-glow-a": "rgba(120,184,232,0.18)", "--hero-glow-b": "rgba(201,160,48,0.14)",
      "--brave-from": "#c9a030", "--brave-to": "#a87e18",
      "--nav-text": "", "--nav-text-mid": "",
    },
  },
];

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  Object.entries(theme.vars).forEach(([k, v]) => {
    if (v === "") root.style.removeProperty(k);
    else root.style.setProperty(k, v);
  });
  try { localStorage.setItem("rnr-theme", theme.id); } catch {}
}

export default function ThemeSwitcher() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("midnight");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Apply default theme on mount
    const defaultTheme = THEMES.find(t => t.id === "midnight")!;
    try {
      const saved = localStorage.getItem("rnr-theme");
      const t = saved ? THEMES.find(th => th.id === saved) : null;
      const toApply = t || defaultTheme;
      applyTheme(toApply);
      setActive(toApply.id);
    } catch {
      applyTheme(defaultTheme);
    }
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const select = (t: Theme) => {
    applyTheme(t);
    setActive(t.id);
    setTimeout(() => setOpen(false), 280);
  };

  const activeTheme = THEMES.find(t => t.id === active) || THEMES[0];

  return (
    <div ref={ref} style={{ position: "fixed", bottom: 24, right: 24, zIndex: 9999, fontFamily: "'Lato', sans-serif" }}>
      {open && (
        <div style={{
          position: "absolute", bottom: "calc(100% + 12px)", right: 0,
          width: 308, background: "#fff", borderRadius: 20,
          boxShadow: "0 24px 64px rgba(0,0,0,0.14), 0 4px 16px rgba(0,0,0,0.07)",
          overflow: "hidden", animation: "themeSlideUp 0.22s ease",
          border: "1px solid rgba(0,0,0,0.07)",
        }}>
          <div style={{ padding: "14px 18px 10px", borderBottom: "1px solid rgba(0,0,0,0.06)", background: "#fafafa" }}>
            <p style={{ fontSize: 10, fontWeight: 800, letterSpacing: ".15em", textTransform: "uppercase", color: "#bbb", margin: 0 }}>Color Palette</p>
            <p style={{ fontSize: 14, fontWeight: 700, color: "#1a1a1a", margin: "2px 0 0" }}>Choose a theme</p>
          </div>
          <div style={{ padding: "10px 12px 12px", display: "flex", flexDirection: "column", gap: 3, maxHeight: 460, overflowY: "auto" }}>
            {THEMES.map((t) => (
              <button
                key={t.id}
                onClick={() => select(t)}
                style={{
                  display: "flex", alignItems: "center", gap: 12,
                  background: active === t.id ? "rgba(0,0,0,0.04)" : "transparent",
                  border: active === t.id ? "1.5px solid rgba(0,0,0,0.10)" : "1.5px solid transparent",
                  borderRadius: 12, padding: "8px 10px",
                  cursor: "pointer", textAlign: "left", width: "100%", transition: "all 0.15s",
                }}
              >
                <div style={{ position: "relative", flexShrink: 0 }}>
                  <div style={{
                    width: 34, height: 34, borderRadius: "50%",
                    background: t.swatchB
                      ? `conic-gradient(${t.swatchA} 0deg 180deg, ${t.swatchB} 180deg 360deg)`
                      : t.swatchA,
                    boxShadow: "0 2px 10px rgba(0,0,0,0.22)",
                  }} />
                  {active === t.id && (
                    <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                        <path d="M5 13l4 4L19 7" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  )}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: 13, fontWeight: 700, color: "#1a1a1a", margin: 0, lineHeight: 1.3 }}>{t.name}</p>
                  <p style={{ fontSize: 11, color: "#aaa", margin: 0, lineHeight: 1.3 }}>{t.desc}</p>
                  {t.swatchB && (
                    <div style={{ display: "flex", gap: 4, marginTop: 4 }}>
                      <span style={{ width: 10, height: 10, borderRadius: "50%", background: t.swatchA, display: "inline-block", boxShadow: "0 1px 3px rgba(0,0,0,0.2)" }} />
                      <span style={{ width: 10, height: 10, borderRadius: "50%", background: t.swatchB, display: "inline-block", boxShadow: "0 1px 3px rgba(0,0,0,0.2)" }} />
                    </div>
                  )}
                </div>
              </button>
            ))}
          </div>
          <div style={{ padding: "8px 16px", borderTop: "1px solid rgba(0,0,0,0.06)", background: "#fafafa" }}>
            <p style={{ fontSize: 9, color: "#ccc", margin: 0, textAlign: "center", letterSpacing: ".08em", textTransform: "uppercase" }}>
              Preview Mode · Rain &amp; Revelation Publishing
            </p>
          </div>
        </div>
      )}

      <button
        onClick={() => setOpen(!open)}
        title="Change color theme"
        style={{
          width: 52, height: 52, borderRadius: "50%",
          background: activeTheme.swatchB
            ? `conic-gradient(${activeTheme.swatchA} 0deg 180deg, ${activeTheme.swatchB} 180deg 360deg)`
            : activeTheme.swatchA,
          border: "3px solid white",
          boxShadow: "0 4px 20px rgba(0,0,0,0.18), 0 1px 6px rgba(0,0,0,0.10)",
          cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
          transition: "transform 0.25s, box-shadow 0.2s",
          transform: open ? "scale(1.1) rotate(45deg)" : "scale(1)",
        }}
        aria-label="Change color palette"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="1.5" />
          <circle cx="9"  cy="8"  r="1.5" fill="white" />
          <circle cx="15" cy="8"  r="1.5" fill="rgba(255,255,255,0.7)" />
          <circle cx="7"  cy="13" r="1.5" fill="rgba(255,255,255,0.9)" />
          <circle cx="17" cy="13" r="1.5" fill="rgba(255,255,255,0.5)" />
          <circle cx="12" cy="17" r="1.5" fill="rgba(255,255,255,0.8)" />
        </svg>
      </button>

      <style>{`
        @keyframes themeSlideUp {
          from { opacity: 0; transform: translateY(8px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </div>
  );
}
