import { useState } from 'react'
import ScrollReveal from '../components/ScrollReveal'
import SectionHeading from '../components/SectionHeading'
import { clients } from '../data/content'

export default function ClientsSection() {
  const [paused, setPaused] = useState(false)
  const flat = clients.groups.flatMap((g) => g.names)

  return (
    <section id="clients" data-nav-surface="light" className="section-pad pro-surface-light overflow-hidden">
      <ScrollReveal className="pro-container">
        <SectionHeading title={clients.heading} eyebrow="Trust" align="center" light />
        <p data-reveal className="text-center pro-body-copy text-sm mb-8 max-w-md mx-auto">
          Hover or focus the strip to pause.
        </p>
        <div
          data-reveal
          data-reveal-delay="0.08"
          className={`relative mb-16 ${paused ? 'marquee-paused' : ''}`}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
        >
          <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_6%,black_94%,transparent)]">
            <MarqueeStrip items={flat} />
            <MarqueeStrip items={flat} ariaHidden />
          </div>
        </div>

        <div className="space-y-12 border-t border-av-surface-muted pt-12">
          {clients.groups.map((group, gi) => (
            <div key={group.id} data-reveal data-reveal-delay={String(0.08 + gi * 0.04)}>
              <h3 className="display-heading text-lg text-av-blue mb-5">{group.title}</h3>
              <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-3 text-sm text-av-night/78">
                {group.names.map((name) => (
                  <li key={name} className="flex gap-2.5 items-start">
                    <span className="mt-2 w-1 h-1 rounded-full bg-av-green shrink-0" aria-hidden />
                    <span>{name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  )
}

function MarqueeStrip({ items, ariaHidden }) {
  return (
    <div className="marquee-track flex gap-6 items-center shrink-0 py-2" aria-hidden={ariaHidden || undefined}>
      {items.map((name, i) => (
        <span
          key={`${name}-${i}`}
          className="whitespace-nowrap px-4 py-2 rounded-md border border-av-surface-muted bg-white text-sm text-av-night/75"
        >
          {name}
        </span>
      ))}
    </div>
  )
}