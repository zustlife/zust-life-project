import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { AboutUsPage } from './components/AboutUsPage'
import { AudienceSolutions } from './components/AudienceSolutions'
import { CartDrawer, type CartItem } from './components/CartDrawer'
import { CheckoutPage } from './components/CheckoutPage'
import { ClinicallyStudiedIngredients } from './components/ClinicallyStudiedIngredients'
import { ContactUsPage } from './components/ContactUsPage'
import { CorporateWellnessPage } from './components/CorporateWellnessPage'
import { CtaBanner } from './components/CtaBanner'
import { EverydayLife } from './components/EverydayLife'
import { Footer } from './components/Footer'
import { HealthcareProfessionalsPage } from './components/HealthcareProfessionalsPage'
import { HeroEditorial } from './components/HeroEditorial'
import { Navbar } from './components/Navbar'
import { OurPhilosophy } from './components/OurPhilosophy'
import { OurSciencePage } from './components/OurSciencePage'
import { PolicyPage, type PolicyPageId } from './components/PolicyPage'
import { PrecisionDeliveryFormats } from './components/PrecisionDeliveryFormats'
import { ProductsPage } from './components/ProductsPage'
import { TargetedNutrition } from './components/TargetedNutrition'
import { TrackOrderPage } from './components/TrackOrderPage'
import { NAV_ITEMS, type NavItem } from './components/navItems'

const EXTRA_PAGES: NavItem[] = [
  { id: 'checkout', label: 'Checkout', href: '/checkout' },
  { id: 'track-order', label: 'Track Order', href: '/track-order' },
  { id: 'faqs', label: 'FAQs', href: '/faqs' },
  { id: 'shipping-policy', label: 'Shipping & Delivery', href: '/shipping-policy' },
  { id: 'returns-policy', label: 'Returns & Refunds', href: '/returns-policy' },
  { id: 'privacy-policy', label: 'Privacy Policy', href: '/privacy-policy' },
  { id: 'terms-conditions', label: 'Terms & Conditions', href: '/terms-conditions' },
  { id: 'disclaimer', label: 'Disclaimer', href: '/disclaimer' },
]

const ALL_PAGES: NavItem[] = [...NAV_ITEMS, ...EXTRA_PAGES]

const PRODUCT_HASHES = new Set([
  'absorb',
  'gut-relief',
  'oralbiome',
  'sleepcalm',
  'screen-eye',
])

function getNavItemFromLocation(): NavItem {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  const byPath = ALL_PAGES.find((item) => item.href === path)
  if (byPath) return byPath

  const hash = window.location.hash.replace('#', '')
  if (PRODUCT_HASHES.has(hash)) {
    return NAV_ITEMS.find((item) => item.id === 'products') ?? NAV_ITEMS[0]
  }
  return ALL_PAGES.find((item) => item.id === hash) ?? NAV_ITEMS[0]
}

