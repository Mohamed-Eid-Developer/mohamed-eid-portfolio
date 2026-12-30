'use client'

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { type Language } from '@/lib/portfolio-data'
import { getCopy } from '@/lib/portfolio-config'

type LanguageContextValue = {
  language: Language
  setLanguage: (language: Language) => void
  copy: ReturnType<typeof getCopy>
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en')
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    const saved = window.localStorage.getItem('portfolio-language')
    if (saved === 'ar' || saved === 'en') setLanguage(saved)
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (!hydrated) return
    window.localStorage.setItem('portfolio-language', language)
    document.documentElement.lang = language
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr'
  }, [language, hydrated])

  const value = useMemo(() => ({ language, setLanguage, copy: getCopy(language) }), [language])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage must be used within a LanguageProvider')
  return context
}
