export default function BlogContent({ b }) {
  return <article className="wrap max-w-3xl py-16"><img src={b.image} alt={b.title} width="1000" height="600" className="mb-10 w-full " />
    {b.content.map((s, i) => <div key={i} className="mb-6">{s.t && <h2 className="mb-2 text-2xl">{s.t}</h2>}<p className="text-lg leading-relaxed">{s.x}</p></div>)}</article>
}
