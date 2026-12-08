import { createContext, useContext, useState } from 'react'

export type AppLanguage = 'en' | 'fr'

interface LanguageContextValue {
  lang: AppLanguage
  setLang: (lang: AppLanguage) => void
  t: (en: string, fr: string) => string
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

const STORAGE_KEY = 'shabnam_app_lang'

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<AppLanguage>(() => {
    if (typeof window === 'undefined') return 'en'
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved === 'fr' ? 'fr' : 'en'
  })

  function setLang(next: AppLanguage) {
    setLangState(next)
    localStorage.setItem(STORAGE_KEY, next)
  }

  function t(en: string, fr: string) {
    return lang === 'fr' ? fr : en
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider')
  }
  return ctx
}
