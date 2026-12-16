import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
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
        lines.forEach((line) => {
          const len = line.getTotalLength?.() ?? 200
          gsap.set(line, { strokeDasharray: len, strokeDashoffset: len, opacity: 0.9 })
          gsap.to(line, {
            strokeDashoffset: 0,
            duration: 1.2,
            ease: 'power2.inOut',
            scrollTrigger: {
              trigger: root.current,
              start: 'top 60%',
              toggleActions: 'play none none reverse',
            },
          })
        })
      })

      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section id="support" ref={root} data-nav-surface="dark" className="section-pad band-dark-soft relative">
      <div className="container-av">
        <SectionHeading title={support.heading} subtitle={support.description} eyebrow={support.badge} />
        <p className="display-heading text-2xl md:text-3xl text-av-white max-w-3xl mb-6">{support.headline}</p>
        <ul className="flex flex-wrap gap-3 mb-10">
          {support.pillars.map((p) => (
            <li key={p} className="px-4 py-2 rounded-full text-sm font-semibold bg-av-blue/15 text-av-blue border border-av-blue/30">
              {p}
            </li>
          ))}
        </ul>

        <div className="relative rounded-sm border border-white/10 bg-av-night-card p-4 md:p-8 aspect-[16/10] max-h-[480px]">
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
              <g key={city.id}>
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
    </section>
  )
}