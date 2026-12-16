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
            scrollTrigger: { trigger: root.current, start: 'top 65%', end: 'bottom 35%', scrub: 0.5 },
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
            scrollTrigger: { trigger: root.current, start: 'top 70%', end: 'bottom 30%', scrub: 0.5 },
          })
        }
        animateSteps(root.current)
      })
      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section id="process" ref={root} data-nav-surface="light" className="section-pad pro-surface-light">
      <ScrollReveal className="pro-container">
        <SectionHeading title={process.heading} subtitle={process.subline} eyebrow="Our approach" light />
        <div className="relative hidden lg:block 2xl:hidden pt-8">
          <ol className="grid grid-cols-2 xl:grid-cols-3 gap-6 xl:gap-8">
            {process.steps.map((step) => (
              <ProcessCard key={step.num} step={step} layout="grid" />
            ))}
          </ol>
        </div>
        <div className="relative hidden 2xl:block pt-10">
          <div className="process-line-h process-line-draw absolute top-[2.35rem] left-[4%] right-[4%] h-px bg-gradient-to-r from-av-green via-av-blue to-av-green" />
          <ol className="grid grid-cols-7 gap-5">
            {process.steps.map((step) => (
              <ProcessCard key={step.num} step={step} layout="timeline" />
            ))}
          </ol>
        </div>
        <div className="lg:hidden relative pt-4">
          <div className="process-line-v process-line-draw absolute left-[1.125rem] top-4 bottom-4 w-px bg-gradient-to-b from-av-green via-av-blue to-av-green" />
          <ol className="space-y-5 pl-11">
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
        scrollTrigger: { trigger: step, start: 'top 82%', end: 'top 55%', scrub: true },
        delay: i * 0.02,
      },
    )
    const dot = step.querySelector('.process-dot')
    if (dot) {
      gsap.fromTo(
        dot,
        { boxShadow: '0 0 0 0 rgba(24,168,222,0)' },
        {
          boxShadow: '0 0 12px 2px rgba(24,168,222,0.35)',
          scrollTrigger: { trigger: step, start: 'top 75%', toggleActions: 'play none none reverse' },
        },
      )
    }
  })
}

function ProcessCard({ step, layout }) {
  const isMobile = layout === 'mobile'
  const isTimeline = layout === 'timeline'
  const isGrid = layout === 'grid'

  return (
    <li
      className={`process-step relative ${
        isMobile
          ? 'pro-card rounded-lg pl-1 p-5 sm:p-6'
          : isTimeline
            ? 'text-center rounded-lg border border-av-surface-muted/80 bg-white px-4 py-5 shadow-[0_12px_36px_-28px_rgba(11,15,20,0.2)]'
            : 'pro-card rounded-lg p-6 sm:p-7 min-h-[9.5rem] flex flex-col'
      }`}
    >
      <span
        className={`process-dot inline-flex items-center justify-center shrink-0 rounded-full border border-av-blue text-xs font-bold text-av-blue bg-white ${
          isMobile
            ? 'absolute -left-11 top-5 w-9 h-9'
            : isTimeline
              ? 'mx-auto mb-3.5 w-9 h-9'
              : 'mb-4 w-9 h-9'
        }`}
      >
        {step.num}
      </span>
      <h3
        className={`display-heading text-av-night ${
          isTimeline ? 'text-base mb-2' : 'text-lg mb-2.5'
        } ${isTimeline ? 'text-center' : ''}`}
      >
        {step.title}
      </h3>
      <p
        className={`pro-body-copy leading-relaxed ${
          isTimeline ? 'text-sm text-center' : 'text-sm sm:text-[0.9375rem]'
        } ${isGrid ? 'flex-1' : ''}`}
      >
        {step.text}
      </p>
    </li>
  )
}