import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger)

const EASE_IN = 'power3.out'

export default function ScrollReveal({ children, className = '', y = 56, scale = 0.98 }) {
  const root = useRef(null)

  useGSAP(
    () => {
      const els = gsap.utils.toArray('[data-reveal]', root.current)
      if (!els.length) return

      const mm = gsap.matchMedia(root)

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set(els, { opacity: 1, y: 0, scale: 1, clearProps: 'transform,opacity' })
      })

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        els.forEach((el) => {
          const delay = Number(el.dataset.revealDelay || 0)
          gsap.fromTo(
            el,
            { opacity: 0, y, scale, transformOrigin: '50% 80%' },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.9,
              delay,
              ease: EASE_IN,
              scrollTrigger: {
                trigger: el,
                start: 'top 92%',
                toggleActions: 'play none none reverse',
              },
            },
          )
        })
      })

      return () => mm.revert()
    },
    { scope: root, dependencies: [y, scale] },
  )

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  )
}