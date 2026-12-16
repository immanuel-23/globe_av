export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  light = false,
  align = 'left',
  reveal = true,
}) {
  const alignClass =
    align === 'center' ? 'text-center mx-auto' : align === 'right' ? 'text-right ml-auto' : ''

  const revealProps = reveal ? { 'data-reveal': '' } : {}

  return (
    <div className={`max-w-3xl mb-10 md:mb-14 ${alignClass}`} {...revealProps}>
      {eyebrow ? (
        <p
          className={`display-heading text-sm md:text-base mb-3 ${
            light ? 'text-av-blue' : 'text-av-green'
          }`}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`display-heading text-3xl sm:text-4xl lg:text-5xl leading-tight text-balance ${
          light ? 'text-av-night' : 'text-av-white'
        }`}
      >
        {title}
      </h2>
      {subtitle ? (
        <p
          className={`mt-4 text-base md:text-lg leading-relaxed text-balance ${
            light ? 'text-av-night/80' : 'text-av-gray-light'
          }`}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  )
}