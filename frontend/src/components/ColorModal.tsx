import { useEffect, useState } from 'react';

type ThemeVars = {
  name: string;
  vars: Record<string, string>;
  swatch: string;
};

const THEMES: ThemeVars[] = [
  {
    name: 'Ocean',
    swatch: '#5b8cff',
    vars: {
      '--bg': '#0b1020',
      '--card': '#111831',
      '--text': '#e9eefc',
      '--muted': '#9db0e6',
      '--primary': '#5b8cff',
      '--primary-contrast': '#0a1636',
      '--border': '#243055'
    }
  },
  {
    name: 'Emerald',
    swatch: '#21c08b',
    vars: {
      '--bg': '#081712',
      '--card': '#0f231c',
      '--text': '#e9fff6',
      '--muted': '#9be0c7',
      '--primary': '#21c08b',
      '--primary-contrast': '#052219',
      '--border': '#1b3a2f'
    }
  },
  {
    name: 'Sunset',
    swatch: '#ff7a59',
    vars: {
      '--bg': '#1b0e0c',
      '--card': '#2a1512',
      '--text': '#ffece7',
      '--muted': '#ffb5a5',
      '--primary': '#ff7a59',
      '--primary-contrast': '#2a1512',
      '--border': '#4a2b26'
    }
  },
  {
    name: 'Violet',
    swatch: '#a084ff',
    vars: {
      '--bg': '#0d0a1a',
      '--card': '#16112b',
      '--text': '#efeaff',
      '--muted': '#c7b8ff',
      '--primary': '#a084ff',
      '--primary-contrast': '#130f26',
      '--border': '#2a2352'
    }
  },
  {
    name: 'Mono',
    swatch: '#ffffff',
    vars: {
      '--bg': '#0c0c0c',
      '--card': '#171717',
      '--text': '#f2f2f2',
      '--muted': '#bdbdbd',
      '--primary': '#ffffff',
      '--primary-contrast': '#141414',
      '--border': '#2b2b2b'
    }
  },
  {
    name: 'White',
    swatch: '#ffffff',
    vars: {
      '--bg': '#ffffff',
      '--card': '#f7f7f9',
      '--text': '#111111',
      '--muted': '#555555',
      '--primary': '#0d6efd',
      '--primary-contrast': '#e9eefc',
      '--border': '#dadde5'
    }
  }
];

export type ColorModalProps = {
  open: boolean;
  onClose: () => void;
  onApply: (theme: ThemeVars) => void;
};

export default function ColorModal({ open, onClose, onApply }: ColorModalProps) {
  const [invert, setInvert] = useState(false);
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    if (open) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  function applyCustomBackground(hex: string) {
    const clean = hex.trim();
    const rgb = hexToRgb(clean);
    if (!rgb) return;
    const lum = 0.2126 * rgb.r/255 + 0.7152 * rgb.g/255 + 0.0722 * rgb.b/255;
    const isLight = lum > 0.6;
    let vars: Record<string, string> = {
      '--bg': clean,
      '--card': isLight ? '#f7f7f9' : '#0e152b',
      '--text': isLight ? '#111111' : '#e9eefc',
      '--muted': isLight ? '#555555' : '#9db0e6',
      '--primary': isLight ? '#0d6efd' : '#5b8cff',
      '--primary-contrast': isLight ? '#e9eefc' : '#0a1636',
      '--border': isLight ? '#dadde5' : '#243055'
    };
    if (invert) {
      vars = applyInvertIfNeeded({ name: 'tmp', vars, swatch: clean }, true).vars;
    }
    onApply({ name: 'Custom', vars, swatch: clean });
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title">Choose Theme</div>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <div className="theme-grid">
          {THEMES.map((t) => (
            <button
              key={t.name}
              className="theme-option"
              onClick={() => onApply(applyInvertIfNeeded(t, invert))}
              title={t.name}
            >
              <span className="swatch" style={{ background: t.swatch }} />
              <span className="name">{t.name}</span>
            </button>
          ))}
        </div>
        <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ color: 'var(--muted)', fontSize: 14 }}>Custom background:</span>
          <input type="color" onChange={(e) => applyCustomBackground(e.target.value)} aria-label="Pick background color" />
        </div>
        <div style={{ marginTop: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
          <input id="invert-theme" type="checkbox" checked={invert} onChange={(e) => setInvert(e.target.checked)} />
          <label htmlFor="invert-theme" style={{ color: 'var(--text)' }}>Opposite colors</label>
        </div>
      </div>
    </div>
  );
}

function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!m) return null;
  return { r: parseInt(m[1], 16), g: parseInt(m[2], 16), b: parseInt(m[3], 16) };
}

function invertHex(hex: string): string {
  const rgb = hexToRgb(hex);
  if (!rgb) return hex;
  const r = (255 - rgb.r).toString(16).padStart(2, '0');
  const g = (255 - rgb.g).toString(16).padStart(2, '0');
  const b = (255 - rgb.b).toString(16).padStart(2, '0');
  return `#${r}${g}${b}`;
}

function applyInvertIfNeeded(theme: ThemeVars, invert: boolean): ThemeVars {
  if (!invert) return theme;
  const vars: Record<string, string> = {};
  for (const [k, v] of Object.entries(theme.vars)) {
    if (!v.startsWith('#')) { vars[k] = v; continue; }
    vars[k] = invertHex(v);
  }
  return { ...theme, vars, swatch: invertHex(theme.swatch) };
}


