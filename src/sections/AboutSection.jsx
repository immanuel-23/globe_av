import ScrollReveal from '../components/ScrollReveal'
import SectionHeading from '../components/SectionHeading'
import { about, site } from '../data/content'

export default function AboutSection() {
  return (
    <section id="about" data-nav-surface="light" className="section-pad band-light-muted mesh-light">
      <ScrollReveal className="container-av">
        <SectionHeading title={about.heading} subtitle={site.motto} light eyebrow="Globe AV Enterprise" align="center" />
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14">
          <div
            data-reveal
            data-reveal-delay="0.05"
            className="lg:col-span-7 space-y-4 text-av-night/85 text-base md:text-lg leading-relaxed"
          >
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
          <ul className="lg:col-span-5 flex flex-col gap-5">
            {about.principles.map((item, i) => (
              <li
                key={item.num}
                data-reveal
                data-reveal-delay={String(0.08 + i * 0.07)}
                className="card-elevated relative pl-5 border-l-4 border-l-av-blue py-4 pr-5"
              >
                <span className="display-heading text-av-green text-lg">{item.num}</span>
                <h3 className="display-heading text-xl text-av-night mt-1 mb-2">{item.title}</h3>
                <p className="text-sm md:text-base text-av-night/75">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </ScrollReveal>
    </section>
  )
}