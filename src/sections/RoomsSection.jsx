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
    <section id="rooms" data-nav-surface="light" className="section-pad band-light">
      <ScrollReveal className="container-av">
        <SectionHeading title={roomDetails.heading} light eyebrow="In detail" />
        <EngineTabs active={active} onSelect={setActive} />
        <RoomPanel tab={current} className="hidden lg:grid" />
        <div className="lg:hidden space-y-2">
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
    <div className="hidden lg:flex flex-wrap gap-2 mb-8" role="tablist" aria-label="Room types">
      {roomDetails.tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          aria-selected={active === tab.id}
          onClick={() => onSelect(tab.id)}
          className={`min-h-11 px-4 py-2 text-sm font-semibold rounded-sm border transition-colors ${
            active === tab.id
              ? 'bg-av-night text-av-white border-av-night'
              : 'bg-white text-av-night/70 border-av-surface-muted hover:border-av-blue'
          }`}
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
      className={`grid lg:grid-cols-2 gap-8 items-center card-elevated !rounded-2xl p-6 md:p-8 ${className}`}
      role="tabpanel"
    >
      <div>
        <h3 className="display-heading text-3xl text-av-night mb-4">{tab.title}</h3>
        {tab.subtitle ? <p className="text-av-blue font-medium mb-3">{tab.subtitle}</p> : null}
        <p className="text-av-night/80 leading-relaxed mb-4">{tab.description}</p>
        {tab.tagline ? <p className="text-sm font-semibold text-av-green mb-4">{tab.tagline}</p> : null}
        <ul className="grid sm:grid-cols-2 gap-3">
          {tab.features.map((f) => (
            <li key={f.title} className="rounded-sm bg-av-surface px-4 py-3">
              <p className="font-semibold text-av-night">{f.title}</p>
              {f.text ? <p className="text-sm text-av-night/70 mt-1">{f.text}</p> : null}
            </li>
          ))}
        </ul>
        {tab.footnote ? <p className="mt-5 text-sm text-av-night/70 italic">{tab.footnote}</p> : null}
      </div>
      <figure className="rounded-sm overflow-hidden border border-av-surface-muted aspect-video bg-av-night-soft">
        <img src={tab.image} alt={tab.imageAlt} loading="lazy" decoding="async" className="w-full h-full object-cover" />
      </figure>
    </article>
  )
}

function MobileAccordion({ tab, open, onToggle }) {
  return (
    <div className="rounded-sm border border-av-surface-muted bg-white overflow-hidden">
      <button
        type="button"
        className="w-full flex items-center justify-between gap-4 min-h-11 px-4 py-3 text-left font-semibold text-av-night"
        aria-expanded={open}
        onClick={onToggle}
      >
        {tab.label}
        <ChevronDown className={`shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} size={20} />
      </button>
      {open ? (
        <div className="px-4 pb-4 border-t border-av-surface-muted">
          <RoomPanel tab={tab} className="!grid-cols-1 !p-0 !border-0 !shadow-none gap-4 mt-4" />
        </div>
      ) : null}
    </div>
  )
}