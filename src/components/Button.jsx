const variants = {
  primary: 'bg-av-night text-white hover:bg-av-blue hover:text-av-night border border-av-night hover:border-av-blue',
  secondary:
    'border border-av-night/15 text-av-night hover:border-av-blue hover:text-av-blue bg-white hover:bg-av-surface',
  green: 'bg-av-green text-white hover:bg-av-green/92 border border-av-green',
  light: 'bg-white text-av-night hover:bg-av-blue hover:text-white border border-white/20',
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
    'btn-magnetic tap-active inline-flex items-center justify-center gap-2 min-h-11 px-7 py-2.5 rounded-md text-sm font-semibold tracking-wide focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-av-blue/40 focus-visible:ring-offset-2'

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