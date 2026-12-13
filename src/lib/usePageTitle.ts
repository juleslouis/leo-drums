import { useEffect } from 'react'
import { brand } from '../content/brand'

export const usePageTitle = (title?: string) => {
  useEffect(() => {
    document.title = title ? `${title} — ${brand.name}` : `${brand.name} — Cours de batterie`
  }, [title])
}
