import { Link } from 'react-router-dom'
const cls = { primary:'btn btn-primary', ghost:'btn btn-ghost', outline:'btn btn-outline' }
export default function Button({ to, href, variant = 'primary', children, ...p }) {
  if (to) return <Link to={to} className={cls[variant]} {...p}>{children}</Link>
  if (href) return <a href={href} className={cls[variant]} {...p}>{children}</a>
  return <button className={cls[variant]} {...p}>{children}</button>
}
