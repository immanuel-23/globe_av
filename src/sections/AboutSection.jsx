import ScrollReveal from '../components/ScrollReveal'
import SectionHeading from '../components/SectionHeading'
import { about, site } from '../data/content'

export default function AboutSection() {
  return (
    <section id="about" data-nav-surface="light" className="section-pad pro-surface-white">
      <ScrollReveal className="pro-container">
        <div className="pro-split pro-split--50 items-start gap-12">
          <div className="lg:sticky lg:top-28 self-start">
            <SectionHeading title={about.heading} subtitle={site.motto} light eyebrow="Globe AV Enterprise" />
          </div>
          <div className="space-y-10">
            <div className="pro-body-copy space-y-5">
              {about.paragraphs.map((p) => (
                <p key={p.slice(0, 40)} data-reveal data-reveal-delay="0.05">
                  {p}
                </p>
              ))}
            </div>
            <ul className="space-y-4 border-t border-av-surface-muted pt-8">
              {about.principles.map((item, i) => (
                <li
                  key={item.num}
                  data-reveal
                  data-reveal-delay={String(0.06 + i * 0.06)}
                  className="pro-card pro-card-pad grid grid-cols-[auto_1fr] gap-4 sm:gap-5"
                >
                  <span className="display-heading text-2xl text-av-blue leading-none">{item.num}</span>
                  <div>
                    <h3 className="display-heading text-lg sm:text-xl text-av-night mb-2">{item.title}</h3>
                    <p className="pro-body-copy text-sm sm:text-base">{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </ScrollReveal>
    </section>
  )
}