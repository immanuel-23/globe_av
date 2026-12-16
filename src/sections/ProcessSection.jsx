import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import ScrollReveal from '../components/ScrollReveal'
import SectionHeading from '../components/SectionHeading'
import { process } from '../data/content'

gsap.registerPlugin(ScrollTrigger)

export default function ProcessSection() {
  const root = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia(root)

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set('.process-line-draw', { scaleX: 1, scaleY: 1 })
        gsap.set('.process-step', { opacity: 1 })
      })

      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const line = root.current.querySelector('.process-line-h')
        if (line) {
          gsap.set(line, { scaleX: 0, transformOrigin: 'left center' })
          gsap.to(line, {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: root.current,
              start: 'top 65%',
              end: 'bottom 35%',
              scrub: 0.5,
            },
          })
        }
        animateSteps(root.current)
      })

      mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
        const line = root.current.querySelector('.process-line-v')
        if (line) {
          gsap.set(line, { scaleY: 0, transformOrigin: 'top center' })
          gsap.to(line, {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: root.current,
              start: 'top 70%',
              end: 'bottom 30%',
              scrub: 0.5,
            },
          })
        }
        animateSteps(root.current)
      })

      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section id="process" ref={root} data-nav-surface="light" className="section-pad band-light">
      <ScrollReveal className="container-av">
        <SectionHeading title={process.heading} subtitle={process.subline} eyebrow="Our approach" light />
        <div className="relative hidden lg:block pt-8">
          <div className="process-line-h process-line-draw absolute top-[2.35rem] left-[4%] right-[4%] h-0.5 bg-gradient-to-r from-av-green via-av-blue to-av-green" />
          <ol className="grid grid-cols-7 gap-3">
            {process.steps.map((step) => (
              <ProcessCard key={step.num} step={step} layout="desktop" />
            ))}
          </ol>
        </div>
        <div className="lg:hidden relative pt-4">
          <div className="process-line-v process-line-draw absolute left-[1.125rem] top-4 bottom-4 w-0.5 bg-gradient-to-b from-av-green via-av-blue to-av-green" />
          <ol className="space-y-8 pl-10">
            {process.steps.map((step) => (
              <ProcessCard key={step.num} step={step} layout="mobile" />
            ))}
          </ol>
        </div>
      </ScrollReveal>
    </section>
  )
}

function animateSteps(container) {
  const steps = gsap.utils.toArray('.process-step', container)
  steps.forEach((step, i) => {
    gsap.fromTo(
      step,
      { opacity: 0.45 },
      {
        opacity: 1,
        scrollTrigger: {
          trigger: step,
          start: 'top 82%',
          end: 'top 55%',
          scrub: true,
        },
        delay: i * 0.02,
      },
    )
    const dot = step.querySelector('.process-dot')
    if (dot) {
      gsap.fromTo(
        dot,
        { boxShadow: '0 0 0 0 rgba(24,168,222,0)' },
        {
          boxShadow: '0 0 16px 4px rgba(24,168,222,0.45)',
          scrollTrigger: {
            trigger: step,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        },
      )
    }
  })
}

function ProcessCard({ step, layout }) {
  return (
    <li
      className={`process-step relative ${layout === 'desktop' ? 'text-center card-elevated p-4 !rounded-xl' : 'pl-2'}`}
    >
      <span
        className={`process-dot inline-flex items-center justify-center w-9 h-9 rounded-full border-2 border-av-blue bg-white text-xs font-bold text-av-blue shadow-sm ${
          layout === 'mobile' ? 'absolute -left-10 top-0' : 'mx-auto mb-4'
        }`}
      >
        {step.num}
      </span>
      <h3 className="display-heading text-lg text-av-night mb-2">{step.title}</h3>
      <p className="text-sm text-av-night/70 leading-relaxed">{step.text}</p>
    </li>
  )
}
