import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { MapPin } from 'lucide-react'
import Button from '../components/Button'
import { contact, site } from '../data/content'
import heroVisual from '../assets/cover-hero.jpg'

gsap.registerPlugin(ScrollTrigger)

export default function HeroSection() {
  const root = useRef(null)
  const primaryPhone = contact.phones.find((p) => p.primary) ?? contact.phones[0]

  useGSAP(
    () => {
      const mm = gsap.matchMedia(root)
      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set(['.hero-content', '.hero-float', '.hero-frame'], { opacity: 1, clearProps: 'all' })
      })
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
        tl.fromTo('.hero-frame', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.9 })
          .fromTo('.hero-float', { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.9 }, '-=0.65')
          .fromTo('.hero-content > *', { opacity: 0, y: 28 }, { opacity: 1, y: 0, stagger: 0.08, duration: 0.65 }, '-=0.75')
        gsap.to('.hero-float img', { y: -8, duration: 3, ease: 'sine.inOut', yoyo: true, repeat: -1 })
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
      className="pro-hero-surface min-h-[100dvh] flex items-center overflow-hidden pt-[max(4.75rem,env(safe-area-inset-top))] pb-24 lg:pb-20"
    >
      <div className="pro-container w-full">
        <div className="pro-split pro-split--50 items-center">
          <div className="hero-content order-1 max-w-xl lg:max-w-none">
            <p className="pro-eyebrow text-av-blue mb-0">Globe AV Enterprise</p>
            <h1 className="pro-title text-av-night mt-4 text-[2.1rem] sm:text-[2.65rem] lg:text-[3.25rem]">{site.title}</h1>
            <span className="pro-title-rule" aria-hidden />
            <p className="pro-lead text-av-night/85 font-medium !mt-5">{site.tagline}</p>
            <p className="pro-body-copy mt-4 max-w-lg">{site.heroIntro}</p>
            <div className="inline-flex items-center gap-2 mt-7 px-4 py-2.5 rounded-md border border-av-green/25 bg-white/90 text-av-green text-xs sm:text-sm font-semibold tracking-wide">
              <MapPin size={16} aria-hidden className="shrink-0" />
              {site.allIndiaBadge}
            </div>
            <div className="flex flex-col min-[420px]:flex-row gap-3 mt-8">
              <Button href={`tel:${primaryPhone.tel}`} className="w-full min-[420px]:w-auto justify-center">
                Call us
              </Button>
              <Button href="#contact" variant="secondary" className="w-full min-[420px]:w-auto justify-center">
                Send enquiry
              </Button>
            </div>
          </div>

          <div className="order-2 flex justify-center lg:justify-end">
            <div className="hero-frame pro-media-frame relative w-full max-w-[min(100%,520px)] aspect-[4/3] sm:aspect-[5/4] shadow-[0_28px_60px_-32px_rgba(11,15,20,0.35)]">
              <div className="hero-float absolute inset-0">
                <img
                  src={heroVisual}
                  alt={site.name}
                  className="w-full h-full object-cover object-center"
                  width={1200}
                  height={900}
                  decoding="async"
                  fetchPriority="high"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}