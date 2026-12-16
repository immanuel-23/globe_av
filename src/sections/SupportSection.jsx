import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import ScrollReveal from '../components/ScrollReveal'
import SectionHeading from '../components/SectionHeading'
import { support } from '../data/content'

gsap.registerPlugin(ScrollTrigger)

export default function SupportSection() {
  const root = useRef(null)
  const mumbai = support.cities.find((c) => c.isBase) ?? support.cities[0]
  const spokes = support.cities.filter((c) => !c.isBase)

  useGSAP(
    () => {
      const lines = gsap.utils.toArray('.support-line')
      const mm = gsap.matchMedia(root)

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set(lines, { strokeDashoffset: 0, opacity: 1 })
      })

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: 'top 65%',
            toggleActions: 'play none none reverse',
          },
        })
        lines.forEach((line, i) => {
          const len = line.getTotalLength?.() ?? 200
          gsap.set(line, { strokeDasharray: len, strokeDashoffset: len, opacity: 0.9 })
          tl.to(line, { strokeDashoffset: 0, duration: 0.55, ease: 'power2.inOut' }, i * 0.08)
        })
        const nodes = gsap.utils.toArray('.support-node', root.current)
        gsap.fromTo(
          nodes,
          { scale: 0, opacity: 0, transformOrigin: '50% 50%' },
          {
            scale: 1,
            opacity: 1,
            duration: 0.45,
            stagger: 0.06,
            ease: 'back.out(1.6)',
            scrollTrigger: {
              trigger: root.current,
              start: 'top 58%',
              toggleActions: 'play none none reverse',
            },
          },
        )
      })

      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section id="support" ref={root} data-nav-surface="dark" className="section-pad pro-surface-dark">
      <ScrollReveal className="pro-container">
        <div className="pro-split pro-split--50 items-start gap-10 lg:gap-14">
          <div>
            <SectionHeading title={support.heading} subtitle={support.description} eyebrow={support.badge} />
            <p data-reveal className="pro-title text-white text-xl sm:text-2xl !normal-case tracking-normal max-w-xl mb-6">
              {support.headline}
            </p>
            <ul className="flex flex-wrap gap-2 mb-0">
              {support.pillars.map((p, i) => (
                <li
                  key={p}
                  data-reveal
                  data-reveal-delay={String(0.05 * i)}
                  className="px-3 py-2 rounded-md text-xs sm:text-sm font-semibold bg-white/5 text-av-blue border border-white/10"
                >
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <div
            data-reveal
            data-reveal-delay="0.1"
            className="relative pro-card-dark pro-media-frame p-3 sm:p-4 md:p-6 aspect-[4/3] lg:aspect-square max-h-[min(72vh,520px)] w-full"
          >
          <svg viewBox="0 0 100 100" className="w-full h-full" role="img" aria-label="Pan-India support network from Mumbai">
            <defs>
              <radialGradient id="hub-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#18A8DE" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#18A8DE" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="100" height="100" fill="#0d131c" rx="2" />
            {spokes.map((city) => (
              <line
                key={city.id}
                className="support-line"
                x1={mumbai.x}
                y1={mumbai.y}
                x2={city.x}
                y2={city.y}
                stroke="#18A8DE"
                strokeWidth="0.4"
                strokeOpacity="0.7"
              />
            ))}
            <circle cx={mumbai.x} cy={mumbai.y} r="6" fill="url(#hub-glow)" />
            {support.cities.map((city) => (
              <g key={city.id} className="support-node">
                <circle
                  cx={city.x}
                  cy={city.y}
                  r={city.isBase ? 2.2 : 1.6}
                  fill={city.isBase ? '#2E9B45' : '#18A8DE'}
                  stroke="#fff"
                  strokeWidth="0.2"
                />
                <text
                  x={city.x}
                  y={city.y - 3}
                  textAnchor="middle"
                  fill="#c5d0dc"
                  fontSize="3.2"
                  fontFamily="DM Sans, sans-serif"
                >
                  {city.name}
                </text>
              </g>
            ))}
            <text x={mumbai.x} y={mumbai.y + 7} textAnchor="middle" fill="#2E9B45" fontSize="3" fontWeight="600">
              {support.baseCity} (Base)
            </text>
          </svg>
          </div>
        </div>
      </ScrollReveal>
    </section>
  )
}