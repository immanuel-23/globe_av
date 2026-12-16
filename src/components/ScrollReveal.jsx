import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger)

const EASE = 'power3.out'

function animateElements(els, { y, scale, duration }) {
  els.forEach((el) => {
    const delay = Number(el.dataset.revealDelay || 0)
    gsap.fromTo(
      el,
      { opacity: 0, y, scale, transformOrigin: '50% 85%' },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration,
        delay,
        ease: EASE,
        scrollTrigger: {
          trigger: el,
          start: 'top 94%',
          toggleActions: 'play none none reverse',
        },
      },
    )
  })
}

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

      mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
        animateElements(els, { y: Math.min(y, 32), scale: 0.99, duration: 0.65 })
      })

      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        animateElements(els, { y, scale, duration: 0.9 })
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