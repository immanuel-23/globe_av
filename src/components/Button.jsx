const variants = {
  primary:
    'bg-av-blue text-av-night hover:bg-av-white focus-visible:ring-av-blue shadow-[0_0_24px_-6px_#18A8DE]',
  secondary:
    'border border-av-night/20 text-av-night hover:border-av-blue hover:text-av-blue bg-white/70 backdrop-blur-sm',
  green:
    'bg-av-green text-av-white hover:bg-av-green/90 focus-visible:ring-av-green',
  light: 'bg-av-night text-av-white hover:bg-av-blue hover:text-av-night',
}

export default function Button({
  children,
  variant = 'primary',
  className = '',
  href,
  onClick,
  type = 'button',
  ...rest
}) {
  const base =
    'inline-flex items-center justify-center gap-2 min-h-11 px-6 py-2.5 rounded-sm text-sm font-semibold tracking-wide transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-av-night'

  const classes = `${base} ${variants[variant] ?? variants.primary} ${className}`

  if (href) {
    return (
      <a href={href} className={classes} onClick={onClick} {...rest}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={classes} onClick={onClick} {...rest}>
      {children}
    </button>
  )
}