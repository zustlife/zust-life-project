import { Suspense, lazy, useEffect, useState, type MouseEvent } from 'react'
import { NAV_ITEMS, type NavItem } from './navItems'

const SearchModal = lazy(() =>
  import('./SearchModal').then((m) => ({ default: m.SearchModal })),
)

export interface NavbarProps {
  activeId?: string
  onNavigate?: (item: NavItem) => void
  theme?: 'dark' | 'light'
  cartCount?: number
  onOpenCart?: () => void
}

export function Navbar({
  activeId,
  onNavigate,
  theme = 'dark',
  cartCount = 0,
  onOpenCart,
}: NavbarProps) {
  const [internalActiveId, setInternalActiveId] = useState<string>('home')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const currentActiveId = activeId ?? internalActiveId
  const isLight = theme === 'light'

  const handleSelect = (item: NavItem, event?: MouseEvent<HTMLAnchorElement>) => {
    event?.preventDefault()
    if (activeId === undefined) {
      setInternalActiveId(item.id)
    }
    onNavigate?.(item)
    setMobileMenuOpen(false)
  }

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isLight
          ? isScrolled
            ? 'border-b border-[#3E6F3A]/15 bg-[#F7F3E9]/98 shadow-[0_6px_24px_rgba(18,63,48,0.08)] backdrop-blur-md'
            : 'border-b border-[#3E6F3A]/10 bg-[#F7F3E9]/92 backdrop-blur-md'
          : isScrolled
            ? 'bg-[#3E6F3A]/95 shadow-md backdrop-blur-md'
            : 'bg-transparent'
      }`}
    >
      <nav
        className="mx-auto flex h-[74px] max-w-[1400px] items-center justify-between gap-3 px-4 sm:h-[82px] sm:px-6 lg:h-[84px] lg:gap-4 lg:px-8"
        aria-label="Primary Navigation"
      >
        {/* Left: Original ZUSTLife Logo */}
        <a
          href="/"
          className="inline-flex shrink-0 items-center rounded-lg transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E66C00]"
          onClick={(e) => handleSelect(NAV_ITEMS[0], e)}
        >
          <img
            src="/logo/zustlife-logo.png?v=4"
            alt="ZUSTLife — Smarter Nutrition. Better Health."
            className="h-14 w-auto -translate-y-0.5 object-contain sm:h-[74px] sm:-translate-y-1 lg:h-[80px]"
          />
        </a>

        {/* Center: Clean Horizontal Navigation (Desktop >= 1040px) */}
        <ul className="hidden items-center justify-center min-[1040px]:flex min-[1040px]:gap-2.5 xl:gap-4 2xl:gap-5">
          {NAV_ITEMS.filter((item) => item.id !== 'home').map((item) => {
            const isActive = currentActiveId === item.id
            return (
              <li key={item.id} className="shrink-0">
                <a
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => handleSelect(item, e)}
                  className={`inline-flex min-h-[40px] items-center whitespace-nowrap px-1.5 py-1.5 text-[12.5px] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E66C00] xl:px-2 xl:text-sm ${
                    isActive
                      ? 'border-b-2 border-[#E66C00] font-semibold text-[#E66C00]'
                      : isLight
                        ? 'text-[#3E6F3A]/85 hover:text-[#E66C00]'
                        : 'text-white/90 hover:text-[#E66C00]'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            )
          })}
        </ul>

        {/* Right: Utility Icons + Primary CTA */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            aria-label="Search products and pages"
            onClick={() => setSearchOpen(true)}
            className={`inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-colors duration-200 hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 ${
              isLight
                ? 'text-[#3E6F3A] hover:text-[#E66C00] focus-visible:outline-[#E66C00]'
                : 'text-white hover:text-[#E66C00] focus-visible:outline-[#E66C00]'
            }`}
          >
            <svg
              className="h-[17px] w-[17px]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
          </button>

          <button
            type="button"
            aria-label={cartCount > 0 ? `Open bag (${cartCount} items)` : 'Open bag'}
            onClick={() => (onOpenCart ? onOpenCart() : handleSelect(NAV_ITEMS[1]))}
            className={`relative inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-colors duration-200 hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 ${
              isLight
                ? 'text-[#3E6F3A] hover:text-[#E66C00] focus-visible:outline-[#E66C00]'
                : 'text-white hover:text-[#E66C00] focus-visible:outline-[#E66C00]'
            }`}
          >
            <svg
              className="h-[17px] w-[17px]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="8" cy="21" r="1" />
              <circle cx="19" cy="21" r="1" />
              <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
            </svg>
            {cartCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full border border-[#E66C00]/35 bg-[#FFF2E2] px-1 text-[10px] font-bold leading-none text-[#3E6F3A] shadow-xs">
                {cartCount}
              </span>
            )}
          </button>

          {currentActiveId === 'corporate-wellness' ? (
            <a
              href="#corporate-proposal"
              onClick={() => setMobileMenuOpen(false)}
              className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#E66C00]/35 bg-[#FFF2E2] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#3E6F3A] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFE4C4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E66C00] sm:inline-flex xl:px-6 xl:text-[13px]"
            >
              <span>Enquire Now</span>
              <span aria-hidden="true">&rarr;</span>
            </a>
          ) : (
            <a
              href="/products"
              onClick={(e) => handleSelect(NAV_ITEMS[1], e)}
              className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#E66C00]/35 bg-[#FFF2E2] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#3E6F3A] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFE4C4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E66C00] sm:inline-flex xl:px-6 xl:text-[13px]"
            >
              <span>Shop Now</span>
              <span aria-hidden="true">&rarr;</span>
            </a>
          )}

          {/* Mobile & Tablet/iPad Hamburger Toggle */}
          <button
            type="button"
            className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3E6F3A] min-[1040px]:hidden ${
              isLight
                ? 'border-[#3E6F3A]/20 text-[#3E6F3A] hover:bg-[#3E6F3A]/5'
                : 'border-white/25 text-white hover:bg-white/10'
            }`}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-menu"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            <span className="flex h-3.5 w-4 flex-col justify-between" aria-hidden="true">
              <span
                className={`block h-0.5 w-full rounded bg-current transition-transform duration-200 ${
                  mobileMenuOpen ? 'translate-y-1.5 rotate-45' : ''
                }`}
              />
              <span
                className={`block h-0.5 w-full rounded bg-current transition-opacity duration-200 ${
                  mobileMenuOpen ? 'opacity-0' : ''
                }`}
              />
              <span
                className={`block h-0.5 w-full rounded bg-current transition-transform duration-200 ${
                  mobileMenuOpen ? '-translate-y-1.5 -rotate-45' : ''
                }`}
              />
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile & Tablet/iPad Right-Anchored Compact Navigation Drawer */}
      {mobileMenuOpen && (
        <>
          <div
            className="fixed inset-0 top-[74px] z-40 bg-black/25 backdrop-blur-[1px] sm:top-[82px] min-[1040px]:hidden"
            aria-hidden="true"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div
            id="mobile-navigation-menu"
            className="fixed right-0 top-[74px] z-50 w-1/2 min-w-[230px] max-w-[300px] rounded-bl-2xl border-b border-l border-white/15 bg-[#3E6F3A] px-4 py-4 shadow-2xl sm:top-[82px] min-[1040px]:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.filter((item) => item.id !== 'home').map((item) => {
                const isActive = currentActiveId === item.id
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={(e) => handleSelect(item, e)}
                      className={`block rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E66C00] ${
                        isActive
                          ? 'border-l-2 border-[#E66C00] bg-[#3E6F3A]/20 font-semibold text-[#E66C00]'
                          : 'text-white/90 hover:bg-white/10 hover:text-[#E66C00]'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                )
              })}
            </ul>
            <div className="mt-3 border-t border-white/10 pt-3 sm:hidden">
              {currentActiveId === 'corporate-wellness' ? (
                <a
                  href="#corporate-proposal"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex w-full items-center justify-center rounded-full border border-[#E66C00]/35 bg-[#FFF2E2] px-5 py-2.5 text-sm font-semibold text-[#3E6F3A] transition-colors hover:bg-[#FFE4C4]"
                >
                  Enquire Now &rarr;
                </a>
              ) : (
                <a
                  href="/products"
                  onClick={(e) => handleSelect(NAV_ITEMS[1], e)}
                  className="flex w-full items-center justify-center rounded-full border border-[#E66C00]/35 bg-[#FFF2E2] px-5 py-2.5 text-sm font-semibold text-[#3E6F3A] transition-colors hover:bg-[#FFE4C4]"
                >
                  Shop Now &rarr;
                </a>
              )}
            </div>
          </div>
        </>
      )}

      {searchOpen && (
        <Suspense fallback={null}>
          <SearchModal
            isOpen={searchOpen}
            onClose={() => setSearchOpen(false)}
            onNavigate={(item) => handleSelect(item)}
          />
        </Suspense>
      )}
    </header>
  )
}
