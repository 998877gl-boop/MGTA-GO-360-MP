import { createContext, useContext, useState, useEffect } from 'react'
import es from '../locales/es.json'
import pt from '../locales/pt.json'
import en from '../locales/en.json'
const I18nContext = createContext()
const dict = { es, pt, en }
export function I18nProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem('lang') || 'es')
  useEffect(() => {
    localStorage.setItem('lang', lang)
    document.documentElement.lang = lang
  }, [lang])
  return <I18nContext.Provider value={{ lang, setLang, t: dict[lang] }}>{children}</I18nContext.Provider>
}
export const useI18n = () => useContext(I18nContext)
