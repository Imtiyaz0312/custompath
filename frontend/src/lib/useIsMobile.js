import { useEffect, useState } from 'react'

export default function useIsMobile(breakpoint = 640) {
  const mediaQuery = `(max-width: ${breakpoint - 1}px)`

  const [isMobile, setIsMobile] = useState(
    () => window.matchMedia(mediaQuery).matches
  )

  useEffect(() => {
    const mql = window.matchMedia(mediaQuery)

    const handleChange = (e) => {
      setIsMobile(e.matches)
    }

    mql.addEventListener('change', handleChange)

    return () => {
      mql.removeEventListener('change', handleChange)
    }
  }, [mediaQuery])

  return isMobile
}