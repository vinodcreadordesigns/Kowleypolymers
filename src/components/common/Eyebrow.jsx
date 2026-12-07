export default function Eyebrow({ children, light }) { return <p className={`mb-3 text-sm font-bold uppercase tracking-wide ${light ? 'text-ember' : 'text-ember'}`}>{children}</p> }
