export default function ArcReactor() {
  return (
    <svg viewBox="-120 -120 240 240" role="img" aria-label="Animated arc reactor" className="mx-auto w-full max-w-sm">
      <defs><radialGradient id="core"><stop offset="0" stopColor="#fff" /><stop offset=".35" stopColor="var(--node)" /><stop offset="1" stopColor="transparent" /></radialGradient></defs>
      <circle r="52" fill="url(#core)" className="animate-pulse" />
      <polygon points="0,-26 22,13 -22,13" fill="none" stroke="#fff" strokeWidth="1.5" opacity=".9" />
      <circle r="60" fill="none" stroke="var(--node)" strokeWidth="2" strokeDasharray="4 6" className="animate-[spin_20s_linear_infinite]" />
      <circle r="78" fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeDasharray="40 14" className="animate-[spin_14s_linear_infinite_reverse]" />
      <g stroke="var(--node)" strokeWidth="1" className="animate-[spin_60s_linear_infinite]">{Array.from({ length: 60 }, (_, i) => <line key={i} y1="-100" y2={i % 5 ? -95 : -90} transform={`rotate(${i * 6})`} />)}</g>
      <circle r="112" fill="none" stroke="var(--line)" />
    </svg>
  )
}
