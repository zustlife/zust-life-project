import { useEffect, useMemo, useRef, useState } from 'react'
import { NAV_ITEMS, type NavItem } from './navItems'

interface SearchEntry {
  id: string
  title: string
  category: 'Product' | 'Page' | 'Science & Topics'
  subtitle: string
  keywords: string
  navId: string
  hash?: string
  image?: string
}

const SEARCH_ENTRIES: SearchEntry[] = [
  {
    id: 'prod-absorb',
    title: 'ZUST Absorb™',
    category: 'Product',
    subtitle: 'Oral Strip · Gut Barrier & Nutrient Absorption',
    keywords: 'absorb oral strip gut barrier curcumin l-glutamine zinc carnosine probiotics',
    navId: 'products',
    hash: 'absorb',
    image: '/images/prod-absorb.jpg',
  },
  {
    id: 'prod-gut-relief',
    title: 'ZUST Gut Relief™',
    category: 'Product',
    subtitle: 'Effervescent Sachet · Digestive Comfort & Balance',
    keywords: 'gut relief sachet digestion bloating prebiotic fiber probiotic blend butyrate',
    navId: 'products',
    hash: 'gut-relief',
    image: '/images/prod-gut-relief.jpg',
  },
  {
    id: 'prod-oralbiome',
    title: 'ZUST OralBiome™',
    category: 'Product',
    subtitle: 'Slow-Dissolve Lozenge · Oral Microbiome Support',
    keywords: 'oralbiome lozenge oral health mouth microbiome breath fresh botanicals',
    navId: 'products',
    hash: 'oralbiome',
    image: '/images/prod-oralbiome.jpg',
  },
  {
    id: 'prod-sleepcalm',
    title: 'ZUST SleepCalm™',
    category: 'Product',
    subtitle: 'Oral Strip · Restorative Sleep & Calm',
    keywords: 'sleepcalm oral strip sleep calm relaxation l-theanine stress',
    navId: 'products',
    hash: 'sleepcalm',
    image: '/images/prod-sleepcalm.jpg',
  },
  {
    id: 'prod-screen-eye',
    title: 'ZUST Screen Eye™',
    category: 'Product',
    subtitle: 'Oral Strip · Digital Eye Protection & Visual Clarity',
    keywords: 'screen eye oral strip lutein astaxanthin maqui berry blue light vision',
    navId: 'products',
    hash: 'screen-eye',
    image: '/images/prod-screen-eye.jpg',
  },
  {
    id: 'page-products',
    title: 'All Products',
    category: 'Page',
    subtitle: 'Explore all five targeted nutrition formulations',
    keywords: 'products shop buy formats sachet lozenge oral strip',
    navId: 'products',
  },
  {
    id: 'page-science',
    title: 'Our Science',
    category: 'Page',
    subtitle: 'Evidence-led formulation philosophy & clinical ingredients',
    keywords: 'science research clinical studies ingredients bioavailability formulation',
    navId: 'our-science',
  },
  {
    id: 'page-corporate',
    title: 'Corporate Wellness',
    category: 'Page',
    subtitle: 'Workplace nutrition programs for healthier teams',
    keywords: 'corporate wellness hr employee health workplace solutions',
    navId: 'corporate-wellness',
  },
  {
    id: 'page-hcp',
    title: 'For Healthcare Professionals',
    category: 'Page',
    subtitle: 'Clinical reference summary, dosing & monographs',
    keywords: 'healthcare professionals doctors clinicians monographs fssai gmp quality',
    navId: 'healthcare-professionals',
  },
  {
    id: 'page-about',
    title: 'About Us',
    category: 'Page',
    subtitle: 'Our mission, leadership team & quality standards',
    keywords: 'about us leadership team mission vision quality fda gmp fssai',
    navId: 'about-us',
  },
  {
    id: 'topic-quality',
    title: 'Quality, Safety & Regulatory Standards',
    category: 'Science & Topics',
    subtitle: 'US FDA, GMP, and FSSAI aligned manufacturing standards',
    keywords: 'quality compliance fssai gmp fda testing stability purity',
    navId: 'healthcare-professionals',
  },
  {
    id: 'topic-formats',
    title: 'Precision Delivery Formats',
    category: 'Science & Topics',
    subtitle: 'Oral Strips, Effervescent Sachets & Slow-Dissolve Lozenges',
    keywords: 'delivery formats oral strip sachet lozenge convenience absorption',
    navId: 'products',
  },
]

const QUICK_TAGS = ['ZUST Absorb', 'SleepCalm', 'Screen Eye', 'Gut Relief', 'OralBiome', 'Our Science']

export interface SearchModalProps {
  isOpen: boolean
  onClose: () => void
  onNavigate?: (item: NavItem) => void
}

