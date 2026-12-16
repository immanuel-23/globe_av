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

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set(cards, { opacity: 1, clearProps: 'filter,transform' })
      })

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        cards.forEach((card, i) => {
          const img = card.querySelector('.solution-img')
          if (img) gsap.set(img, { filter: 'brightness(0.85)', scale: 1.03 })
          gsap.fromTo(
            card,
            { opacity: 0, y: 64, scale: 0.97 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.85,
              delay: i * 0.05,
              ease: 'power3.out',
              scrollTrigger: { trigger: card, start: 'top 92%', toggleActions: 'play none none reverse' },
            },
          )
        })
      })

      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        cards.forEach((card) => {
          const img = card.querySelector('.solution-img')
          if (!img) return
          card.addEventListener('mouseenter', () => {
            gsap.to(img, { filter: 'brightness(1)', scale: 1, duration: 0.5, ease: 'power2.out' })
            gsap.to(card, { y: -6, duration: 0.4, ease: 'power2.out' })
          })
          card.addEventListener('mouseleave', () => {
            gsap.to(img, { filter: 'brightness(0.88)', scale: 1.03, duration: 0.35 })
            gsap.to(card, { y: 0, duration: 0.4 })
          })
        })
      })

      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section id="solutions" ref={root} data-nav-surface="light" className="section-pad band-light">
      <ScrollReveal className="container-av">
        <SectionHeading title={solutions.heading} subtitle={solutions.intro} align="center" eyebrow="Environments" light />
        <ul className="grid md:grid-cols-2 xl:grid-cols-12 gap-4 md:gap-5">
          {solutions.items.map((item, i) => {
            const span =
              i === 0 ? 'xl:col-span-7 xl:row-span-2' : i === 1 ? 'xl:col-span-5' : i < 4 ? 'xl:col-span-4' : 'xl:col-span-4'
            return (
              <li key={item.id} className={`solution-card relative ${span}`}>
                <article className="h-full min-h-[200px] md:min-h-[240px] rounded-2xl overflow-hidden border border-av-surface-muted bg-white shadow-[0_16px_40px_-24px_rgba(11,15,20,0.35)] group cursor-pointer focus-within:ring-2 focus-within:ring-av-blue">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className="solution-img absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-av-night/85 via-av-night/25 to-transparent" />
                  <div className="relative p-5 md:p-6 flex flex-col justify-end min-h-[inherit]">
                    <h3 className="display-heading text-2xl md:text-3xl text-white">{item.title}</h3>
                    <span className="mt-2 h-0.5 w-12 bg-av-blue scale-x-0 group-hover:scale-x-100 group-focus-within:scale-x-100 transition-transform origin-left duration-300" />
                  </div>
                </article>
              </li>
            )
          })}
        </ul>
      </ScrollReveal>
    </section>
  )
}