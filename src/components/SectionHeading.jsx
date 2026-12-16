export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  light = false,
  align = 'left',
  reveal = true,
}) {
  const alignClass = align === 'center' ? 'pro-section-header--center' : align === 'right' ? 'text-right ml-auto' : ''
  const revealProps = reveal ? { 'data-reveal': '' } : {}

  return (
    <header className={`pro-section-header ${alignClass}`} {...revealProps}>
      {eyebrow ? (
        <p className={`pro-eyebrow ${light ? 'text-av-blue' : 'text-av-green'}`}>{eyebrow}</p>
      ) : null}
      <h2 className={`pro-title ${light ? 'text-av-night' : 'text-white'}`}>
        {title}
        <span className="pro-title-rule" aria-hidden="true" />
      </h2>
      {subtitle ? (
        <p className={`pro-lead ${align === 'center' ? 'mx-auto' : ''} ${light ? 'text-av-night/75' : 'text-av-gray-light'}`}>
          {subtitle}
        </p>
      ) : null}
    </header>
  )
}