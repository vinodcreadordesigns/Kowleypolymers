import { useRef } from 'react'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { TESTIMONIALS, GOOGLE_REVIEW_URL } from '../../data/testimonials'
import Eyebrow from '../common/Eyebrow'

const COLORS = ['#1a73e8', '#d93025', '#188038', '#e37400', '#9334e6', '#00838f']

const GoogleG = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" aria-label="Google">
    <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.2C12.4 13.6 17.7 9.5 24 9.5z" />
    <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.6 5.9c4.5-4.1 7-10.2 7-17.6z" />
    <path fill="#FBBC05" d="M10.5 28.6A14.5 14.5 0 0 1 9.5 24c0-1.6.3-3.1.8-4.6l-7.9-6.2A24 24 0 0 0 0 24c0 3.9.9 7.5 2.6 10.8l7.9-6.2z" />
    <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.9 2.3-8.3 2.3-6.3 0-11.6-4.1-13.5-9.9l-7.9 6.2C6.5 42.6 14.6 48 24 48z" />
  </svg>
)

const Stars = ({ n = 5, size = 16 }) => (
  <div className="flex gap-0.5 text-[#FBBC04]">
    {[0, 1, 2, 3, 4].map((s) => (
      <Star key={s} size={size} fill={s < n ? 'currentColor' : 'none'} strokeWidth={1.5} />
    ))}
  </div>
)

const Avatar = ({ t, k }) =>
  t.photo ? (
    <img src={t.photo} alt={t.name} width="44" height="44" loading="lazy" className="h-11 w-11 rounded-full object-cover" />
  ) : (
    <span
      className="grid h-11 w-11 place-items-center rounded-full text-lg font-medium text-white"
      style={{ background: COLORS[k % COLORS.length] }}
    >
      {t.name.charAt(0)}
    </span>
  )

export default function Testimonials() {
  const row = useRef(null)
  if (!TESTIMONIALS.length) return null

  const avg = (TESTIMONIALS.reduce((a, t) => a + (t.rating || 5), 0) / TESTIMONIALS.length).toFixed(1)
  const scroll = (d) => row.current?.scrollBy({ left: d * 340, behavior: 'smooth' })

  return (
    <section className="bg-mist py-16 md:py-20">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>Our testimonials</Eyebrow>
            <h2 className="h-lg">What our clients say</h2>
          </div>

          {/* Google rating badge */}
          <a
            href={GOOGLE_REVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 border border-black/10 bg-white px-5 py-3 shadow-sm transition hover:shadow-md"
          >
            <GoogleG size={32} />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-ink">{avg}</span>
                <Stars n={Math.round(avg)} size={18} />
              </div>
              <p className="text-sm text-ink/60">Based on {TESTIMONIALS.length} Google reviews</p>
            </div>
          </a>
        </div>

        {/* Review cards */}
        <div className="relative mt-10">
          <div
            ref={row}
            className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {TESTIMONIALS.map((t, k) => (
              <article
                key={k}
                className="flex w-[300px] shrink-0 snap-start flex-col border border-black/10 bg-white p-5 shadow-sm sm:w-[320px]"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar t={t} k={k} />
                    <div>
                      <p className="font-semibold leading-tight text-ink">{t.name}</p>
                      <p className="text-xs text-ink/55">{t.reviews ? `${t.reviews} reviews` : t.role}</p>
                    </div>
                  </div>
                  <GoogleG />
                </div>

                <div className="mt-4 flex items-center gap-2">
                  <Stars n={t.rating || 5} />
                  <span className="text-xs text-ink/55">{t.date}</span>
                </div>

                <p className="mt-3 line-clamp-5 text-[15px] leading-relaxed text-ink/80">{t.text}</p>

                <p className="mt-auto pt-4 text-xs font-medium text-navy">
                  {[t.role, t.company].filter(Boolean).join(', ')}
                </p>

                {t.placeholder && (
                  <span className="mt-2 inline-block self-start bg-ember/15 px-2 py-0.5 text-[11px] font-bold text-ember">
                    Placeholder – replace with a real review
                  </span>
                )}
              </article>
            ))}
          </div>

          {/* Arrows */}
          <button
            onClick={() => scroll(-1)}
            aria-label="Previous reviews"
            className="absolute -left-3 top-1/2 hidden h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-black/10 bg-white shadow-md transition hover:bg-mist md:grid"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={() => scroll(1)}
            aria-label="Next reviews"
            className="absolute -right-3 top-1/2 hidden h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-black/10 bg-white shadow-md transition hover:bg-mist md:grid"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        <div className="mt-6 text-center">
          <a
            href={GOOGLE_REVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline uppercase"
          >
            Write a review on Google
          </a>
        </div>
      </div>
    </section>
  )
}