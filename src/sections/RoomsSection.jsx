import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import SectionHeading from '../components/SectionHeading'
import { roomDetails } from '../data/content'

export default function RoomsSection() {
  const [active, setActive] = useState(roomDetails.tabs[0].id)
  const [openMobile, setOpenMobile] = useState(roomDetails.tabs[0].id)
  const current = roomDetails.tabs.find((t) => t.id === active) ?? roomDetails.tabs[0]

  return (
    <section id="rooms" data-nav-surface="light" className="section-pad pro-surface-elevated">
      <ScrollReveal className="pro-container">
        <SectionHeading title={roomDetails.heading} light eyebrow="In detail" />
        <EngineTabs active={active} onSelect={setActive} />
        <RoomPanel key={current.id} tab={current} className="hidden lg:grid room-panel-animate" />
        <div className="lg:hidden space-y-3">
          {roomDetails.tabs.map((tab) => (
            <MobileAccordion
              key={tab.id}
              tab={tab}
              open={openMobile === tab.id}
              onToggle={() => setOpenMobile((o) => (o === tab.id ? '' : tab.id))}
            />
          ))}
        </div>
      </ScrollReveal>
    </section>
  )
}

function EngineTabs({ active, onSelect }) {
  return (
    <div className="hidden lg:flex pro-tabs mb-8 max-w-full overflow-x-auto" role="tablist" aria-label="Room types">
      {roomDetails.tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          aria-selected={active === tab.id}
          onClick={() => onSelect(tab.id)}
          className="pro-tab whitespace-nowrap"
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}

function RoomPanel({ tab, className = '' }) {
  return (
    <article
      data-reveal
      className={`pro-split pro-split--50 pro-card pro-card-pad !rounded-lg ${className}`}
      role="tabpanel"
    >
      <RoomPanelContent tab={tab} />
      <figure className="img-reveal img-reveal-scroll pro-media-frame aspect-[4/3] lg:aspect-[16/11] order-first lg:order-last">
        <img src={tab.image} alt={tab.imageAlt} loading="lazy" decoding="async" className="content-img w-full h-full object-cover" />
      </figure>
    </article>
  )
}

function RoomPanelContent({ tab }) {
  return (
    <div>
      <h3 className="display-heading text-2xl sm:text-3xl text-av-night mb-4">{tab.title}</h3>
      {tab.subtitle ? <p className="text-av-blue font-medium mb-3">{tab.subtitle}</p> : null}
      <p className="pro-body-copy mb-4">{tab.description}</p>
      {tab.tagline ? <p className="text-sm font-semibold text-av-green mb-4">{tab.tagline}</p> : null}
      <ul className="grid sm:grid-cols-2 gap-3">
        {tab.features.map((f) => (
          <li key={f.title} className="rounded-md bg-av-surface px-4 py-3 border border-av-surface-muted/80">
            <p className="font-semibold text-av-night text-sm">{f.title}</p>
            {f.text ? <p className="pro-body-copy text-sm mt-1">{f.text}</p> : null}
          </li>
        ))}
      </ul>
      {tab.footnote ? <p className="mt-5 pro-body-copy text-sm italic">{tab.footnote}</p> : null}
    </div>
  )
}

function MobileAccordion({ tab, open, onToggle }) {
  return (
    <div className={`accordion-shell pro-card !rounded-lg overflow-hidden ${open ? 'is-open' : ''}`}>
      <button
        type="button"
        className="w-full flex items-center justify-between gap-4 min-h-12 px-4 py-3 text-left font-semibold text-av-night"
        aria-expanded={open}
        onClick={onToggle}
      >
        {tab.label}
        <ChevronDown className="accordion-chevron shrink-0" size={20} aria-hidden />
      </button>
      <div className="accordion-panel" aria-hidden={!open}>
        <div className="accordion-panel-inner px-4 pb-4 border-t border-av-surface-muted">
          <RoomPanel tab={tab} className="!grid-cols-1 !p-0 !border-0 !shadow-none gap-5 mt-4 !bg-transparent" />
        </div>
      </div>
    </div>
  )
}