function App() {
  const [activeNav, setActiveNav] = useState<NavItem>(() => getNavItemFromLocation())
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const mainRef = useRef<HTMLElement | null>(null)
  const lenisRef = useRef<Lenis | null>(null)

  const handleAddToCart = (product: {
    id: string
    name: string
    format: string
    image: string
  }) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        )
      }
      return [...prev, { ...product, quantity: 1 }]
    })
    setIsCartOpen(true)
  }

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0),
    )
  }

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id))
  }

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.35,
    })
    lenisRef.current = lenis

    lenis.on('scroll', ScrollTrigger.update)

    const handleAnchorClick = (event: MouseEvent) => {
      const target = (event.target as HTMLElement | null)?.closest('a[href^="#"]')
      if (!target) return
      const href = target.getAttribute('href')
      if (!href || href.length <= 1) return
      const el = document.getElementById(href.slice(1))
      if (!el) return
      event.preventDefault()
      lenis.scrollTo(el, { offset: -84, duration: 1.05 })
    }
    document.addEventListener('click', handleAnchorClick)

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(updateLenis)
    gsap.ticker.lagSmoothing(0)

    return () => {
      document.removeEventListener('click', handleAnchorClick)
      gsap.ticker.remove(updateLenis)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  useEffect(() => {
    const hash = window.location.hash.replace('#', '')
    if (!PRODUCT_HASHES.has(hash)) {
      lenisRef.current?.scrollTo(0, { immediate: true })
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    }
    const id = window.setTimeout(() => {
      lenisRef.current?.resize()
      ScrollTrigger.refresh()
    }, 100)
    return () => window.clearTimeout(id)
  }, [activeNav.id])

  useEffect(() => {
    const main = mainRef.current
    if (!main) return

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -48px 0px' },
    )

    const registerSections = () => {
      const sections = Array.from(main.querySelectorAll<HTMLElement>('section'))
      sections.forEach((sec) => {
        const labelledBy = sec.getAttribute('aria-labelledby') ?? ''
        if (
          labelledBy === 'hero-editorial-heading' ||
          labelledBy === 'ingredients-heading' ||
          sec.hasAttribute('data-cw-reveal') ||
          sec.querySelector('[data-cw-reveal]')
        ) {
          return
        }
        if (!sec.classList.contains('zust-sec-reveal')) {
          sec.classList.add('zust-sec-reveal')
        }
        const rect = sec.getBoundingClientRect()
        if (rect.top <= window.innerHeight * 0.92) {
          sec.classList.add('is-visible')
        } else if (!sec.classList.contains('is-visible')) {
          io.observe(sec)
        }
      })
    }

    registerSections()
    const mo = new MutationObserver(() => registerSections())
    mo.observe(main, { childList: true, subtree: true })

    return () => {
      mo.disconnect()
      io.disconnect()
    }
  }, [activeNav.id])

  useEffect(() => {
    document.title =
      activeNav.id === 'home'
        ? 'ZUSTLife — Smarter Nutrition. Better Health.'
        : `${activeNav.label} | ZUSTLife`
  }, [activeNav.id, activeNav.label])

  useEffect(() => {
    const handleLocationChange = () => {
      const rawHash = window.location.hash.replace('#', '')
      const isTopNavHash = ALL_PAGES.some((item) => item.id === rawHash)

      if (PRODUCT_HASHES.has(rawHash) || isTopNavHash) {
        const next = isTopNavHash
          ? (ALL_PAGES.find((item) => item.id === rawHash) ?? NAV_ITEMS[0])
          : (NAV_ITEMS.find((item) => item.id === 'products') ?? NAV_ITEMS[0])
        setActiveNav(next)
        const nextUrl = PRODUCT_HASHES.has(rawHash) ? `${next.href}#${rawHash}` : next.href
        if (window.location.pathname + window.location.hash !== nextUrl) {
          window.history.replaceState({}, '', nextUrl)
        }
        if (PRODUCT_HASHES.has(rawHash)) {
          window.setTimeout(() => {
            document.getElementById(rawHash)?.scrollIntoView({ behavior: 'smooth' })
          }, 80)
        } else {
          lenisRef.current?.scrollTo(0, { immediate: true })
          window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
        }
        return
      }

      if (rawHash) {
        const inPageTarget = document.getElementById(rawHash)
        if (inPageTarget) {
          inPageTarget.scrollIntoView({ behavior: 'smooth' })
          return
        }
      }

      setActiveNav(getNavItemFromLocation())
      lenisRef.current?.scrollTo(0, { immediate: true })
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    }
    window.addEventListener('hashchange', handleLocationChange)
    window.addEventListener('popstate', handleLocationChange)
    return () => {
      window.removeEventListener('hashchange', handleLocationChange)
      window.removeEventListener('popstate', handleLocationChange)
    }
  }, [])

  const handleNavigate = (item: NavItem) => {
    setActiveNav(item)
    if (window.location.pathname !== item.href || window.location.hash) {
      window.history.pushState({}, '', item.href)
    }
    lenisRef.current?.scrollTo(0, { immediate: true })
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }

  const handleNavigateToSection = (sectionId: string) => {
    const targetItem = ALL_PAGES.find((item) => item.id === sectionId) ?? NAV_ITEMS[0]
    handleNavigate(targetItem)
  }

  const renderPage = () => {
    switch (activeNav.id) {
      case 'products':
        return <ProductsPage onAddToCart={handleAddToCart} />
      case 'our-science':
        return <OurSciencePage onNavigateToSection={handleNavigateToSection} />
      case 'corporate-wellness':
        return <CorporateWellnessPage />
      case 'healthcare-professionals':
        return <HealthcareProfessionalsPage />
      case 'about-us':
        return <AboutUsPage onNavigateToSection={handleNavigateToSection} />
      case 'contact-us':
        return <ContactUsPage onNavigateToSection={handleNavigateToSection} />
      case 'checkout':
        return (
          <CheckoutPage
            items={cartItems}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onClearCart={() => setCartItems([])}
            onBrowseProducts={() => handleNavigateToSection('products')}
            onTrackOrder={() => handleNavigateToSection('track-order')}
          />
        )
      case 'track-order':
        return (
          <TrackOrderPage
            onBrowseProducts={() => handleNavigateToSection('products')}
            onContactSupport={() => handleNavigateToSection('contact-us')}
          />
        )
      case 'faqs':
      case 'shipping-policy':
      case 'returns-policy':
      case 'privacy-policy':
      case 'terms-conditions':
      case 'disclaimer':
        return (
          <PolicyPage
            pageId={activeNav.id as PolicyPageId}
            onContactSupport={() => handleNavigateToSection('contact-us')}
            onBrowseProducts={() => handleNavigateToSection('products')}
          />
        )
      default:
        return (
          <>
            <HeroEditorial onNavigateToSection={handleNavigateToSection} />
            <TargetedNutrition onAddToCart={handleAddToCart} />
            <OurPhilosophy />
            <ClinicallyStudiedIngredients />
            <PrecisionDeliveryFormats />
            <EverydayLife />
            <AudienceSolutions />
            <CtaBanner />
          </>
        )
    }
  }

  return (
    <div className="flex min-h-[100svh] flex-col bg-[#F7F3E9] text-[#3E6F3A]">
      <main ref={mainRef} className="relative flex flex-1 flex-col">
        <Navbar
          activeId={activeNav.id}
          onNavigate={handleNavigate}
          theme="light"
          cartCount={cartCount}
          onOpenCart={() => setIsCartOpen(true)}
        />
        {renderPage()}
      </main>
      <Footer />
      {isCartOpen && (
        <CartDrawer
          isOpen={isCartOpen}
          items={cartItems}
          onClose={() => setIsCartOpen(false)}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onClearCart={() => setCartItems([])}
          onBrowseProducts={() => handleNavigateToSection('products')}
          onProceedToCheckout={() => handleNavigateToSection('checkout')}
        />
      )}
    </div>
  )
}

export default App
