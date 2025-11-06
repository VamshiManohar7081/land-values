const PALETTE = [
  { name: 'Blue', hex: '#0d6efd' },
  { name: 'Emerald', hex: '#16a34a' },
  { name: 'Orange', hex: '#ea580c' },
  { name: 'Violet', hex: '#7c3aed' },
  { name: 'Pink', hex: '#db2777' },
  { name: 'Black', hex: '#111111' }
];

export default function AccentPicker() {
  function apply(hex: string) {
    document.documentElement.style.setProperty('--accent', hex);
  }
  return (
    <div className="accent-picker" aria-label="Accent color">
      {PALETTE.map(p => (
        <button key={p.hex} className="accent-dot" title={p.name} style={{ background: p.hex }} onClick={() => apply(p.hex)} />
      ))}
      <input
        className="accent-input"
        type="color"
        aria-label="Pick custom accent color"
        onChange={(e) => apply(e.target.value)}
        value="#0d6efd"
      />
    </div>
  );
}


