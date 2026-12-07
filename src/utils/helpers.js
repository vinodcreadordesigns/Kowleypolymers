export const fmtDate = d => new Date(d).toLocaleDateString('en-IN',{ day:'numeric', month:'short', year:'numeric' })
export const isEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
export const isPhone = v => /^[+()\d\s-]{7,16}$/.test(v)
