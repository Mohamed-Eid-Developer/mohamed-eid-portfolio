'use client'

import { portfolio } from '@/lib/portfolio-data'
import { useLanguage } from './language-provider'

export function SiteFooter() {
  const { copy } = useLanguage()
  return (
    <footer className="site-footer">
      <span>© 2026 {portfolio.name}</span>
      <span>{copy.footer}</span>
      <a href="#top">{copy.backTop}</a>
    </footer>
  )
}