export function SearchModal({ isOpen, onClose, onNavigate }: SearchModalProps) {
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!isOpen) return
    const timer = window.setTimeout(() => inputRef.current?.focus(), 20)
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase()
    if (!trimmed) return SEARCH_ENTRIES.slice(0, 7)
    const terms = trimmed.split(/\s+/)
    return SEARCH_ENTRIES.filter((entry) => {
      const haystack = `${entry.title} ${entry.subtitle} ${entry.category} ${entry.keywords}`.toLowerCase()
      return terms.every((term) => haystack.includes(term))
    })
  }, [query])

  const handleSelectEntry = (entry: SearchEntry) => {
    const navItem = NAV_ITEMS.find((item) => item.id === entry.navId) ?? NAV_ITEMS[0]
    onNavigate?.(navItem)
    if (entry.hash) {
      window.setTimeout(() => {
        window.location.hash = entry.hash ?? ''
      }, 40)
    }
    setQuery('')
    setSelectedIndex(0)
    onClose()
  }

  if (!isOpen) return null

  const activeIndex = Math.min(selectedIndex, Math.max(results.length - 1, 0))

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search ZUSTLife"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/55 px-4 pt-16 backdrop-blur-[2px] sm:pt-24"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-[#3E6F3A]/15 bg-[#F7F3E9] text-[#3E6F3A] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 border-b border-[#3E6F3A]/12 bg-white px-4 py-3.5">
          <svg
            className="h-4 w-4 shrink-0 text-[#E66C00]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setSelectedIndex(0)
            }}
            onKeyDown={(event) => {
              if (event.key === 'ArrowDown' && results.length > 0) {
                event.preventDefault()
                setSelectedIndex((prev) => (prev + 1) % results.length)
              } else if (event.key === 'ArrowUp' && results.length > 0) {
                event.preventDefault()
                setSelectedIndex((prev) => (prev - 1 + results.length) % results.length)
              } else if (event.key === 'Enter' && results[activeIndex]) {
                event.preventDefault()
                handleSelectEntry(results[activeIndex])
              }
            }}
            placeholder="Search products, ingredients, health areas, or pages..."
            className="w-full bg-transparent text-sm text-[#3E6F3A] placeholder:text-[#3E6F3A]/45 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="shrink-0 cursor-pointer rounded-md border border-[#3E6F3A]/15 px-2 py-0.5 text-[10.5px] font-semibold text-[#3E6F3A]/70 transition-colors hover:bg-[#3E6F3A]/5 hover:text-[#3E6F3A]"
          >
            ESC
          </button>
        </div>

        {/* Quick Filter Chips */}
        <div className="flex flex-wrap items-center gap-1.5 border-b border-[#3E6F3A]/10 bg-[#FAF7F0] px-4 py-2.5">
          <span className="mr-1 text-[10px] font-bold uppercase tracking-wider text-[#E66C00]">
            Popular:
          </span>
          {QUICK_TAGS.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => {
                setQuery(tag)
                setSelectedIndex(0)
                inputRef.current?.focus()
              }}
              className="cursor-pointer rounded-full border border-[#3E6F3A]/15 bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#3E6F3A] transition-colors hover:border-[#E66C00] hover:bg-[#E66C00]/15"
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Results List */}
        <div className="max-h-[55vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="px-4 py-10 text-center">
              <p className="text-sm font-semibold text-[#3E6F3A]">
                No matches found for &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1 text-xs text-[#4A5249]">
                Try searching for a product (Absorb, Gut Relief, OralBiome, SleepCalm, Screen Eye)
                or a topic like Science or Corporate Wellness.
              </p>
            </div>
          ) : (
            <ul role="listbox" aria-label="Search results" className="space-y-1">
              {results.map((entry, idx) => {
                const isSelected = idx === activeIndex
                return (
                  <li key={entry.id}>
                    <button
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={() => handleSelectEntry(entry)}
                      className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                        isSelected ? 'bg-[#3E6F3A] text-white' : 'hover:bg-[#3E6F3A]/6'
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        {entry.image ? (
                          <img
                            src={entry.image}
                            alt=""
                            aria-hidden="true"
                            className="h-10 w-10 shrink-0 rounded-lg border border-black/10 object-cover"
                          />
                        ) : (
                          <span
                            className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                              isSelected
                                ? 'bg-[#E66C00] text-white'
                                : 'bg-[#3E6F3A]/10 text-[#3E6F3A]'
                            }`}
                            aria-hidden="true"
                          >
                            {entry.category === 'Page' ? '→' : '✦'}
                          </span>
                        )}
                        <div className="min-w-0">
                          <p
                            className={`truncate text-sm font-semibold ${
                              isSelected ? 'text-white' : 'text-[#3E6F3A]'
                            }`}
                          >
                            {entry.title}
                          </p>
                          <p
                            className={`truncate text-xs ${
                              isSelected ? 'text-white/80' : 'text-[#4A5249]'
                            }`}
                          >
                            {entry.subtitle}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                          isSelected
                            ? 'bg-[#E66C00] text-white'
                            : 'bg-[#3E6F3A]/8 text-[#3E6F3A]'
                        }`}
                      >
                        {entry.category}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
