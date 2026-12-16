import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { MapPin } from 'lucide-react'
import Button from '../components/Button'
import { contact, site } from '../data/content'
import heroVisual from '../assets/hero.png'

gsap.registerPlugin(ScrollTrigger)

export default function HeroSection() {
  const root = useRef(null)
  const primaryPhone = contact.phones.find((p) => p.primary) ?? contact.phones[0]

  useGSAP(
    () => {
      const mm = gsap.matchMedia(root)

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set(['.hero-content', '.hero-float', '.hero-glow'], { opacity: 1, clearProps: 'all' })
      })

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
        tl.fromTo('.hero-glow', { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 1 })
          .fromTo(
            '.hero-float',
            { opacity: 0, y: 80, scale: 0.92 },
            { opacity: 1, y: 0, scale: 1, duration: 1.1 },
            '-=0.7',
          )
          .fromTo('.hero-content > *', { opacity: 0, y: 40 }, { opacity: 1, y: 0, stagger: 0.1, duration: 0.75 }, '-=0.85')

        gsap.to('.hero-float img', {
          y: -14,
          duration: 2.8,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
        })

        gsap.to('.hero-float', {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        })
      })

      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section
      id="hero"
      ref={root}
      data-nav-surface="light"
      className="band-hero mesh-light min-h-[100svh] flex items-center overflow-hidden pt-16 pb-28 lg:pb-24"
    >
      <div className="container-av relative z-10 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center px-4 sm:px-6 lg:px-8 w-full">
        <div className="hero-content order-2 lg:order-1">
          <p className="display-heading text-av-blue text-sm md:text-base mb-3">Globe AV Enterprise</p>
          <h1 className="display-heading text-4xl sm:text-5xl xl:text-6xl leading-[1.05] text-av-night text-balance mb-4">
            {site.title}
          </h1>
          <p className="text-lg md:text-xl text-av-night/85 font-medium mb-5">{site.tagline}</p>
          <p className="text-base md:text-lg text-av-night/70 max-w-xl mb-6">{site.heroIntro}</p>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-av-green/30 bg-white/80 text-av-green text-sm font-semibold tracking-wide mb-8 shadow-sm">
            <MapPin size={16} aria-hidden />
            {site.allIndiaBadge}
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button href={`tel:${primaryPhone.tel}`}>Call us</Button>
            <Button href="#contact" variant="secondary" className="!border-av-night/20 !text-av-night hover:!border-av-blue hover:!text-av-blue">
              Send enquiry
            </Button>
          </div>
        </div>

        <div className="order-1 lg:order-2 relative flex items-center justify-center min-h-[280px] sm:min-h-[340px]">
          <div
            className="hero-glow absolute w-[min(100%,420px)] aspect-square rounded-full bg-av-blue/15 blur-3xl"
            aria-hidden
          />
          <div className="hero-float relative">
            <img
              src={heroVisual}
              alt=""
              className="w-[min(92vw,380px)] h-auto drop-shadow-[0_28px_60px_rgba(24,168,222,0.25)]"
              width={512}
              height={512}
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  )
}