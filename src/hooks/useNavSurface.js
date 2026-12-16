import { useEffect, useState } from 'react'

/**
 * Switches nav to "light" (dark text) when a section with data-nav-surface="light" is near the top.
 */
export function useNavSurface() {
  const [surface, setSurface] = useState('dark')

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('[data-nav-surface]')).sort(
      (a, b) => a.offsetTop - b.offsetTop,
    )
    if (!sections.length) return

    const pick = () => {
      const probe = window.scrollY + 72
      let active = sections[0]
      for (const section of sections) {
        if (section.offsetTop <= probe) active = section
      }
      const mode = active?.dataset.navSurface ?? 'dark'
      setSurface(mode)
    }

    pick()
    window.addEventListener('scroll', pick, { passive: true })
    window.addEventListener('resize', pick)
    return () => {
      window.removeEventListener('scroll', pick)
      window.removeEventListener('resize', pick)
    }
  }, [])

  return surface
}