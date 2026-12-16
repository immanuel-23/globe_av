import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger)

export default function PageMotion() {
  useEffect(() => {
    let timeout
    const refresh = () => {
      clearTimeout(timeout)
      timeout = setTimeout(() => ScrollTrigger.refresh(), 150)
    }
    window.addEventListener('resize', refresh)
    window.addEventListener('orientationchange', refresh)
    refresh()
    return () => {
      clearTimeout(timeout)
      window.removeEventListener('resize', refresh)
      window.removeEventListener('orientationchange', refresh)
    }
  }, [])

  useGSAP(() => {
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: reduce)', () => {})

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray('.parallax-band').forEach((band) => {
        const target = band.querySelector('.parallax-band-inner')
        if (!target) return
        gsap.fromTo(
          target,
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: 'none',
            scrollTrigger: {
              trigger: band,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          },
        )
      })

      gsap.utils.toArray('[data-count-up]').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 90%', toggleActions: 'play none none reverse' },
          },
        )
      })
    })

    return () => mm.revert()
  })

  return null
}