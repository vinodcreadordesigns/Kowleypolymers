// Original decorative animation inspired by the Kowley funnel: segmented ring + falling blue/orange particles.
const dots = Array.from({ length: 28 }, (_, i) => ({ x: 20 + ((i * 37) % 60), c: i % 2 ? '#ED791E' : '#4f86c6', r: 1.2 + (i % 4) * 0.7, t: 5 + (i % 5), l: -(i * 0.7), d: 140 + (i % 6) * 25 }))
export default function LogoParticles({ className = '' }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" preserveAspectRatio="xMidYMid meet">
      <defs><linearGradient id="lg" x1="0" x2="1"><stop offset="0" stopColor="#073B78"/><stop offset=".55" stopColor="#56345F"/><stop offset="1" stopColor="#ED791E"/></linearGradient></defs>
      <g className="spin-slow" style={{ transformOrigin:'50px 22px' }}>
        <ellipse cx="50" cy="22" rx="38" ry="9" fill="none" stroke="url(#lg)" strokeWidth="5" strokeDasharray="14 4" />
        <ellipse cx="50" cy="22" rx="26" ry="6" fill="none" stroke="url(#lg)" strokeWidth="2.5" strokeDasharray="8 4" opacity=".7" />
      </g>
      {dots.map((d, i) => <circle key={i} className="fall" cx={d.x} cy="30" r={d.r} fill={d.c} style={{ '--t': d.t + 's', '--l': d.l + 's', '--d': d.d / 3 + 'px' }} />)}
    </svg>)
}
