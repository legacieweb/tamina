import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Globe2, Sparkles, X } from 'lucide-react'

const countries = [
  { name: 'United States', code: 'USA', flag: '🇺🇸', detail: 'Shop in the USA' },
  { name: 'Canada', code: 'Canada', flag: '🇨🇦', detail: 'Shop in Canada' },
  { name: 'United Kingdom', code: 'UK', flag: '🇬🇧', detail: 'Shop in the UK' },
]

const CountrySelector = ({ onCountrySelect, selectedCountry, open = false, onClose }) => {
  const [isOpen, setIsOpen] = useState(() => !localStorage.getItem('selectedCountry'))
  const selected = countries.find(country => country.code === selectedCountry)

  useEffect(() => {
    if (open) setIsOpen(true)
  }, [open])

  useEffect(() => {
    if (!isOpen) return undefined
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
        onClose?.()
      }
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [isOpen, onClose])

  const closePicker = () => {
    setIsOpen(false)
    onClose?.()
  }

  const handleCountrySelect = (country) => {
    localStorage.setItem('selectedCountry', country.code)
    onCountrySelect(country.code)
    closePicker()
  }

  return (
    <div className="fixed bottom-5 right-4 sm:bottom-7 sm:right-7 z-[200] flex flex-col items-end gap-3">
      <AnimatePresence>
        {isOpen && (
          <motion.section
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 380, damping: 28 }}
            aria-label="Choose your shopping region"
            className="w-[min(21rem,calc(100vw-2rem))] rounded-[1.75rem] border border-white/70 bg-white/95 p-5 shadow-[0_24px_80px_-24px_rgba(104,34,66,0.42)] backdrop-blur-xl"
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <div className="flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.24em] text-accent mb-2">
                  <Sparkles size={13} /> Your world, your season
                </div>
                <h2 className="text-xl font-black elegant-font text-primary">Where are you shopping?</h2>
                <p className="mt-1 text-xs text-gray-500">We’ll tailor your seasonal experience.</p>
              </div>
              <button onClick={closePicker} aria-label="Close region picker" className="rounded-full p-2 text-gray-400 hover:bg-rose-50 hover:text-primary transition-colors">
                <X size={16} />
              </button>
            </div>

            <div className="space-y-2">
              {countries.map((country, index) => (
                <motion.button
                  key={country.code}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.06 }}
                  whileHover={{ x: 3 }}
                  whileTap={{ scale: 0.985 }}
                  onClick={() => handleCountrySelect(country)}
                  className={`group flex w-full items-center gap-3 rounded-2xl border p-3 text-left transition-all ${selectedCountry === country.code ? 'border-accent/50 bg-rose-50' : 'border-gray-100 bg-white hover:border-rose-200 hover:bg-rose-50/60'}`}
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-rose-50 to-white text-2xl shadow-sm">{country.flag}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-bold text-primary">{country.name}</span>
                    <span className="mt-0.5 block text-[10px] uppercase tracking-widest text-gray-400">{country.detail}</span>
                  </span>
                  <ArrowUpRight size={16} className="text-accent opacity-0 transition-opacity group-hover:opacity-100" />
                </motion.button>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-center gap-2 text-[9px] font-bold uppercase tracking-[0.16em] text-gray-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> A little beauty, wherever you are
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setIsOpen(value => !value)}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
        aria-expanded={isOpen}
        aria-label={selected ? `Shopping in ${selected.name}. Change region` : 'Choose your shopping region'}
        className="flex items-center gap-2 rounded-full border border-white/80 bg-primary px-4 py-3 text-white shadow-[0_12px_36px_-12px_rgba(65,24,44,0.65)] transition-colors hover:bg-accent"
      >
        <Globe2 size={16} />
        <span className="text-[10px] font-bold uppercase tracking-[0.14em]">{selected ? `${selected.flag} ${selected.name}` : 'Choose region'}</span>
        <span className="ml-1 h-1.5 w-1.5 rounded-full bg-pink-300" />
      </motion.button>
    </div>
  )
}

export default CountrySelector
