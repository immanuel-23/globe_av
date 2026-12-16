import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import ScrollReveal from '../components/ScrollReveal'
import SectionHeading from '../components/SectionHeading'
import { solutions } from '../data/content'

gsap.registerPlugin(ScrollTrigger)

export default function SolutionsSection() {
  const root = useRef(null)

  useGSAP(
    () => {
      const cards = gsap.utils.toArray('.solution-card')
      const mm = gsap.matchMedia(root)
      mm.add('(prefers-reduced-motion: reduce)', () => gsap.set(cards, { opacity: 1, clearProps: 'all' }))
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        cards.forEach((card, i) => {
          gsap.fromTo(
            card,
            { opacity: 0, y: 40 },
            {
              opacity: 1,
              y: 0,
              duration: 0.7,
              delay: i * 0.02,
              ease: 'power3.out',
              scrollTrigger: { trigger: card, start: 'top 92%', toggleActions: 'play none none reverse' },
            },
          )
        })
      })
      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section id="solutions" ref={root} data-nav-surface="light" className="section-pad pro-surface-white">
      <ScrollReveal className="pro-container">
        <SectionHeading title={solutions.heading} subtitle={solutions.intro} align="center" eyebrow="Environments" light />
        <ul className="pro-solutions-grid">
          {solutions.items.map((item, i) => (
            <li key={item.id} className={`solution-card ${i === 0 ? 'pro-solution-feature' : ''}`}>
              <article className="group relative h-full min-h-[240px] overflow-hidden rounded-lg pro-card img-reveal">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className="solution-img content-img absolute inset-0 w-full h-full object-cover img-reveal-target"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-av-night/90 via-av-night/35 to-av-night/10" />
                <div className="relative z-[2] flex flex-col justify-end h-full min-h-[inherit] p-5 sm:p-6">
                  <h3 className="display-heading text-xl sm:text-2xl text-white max-w-[18ch]">{item.title}</h3>
                  <span className="mt-3 block h-px w-10 bg-av-blue origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-[var(--ease-smooth)]" />
                </div>
              </article>
            </li>
          ))}
        </ul>
      </ScrollReveal>
    </section>
  )
}