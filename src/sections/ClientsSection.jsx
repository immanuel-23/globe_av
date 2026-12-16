import { useState } from 'react'
import ScrollReveal from '../components/ScrollReveal'
import SectionHeading from '../components/SectionHeading'
import { clients } from '../data/content'

export default function ClientsSection() {
  const [paused, setPaused] = useState(false)
  const flat = clients.groups.flatMap((g) => g.names)

  return (
    <section id="clients" data-nav-surface="light" className="section-pad band-light mesh-light overflow-hidden">
      <ScrollReveal className="container-av">
        <SectionHeading title={clients.heading} eyebrow="Trust" align="center" light />
        <p data-reveal className="text-center text-sm text-av-night/60 mb-6">
          Hover or focus the strip to pause.
        </p>
        <div
          data-reveal
          data-reveal-delay="0.08"
          className={`relative mb-14 ${paused ? 'marquee-paused' : ''}`}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
        >
          <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
            <MarqueeStrip items={flat} />
            <MarqueeStrip items={flat} ariaHidden />
          </div>
        </div>

        <div className="space-y-10">
          {clients.groups.map((group, gi) => (
            <div key={group.id} data-reveal data-reveal-delay={String(0.1 + gi * 0.05)}>
              <h3 className="display-heading text-xl text-av-blue mb-4">{group.title}</h3>
              <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2 text-sm text-av-night/75">
                {group.names.map((name) => (
                  <li key={name} className="flex gap-2">
                    <span className="text-av-green mt-1.5 w-1.5 h-1.5 rounded-full bg-av-green shrink-0" aria-hidden />
                    {name}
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
    <div className="marquee-track flex gap-8 items-center shrink-0 py-2" aria-hidden={ariaHidden || undefined}>
      {items.map((name, i) => (
        <span
          key={`${name}-${i}`}
          className="whitespace-nowrap px-4 py-2 rounded-full border border-av-surface-muted bg-white text-sm text-av-night/80 shadow-sm"
        >
          {name}
        </span>
      ))}
    </div>
  )
}