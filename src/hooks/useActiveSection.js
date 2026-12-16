import { useEffect, useState } from 'react'

const DEFAULT_OFFSET = 88

/**
 * Returns the id of the section currently in view (for in-page anchor nav).
 */
export function useActiveSection(sectionIds, offset = DEFAULT_OFFSET) {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? '')

  useEffect(() => {
    if (!sectionIds.length) return

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (!elements.length) return

    const pick = () => {
      const probe = window.scrollY + offset
      let current = elements[0]
      for (const el of elements) {
        if (el.offsetTop <= probe) current = el
      }
      setActiveId(current.id)
    }

    pick()
    window.addEventListener('scroll', pick, { passive: true })
    window.addEventListener('resize', pick)
    return () => {
      window.removeEventListener('scroll', pick)
      window.removeEventListener('resize', pick)
    }
  }, [sectionIds, offset])

  return activeId
}