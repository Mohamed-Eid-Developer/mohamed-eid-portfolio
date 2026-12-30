'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { NAV_ITEMS } from '@/lib/portfolio-config'
import { portfolio } from '@/lib/portfolio-data'
import { useLanguage } from './language-provider'

export function SiteHeader() {
  const pathname = usePathname()
  const { language, setLanguage, copy } = useLanguage()
  const [menuOpen, setMenuOpen] = useState(false)
  const [languageOpen, setLanguageOpen] = useState(false)
  const languageMenuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMenuOpen(false)
    setLanguageOpen(false)
  }, [pathname])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        setLanguageOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    if (!languageOpen) return
    const onPointerDown = (event: MouseEvent) => {
      if (!languageMenuRef.current?.contains(event.target as Node)) setLanguageOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    return () => document.removeEventListener('mousedown', onPointerDown)
  }, [languageOpen])

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`))
  const labelFor = (item: (typeof NAV_ITEMS)[number]) => (language === 'ar' ? item.labelAr : item.labelEn)
  const chooseLanguage = (next: 'en' | 'ar') => {
    setLanguage(next)
    setLanguageOpen(false)
  }

  return (
    <>
      <header className="site-header">
        <Link className="wordmark" href="/" aria-label={`${portfolio.name} — Home`}>
          <span className="wordmark-mark" aria-hidden="true">∕</span>
          {portfolio.name}
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <Link key={item.key} href={item.href} className={isActive(item.href) ? 'active' : ''} aria-current={isActive(item.href) ? 'page' : undefined}>
              {labelFor(item)}
            </Link>
          ))}
        </nav>

        <div className="header-social">
          <div className="language-menu" ref={languageMenuRef}>
            <button type="button" className="language-toggle" onClick={() => setLanguageOpen((open) => !open)} aria-expanded={languageOpen} aria-haspopup="menu">
              Language
            </button>
            {languageOpen && (
              <div className="language-options" role="menu">
                <button type="button" role="menuitem" className={language === 'en' ? 'selected' : ''} onClick={() => chooseLanguage('en')}>
                  <span aria-hidden="true">🇬🇧</span>
                  <span>English</span>
                  {language === 'en' && <span className="language-check" aria-label="Selected">✓</span>}
                </button>
                <button type="button" role="menuitem" className={language === 'ar' ? 'selected' : ''} onClick={() => chooseLanguage('ar')}>
                  <span aria-hidden="true">🇪🇬</span>
                  <span lang="ar">العربية</span>
                  {language === 'ar' && <span className="language-check" aria-label="Selected">✓</span>}
                </button>
              </div>
            )}
          </div>
          <a href={portfolio.github} target="_blank" rel="noreferrer" aria-label="GitHub">GH</a>
          <a href={portfolio.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">IN</a>
          <Link className="header-contact" href="/contact">
            {copy.connect} <ArrowUpRight size={15} />
          </Link>
        </div>

        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      {menuOpen && (
        <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => (
            <Link key={item.key} href={item.href} className={isActive(item.href) ? 'active' : ''} aria-current={isActive(item.href) ? 'page' : undefined} onClick={() => setMenuOpen(false)}>
              {labelFor(item)}
              <ArrowUpRight size={16} />
            </Link>
          ))}
          <a href={portfolio.github} target="_blank" rel="noreferrer">
            GitHub
            <ArrowUpRight size={16} />
          </a>
          <a href={portfolio.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
            <ArrowUpRight size={16} />
          </a>
          <div className="mobile-language-row" role="group" aria-label="Language">
            <button type="button" className={`language-toggle${language === 'en' ? ' is-selected' : ''}`} onClick={() => chooseLanguage('en')}>
              English
            </button>
            <button type="button" lang="ar" className={`language-toggle${language === 'ar' ? ' is-selected' : ''}`} onClick={() => chooseLanguage('ar')}>
              العربية
            </button>
          </div>
        </nav>
      )}
    </>
  )
}
