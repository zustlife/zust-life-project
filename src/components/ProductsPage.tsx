import { useEffect, useRef, useState } from 'react'
import { EyebrowBadge } from './EyebrowBadge'

interface ProductDetail {
  id: string
  name: string
  featuredTitle: string
  shortTagline: string
  featuredLead: string
  featuredDescription: string
  fourBenefits: string[]
  format: 'Sachet' | 'Lozenge' | 'Oral Strip'
  focus: string
  timing: string
  summary: string
  benefits: string[]
  image: string
  imageAlt: string
}

const PRODUCTS: ProductDetail[] = [
  {
    id: 'absorb',
    name: 'ABSORB®',
    featuredTitle: 'ZUST ABSORB™',
    shortTagline: 'Intestinal Barrier + Mucosal + Absorption Support',
    featuredLead: 'A strong foundation for better nutrition.',
    featuredDescription:
      'A healthy gut does more than digest food. The intestinal barrier, mucosal environment and digestive ecosystem play a vital role in maintaining normal gut function and nutrient absorption. ZUST ABSORB™ is a targeted nutritional formulation designed to support these key aspects of digestive health.',
    fourBenefits: [
      'Supports Gut Barrier Function',
      'Maintains Mucosal Health',
      'Supports Nutrient Absorption',
      'Promotes a Healthy Gut Environment',
    ],
    format: 'Sachet',
    focus: 'Gut Barrier & Nutrient Uptake',
    timing: '1 sachet daily with water before or with a meal',
    summary:
      'Formulated in a convenient daily sachet to support intestinal barrier integrity, mucosal health, and optimal nutrient absorption.',
    benefits: [
      'Intestinal Barrier Support',
      'Mucosal Health',
      'Nutrient Absorption Support',
    ],
    image: '/PRODUCTS/cards/absorb.png',
    imageAlt: 'ZUSTLife ABSORB® box and sachet with blueberries and orange slices',
  },
  {
    id: 'gut-relief',
    name: 'GUT RELIEF®',
    featuredTitle: 'ZUST GUT RELIEF™',
    shortTagline: 'Constipation + Gas + Bloating - Triple Action',
    featuredLead: 'Gentle daily comfort and digestive regularity.',
    featuredDescription:
      'Occasional bloating, gas, and irregularity can disrupt everyday comfort. ZUST GUT RELIEF™ combines prebiotic fibers and soothing botanicals in a convenient daily sachet to support smooth motility and digestive ease.',
    fourBenefits: [
      'Supports Regular Bowel Movement',
      'Helps Reduce Gas & Bloating',
      'Nourishes Beneficial Gut Flora',
      'Promotes Everyday Digestive Comfort',
    ],
    format: 'Sachet',
    focus: 'Digestive Comfort & Regularity',
    timing: '1 sachet daily mixed in cool or room-temperature water',
    summary:
      'A gentle, evidence-led digestive blend designed for daily regularity and relief from occasional gas and bloating.',
    benefits: [
      'Supports Regular Bowel Movement',
      'Helps Reduce Gas & Bloating',
      'Digestive Comfort',
    ],
    image: '/PRODUCTS/cards/gut-relief.png',
    imageAlt: 'ZUSTLife GUT RELIEF® box and sachet with mint and ginger root',
  },
  {
    id: 'oralbiome',
    name: 'ORALBIOME®',
    featuredTitle: 'ZUST ORALBIOME™',
    shortTagline: 'Oral Microbiome Restoration',
    featuredLead: 'Targeted care where digestion begins.',
    featuredDescription:
      'A balanced oral microbiome is essential for long-term teeth, gum, and breath health. ZUST ORALBIOME™ uses a slow-dissolving lozenge for prolonged contact in the oral cavity.',
    fourBenefits: [
      'Supports Oral Microbiome Restoration',
      'Promotes Teeth & Gum Health',
      'Helps Maintain Fresh Breath',
      'Encourages Oral Health Balance',
    ],
    format: 'Lozenge',
    focus: 'Oral Microbiome & Freshness',
    timing: 'Dissolve 1 lozenge slowly in the mouth after brushing',
    summary:
      'Slow-dissolving probiotic lozenges crafted for prolonged oral cavity contact to support teeth, gums, and fresh breath.',
    benefits: [
      'Oral Microbiome Restoration',
      'Teeth & Gum Support',
      'Fresh Breath',
      'Oral Health Balance',
    ],
    image: '/PRODUCTS/cards/oralbiome.png',
    imageAlt: 'ZUSTLife ORALBIOME® box and lozenges with fresh mint leaves',
  },
  {
    id: 'sleepcalm',
    name: 'SLEEPCALM®',
    featuredTitle: 'ZUST SLEEPCALM™',
    shortTagline: 'Sleep Maintenance + Calm Mind',
    featuredLead: 'Restful nights without morning grogginess.',
    featuredDescription:
      'Quality sleep restores cognitive clarity and daily resilience. ZUST SLEEPCALM™ delivers L-Theanine and calming botanicals in a fast-dissolving, water-free oral strip before bedtime.',
    fourBenefits: [
      'Supports Sleep Maintenance',
      'Promotes Evening Relaxation',
      'Calms an Overactive Mind',
      'Fast-Dissolving, Water-Free Format',
    ],
    format: 'Oral Strip',
    focus: 'Restful Sleep & Calm Mind',
    timing: 'Place 1 strip on tongue 20–30 minutes before bedtime',
    summary:
      'Fast-dissolving, water-free oral strips formulated with L-Theanine and calming botanicals to promote relaxation and restful sleep.',
    benefits: [
      'Sleep Maintenance',
      'Relaxation Support',
      'Calm Mind',
    ],
    image: '/PRODUCTS/cards/sleepcalm.png',
    imageAlt: 'ZUSTLife SLEEPCALM® box and purple oral strip with lavender',
  },
  {
    id: 'screen-eye',
    name: 'SCREEN EYE®',
    featuredTitle: 'ZUST SCREEN EYE™',
    shortTagline: 'Advanced Digital Eye Nutrition',
    featuredLead: 'Built for screen-intensive modern days.',
    featuredDescription:
      'Hours of digital screen exposure strain macular pigments and tear-film comfort. ZUST SCREEN EYE™ pairs Lutein, Zeaxanthin, Astaxanthin, and Maqui Berry in a portable daily oral strip.',
    fourBenefits: [
      'Advanced Digital Eye Nutrition',
      'Helps Reduce Eye Fatigue',
      'Supports Healthy Tear Film',
      'Nourishes Macular Health',
    ],
    format: 'Oral Strip',
    focus: 'Digital Eye & Tear-Film Care',
    timing: '1 fast-dissolving strip daily during screen-intensive hours',
    summary:
      'Targeted macular carotenoids, Astaxanthin, and Maqui Berry in an on-the-go oral strip for screen-intensive days and visual comfort.',
    benefits: [
      'Advanced Digital Eye Nutrition',
      'Reduces Eye Fatigue',
      'Supports Tear Film',
      'Macular Health',
    ],
    image: '/PRODUCTS/cards/screen-eye.png',
    imageAlt: 'ZUSTLife SCREEN EYE® box and green oral strip with bilberries',
  },
]

const KEY_BENEFITS = [
  {
    id: 'intestinal-barrier',
    num: 1,
    title: 'Intestinal Barrier Support',
    description:
      'Helps maintain the nutritional environment for normal intestinal barrier function.',
    label: 'Intestinal Barrier',
  },
  {
    id: 'mucosal-layer',
    num: 2,
    title: 'Mucosal Health',
    description: 'Supports a healthy intestinal mucosal environment.',
    label: 'Mucosal Layer',
  },
  {
    id: 'nutrient-absorption',
    num: 3,
    title: 'Nutrient Absorption',
    description:
      'Designed to support normal digestion and nutrient absorption processes.',
    label: 'Nutrient Absorption',
  },
  {
    id: 'digestive-environment',
    num: 4,
    title: 'Gut Ecosystem Support',
    description:
      'Supports a balanced digestive environment for overall gut health.',
    label: 'Digestive Environment',
  },
] as const

export interface ProductsPageProps {
  onAddToCart?: (product: { id: string; name: string; format: string; image: string }) => void
}

export function ProductsPage({ onAddToCart }: ProductsPageProps) {
  const [activeQuickId, setActiveQuickId] = useState<string>(() => {
    const hash = window.location.hash.replace('#', '')
    return PRODUCTS.some((p) => p.id === hash) ? hash : PRODUCTS[0].id
  })
  const [activeBenefitId, setActiveBenefitId] = useState<string>(KEY_BENEFITS[0].id)
  const [addedProduct, setAddedProduct] = useState<string | null>(null)
  const [isBenefitsVisible, setIsBenefitsVisible] = useState(true)
  const rootRef = useRef<HTMLDivElement | null>(null)
  const benefitsSectionRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const targets = Array.from(root.querySelectorAll<HTMLElement>('[data-cw-reveal]'))
    if (targets.length === 0) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    )

    targets.forEach((el) => {
      if (!el.classList.contains('is-visible')) {
        observer.observe(el)
      }
    })
    return () => observer.disconnect()
  }, [activeQuickId])

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace('#', '')
      if (PRODUCTS.some((p) => p.id === hash)) {
        setActiveQuickId(hash)
      }
    }
    window.addEventListener('hashchange', syncFromHash)
    return () => window.removeEventListener('hashchange', syncFromHash)
  }, [])

  useEffect(() => {
    const target = benefitsSectionRef.current
    if (!target || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsBenefitsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.05 }
    )
    observer.observe(target)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!addedProduct) return
    const timer = window.setTimeout(() => setAddedProduct(null), 3200)
    return () => window.clearTimeout(timer)
  }, [addedProduct])

  const featuredProduct =
    PRODUCTS.find((product) => product.id === activeQuickId) ?? PRODUCTS[0]

  const handleBuyNow = (product: ProductDetail) => {
    onAddToCart?.({
      id: product.id,
      name: product.name,
      format: product.format,
      image: product.image,
    })
    setAddedProduct(product.name)
  }

  return (
    <div ref={rootRef} className="flex flex-col bg-[#F7F3E9] text-[#3E6F3A]">
      {/* Products Hero + Attached 5-Product Strip (Combined Above-the-Fold Hero Height) */}
      <div className="flex min-h-[450px] w-full flex-col justify-between overflow-hidden bg-[#F7F3E9] sm:min-h-[470px] md:min-h-[490px] min-[1040px]:h-[calc(100svh_-_82px)] min-[1040px]:min-h-[580px]">
        {/* Products Hero Banner */}
        <section
          aria-labelledby="products-hero-heading"
          className="relative flex flex-1 flex-col justify-center overflow-hidden bg-[#F7F3E9]"
        >
        {/* Sunlit Botanical & Zen Stones Background */}
        <img
          src="/images/products-hero-bg.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right"
        />
        {/* Soft readability veil on left side */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F7F3E9]/95 via-[#F7F3E9]/80 to-[#F7F3E9]/45 sm:via-[#F7F3E9]/45 sm:to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto flex w-full max-w-[1500px] flex-1 flex-col justify-center gap-6 px-4 py-10 sm:px-6 sm:py-12 md:flex-row md:items-center md:justify-between lg:px-8 lg:py-10 xl:py-12">
          {/* Left Copy */}
          <div className="max-w-xl">
            <div className="animate-fade-up">
              <EyebrowBadge>OUR PRODUCTS</EyebrowBadge>
            </div>

            <h1
              id="products-hero-heading"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              className="mt-2.5 text-3xl font-semibold leading-[1.1] tracking-tight text-[#3E6F3A] sm:text-4xl lg:text-[3.1rem]"
            >
              <span className="animate-fade-up-delay-1 block">Targeted Nutrition</span>
              <span className="animate-fade-up-delay-2 block">for Real Health Needs</span>
            </h1>

            <p className="animate-fade-up-delay-3 mt-4 max-w-md text-sm font-medium leading-relaxed text-[#3E6F3A]/90 sm:text-base">
              Science-backed ingredients. Precision formulations.
              <span className="block">Purpose-designed delivery formats.</span>
            </p>
          </div>

          {/* Right-Center Tilted Editorial Callout (One-by-One Handwrite Reveal) */}
          <div className="hidden md:mr-8 md:flex md:flex-col md:items-start lg:mr-64 xl:mr-96">
            <div className="-rotate-6 select-none">
              <p
                style={{ fontFamily: "'Dancing Script', cursive" }}
                className="text-2xl font-semibold leading-[1.06] tracking-normal text-[#3E6F3A]/80 lg:text-[2.05rem]"
              >
                <span className="zust-handwrite-line block" style={{ animationDelay: '0.65s' }}>
                  Different
                </span>
                <span className="zust-handwrite-line block pl-2" style={{ animationDelay: '0.85s' }}>
                  Needs.
                </span>
                <span className="zust-handwrite-line block" style={{ animationDelay: '1.05s' }}>
                  Different
                </span>
                <span className="zust-handwrite-line block pl-2" style={{ animationDelay: '1.25s' }}>
                  Nutrition.
                </span>
              </p>
              <svg
                className="mt-1 h-4 w-36 text-[#D99B26]"
                viewBox="0 0 160 18"
                fill="none"
                aria-hidden="true"
              >
                <path
                  className="zust-handwrite-underline"
                  d="M4 14C46 4 108 2 156 6"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* 5-Product Single Attached Strip */}
      <section
        aria-label="Quick product selector"
        className="w-full bg-[#F7F3E9]"
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <p className="pt-2 text-[11px] font-medium text-[#5B6B73] lg:hidden">
            Swipe to explore all 5 products &rarr;
          </p>
          <div data-cw-reveal="" className="flex snap-x snap-mandatory gap-2.5 overflow-x-auto py-2 lg:grid lg:grid-cols-5 lg:overflow-visible">
            {PRODUCTS.map((product) => {
              const isSelected = activeQuickId === product.id
              return (
                <button
                  key={product.id}
                  id={product.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => {
                    setActiveQuickId(product.id)
                  }}
                  className={`group flex h-full min-w-[230px] shrink-0 snap-start cursor-pointer items-center gap-3 rounded-xl px-3 py-2 text-left transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3E6F3A] lg:min-w-0 ${
                    isSelected
                      ? 'border border-[#3E6F3A]/55 bg-white shadow-sm ring-1 ring-[#3E6F3A]/20'
                      : 'border border-transparent bg-white/40 hover:border-[#3E6F3A]/15 hover:bg-white/80'
                  }`}
                >
                  <img
                    src={product.image}
                    alt={product.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-16 w-20 shrink-0 rounded-lg border border-[#3E6F3A]/10 bg-white object-cover object-center transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#3E6F3A]">
                        ZUST
                      </span>
                      {isSelected && (
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-[#3E6F3A]"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <span className="block truncate text-[13px] font-extrabold uppercase tracking-tight text-[#3E6F3A]">
                      {product.name}
                    </span>
                    <span className="mt-0.5 line-clamp-2 block text-[11px] leading-tight text-[#5B6B73]">
                      {product.shortTagline}
                    </span>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </section>
      </div>

      {/* Featured Product Split Banner */}
      {(() => {
        const isImageRight = PRODUCTS.findIndex((p) => p.id === featuredProduct.id) % 2 === 1
        return (
          <section
            aria-labelledby="featured-product-heading"
            className="relative w-full overflow-hidden border-t border-[#3E6F3A]/10 bg-[#3E6F3A] text-white"
          >
            {/* Full-Bleed Product Image (Alternates Left / Right) with Seamless Logo-Green Blend */}
            <div
              data-cw-reveal={isImageRight ? 'right' : 'left'}
              className={`relative h-56 w-full sm:h-68 lg:absolute lg:inset-y-0 lg:h-full lg:w-[54%] ${
                isImageRight ? 'lg:right-0' : 'lg:left-0'
              }`}
            >
              <img
                src={featuredProduct.image}
                alt={featuredProduct.imageAlt}
                className="h-full w-full object-cover object-center"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,transparent_58%,rgba(62,111,58,0.45)_76%,#3E6F3A_100%)] lg:hidden"
                aria-hidden="true"
              />
              <div
                className={`pointer-events-none absolute inset-0 hidden lg:block ${
                  isImageRight
                    ? 'bg-[linear-gradient(to_left,transparent_58%,rgba(62,111,58,0.28)_72%,rgba(62,111,58,0.78)_86%,#3E6F3A_96%,#3E6F3A_100%)]'
                    : 'bg-[linear-gradient(to_right,transparent_58%,rgba(62,111,58,0.28)_72%,rgba(62,111,58,0.78)_86%,#3E6F3A_96%,#3E6F3A_100%)]'
                }`}
                aria-hidden="true"
              />
            </div>

            {/* Logo-Green Editorial Content */}
            <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
              <div
                data-cw-reveal={isImageRight ? 'left' : 'right'}
                className={`flex flex-col items-start justify-center py-6 sm:py-7 lg:w-[50%] lg:py-8 ${
                  isImageRight ? 'lg:mr-auto lg:pr-6' : 'lg:ml-auto lg:pl-6'
                }`}
              >
                <EyebrowBadge hero>
                  Featured Product: {featuredProduct.featuredTitle}
                </EyebrowBadge>

                <h2
                  id="featured-product-heading"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl lg:text-[2.35rem]"
                >
                  {featuredProduct.featuredTitle}
                </h2>

                <p className="mt-1 text-sm font-semibold text-white sm:text-base">
                  {featuredProduct.shortTagline}
                </p>

                <p
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  className="mt-0.5 text-base italic font-medium text-[#FFF2E2] sm:text-lg"
                >
                  {featuredProduct.featuredLead}
                </p>

                <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-white/95 sm:text-[15px]">
                  {featuredProduct.featuredDescription}
                </p>

                {/* Four Key Product Benefits */}
                <div className="mt-4 w-full">
                  <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/90">
                    Four Key Product Benefits
                  </h3>
                  <ol className="mt-2 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
                    {featuredProduct.fourBenefits.map((benefit, index) => (
                      <li
                        key={benefit}
                        className="flex items-center gap-2.5 text-[13px] font-medium text-white sm:text-sm"
                      >
                        <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-white/55 bg-white/10 text-[10px] font-bold text-white">
                          {index + 1}
                        </span>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* CTAs: Clear Primary vs Secondary Hierarchy */}
                <div className="mt-5 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => handleBuyNow(featuredProduct)}
                    className="group inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#E66C00]/35 bg-[#FFF2E2] px-7 py-3 text-sm font-bold tracking-wide text-[#3E6F3A] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFE4C4]"
                  >
                    <span>Buy Now</span>
                    <span
                      className="transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    >
                      &rarr;
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </section>
        )
      })()}

      {/* Key Benefits & Medical Illustration (Editorial Split Layout) */}
      <section
        ref={benefitsSectionRef}
        aria-labelledby="key-benefits-heading"
        className="relative w-full overflow-hidden bg-[#F8F7ED] py-6 text-[#3E6F3A] sm:py-8 lg:py-9"
      >
        {/* Top-Right Soft Sage Organic Accent */}
        <svg
          className="pointer-events-none absolute -right-4 -top-4 h-64 w-64 text-[#9DC08E]/30"
          viewBox="0 0 260 260"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M120 0C140 75 185 115 260 135V0H120Z" />
        </svg>

        {/* Bottom-Left Soft Botanical Leaf Illustration */}
        <svg
          className="pointer-events-none absolute -bottom-3 -left-3 h-48 w-48 text-[#8BA97A]/45"
          viewBox="0 0 200 200"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          aria-hidden="true"
        >
          <path d="M16 184C42 130 82 88 144 42" />
          <path d="M56 144c-22-16-24-40-8-58 22 14 26 38 8 58Z" fill="currentColor" fillOpacity="0.45" />
          <path d="M88 110c-18-18-18-40 0-56 18 16 18 38 0 56Z" fill="currentColor" fillOpacity="0.45" />
          <path d="M74 132c24-10 46-4 58 18-24 10-46 4-58-18Z" fill="currentColor" fillOpacity="0.45" />
          <path d="M108 96c24-8 44 0 54 20-24 8-44 0-54-20Z" fill="currentColor" fillOpacity="0.45" />
        </svg>

        {/* Bottom-Right Layered Organic Flowing Sage-Green Waves */}
        <svg
          className="pointer-events-none absolute bottom-0 right-0 h-52 w-[480px]"
          viewBox="0 0 480 210"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M480 48C370 72 300 138 190 156C105 170 52 190 0 210H480V48Z"
            fill="#C7DBBA"
            fillOpacity="0.45"
          />
          <path
            d="M480 86C395 104 330 152 240 176C180 192 145 202 110 210H480V86Z"
            fill="#5E8758"
            fillOpacity="0.85"
          />
        </svg>

        <div
          className={`relative z-10 mx-auto max-w-[1400px] px-4 transition-all duration-700 ease-out motion-reduce:transition-none sm:px-6 lg:px-8 ${
            isBenefitsVisible ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
          }`}
        >
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-12">
            {/* Left Column (~46%): Badge, Serif Heading, 4 Cards */}
            <div className="flex min-w-0 flex-col items-start lg:w-[46%]">
              {/* Top Pill Badge + Prev/Next Product Arrows */}
              <div className="flex w-full items-center justify-between gap-2">
                <span className="inline-flex min-w-0 items-center gap-2 rounded-full border border-[#81A674]/60 bg-gradient-to-r from-[#DFECD0] to-[#CDE0BA] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-[#3E6F3A] sm:px-3.5 sm:text-[11px] sm:tracking-[0.18em]">
                  <svg
                    className="h-3.5 w-3.5 shrink-0 text-[#3E6F3A]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                    <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
                  </svg>
                  <span className="truncate">KEY BENEFITS · {featuredProduct.featuredTitle}</span>
                </span>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous product benefits"
                    onClick={() => {
                      const idx = PRODUCTS.findIndex((p) => p.id === featuredProduct.id)
                      const prevIdx = (idx - 1 + PRODUCTS.length) % PRODUCTS.length
                      setActiveQuickId(PRODUCTS[prevIdx].id)
                    }}
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#3E6F3A]/20 bg-white text-xs font-bold text-[#3E6F3A] shadow-2xs transition-colors hover:border-[#3E6F3A] hover:bg-[#3E6F3A] hover:text-white"
                  >
                    &larr;
                  </button>
                  <button
                    type="button"
                    aria-label="Next product benefits"
                    onClick={() => {
                      const idx = PRODUCTS.findIndex((p) => p.id === featuredProduct.id)
                      const nextIdx = (idx + 1) % PRODUCTS.length
                      setActiveQuickId(PRODUCTS[nextIdx].id)
                    }}
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#3E6F3A]/20 bg-white text-xs font-bold text-[#3E6F3A] shadow-2xs transition-colors hover:border-[#3E6F3A] hover:bg-[#3E6F3A] hover:text-white"
                  >
                    &rarr;
                  </button>
                </div>
              </div>

              {/* Main Serif Heading */}
              <h2
                id="key-benefits-heading"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                className={`mt-2.5 font-semibold leading-[1.14] tracking-tight text-[#3E6F3A] ${
                  featuredProduct.id === 'absorb'
                    ? 'text-2xl sm:text-3xl lg:text-[2rem] xl:text-[2.35rem]'
                    : 'text-2xl sm:text-3xl lg:text-[1.9rem] xl:text-[2.15rem]'
                }`}
              >
                {featuredProduct.id === 'absorb' ? (
                  <>
                    More Than Digestion.
                    <span className="mt-1 block xl:whitespace-nowrap">
                      A Healthier Gut Environment.
                    </span>
                  </>
                ) : (
                  <>
                    {featuredProduct.focus}.
                    <span className="mt-1.5 block font-sans text-sm font-medium leading-snug tracking-normal text-[#4A5249] sm:text-base">
                      {featuredProduct.featuredLead}
                    </span>
                  </>
                )}
              </h2>

              {/* Subtle Curved Sage-Green Underline */}
              <svg
                className="mt-2 h-2.5 w-40 text-[#3E6F3A]/75"
                viewBox="0 0 180 14"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 10C48 2 118 2 178 9"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>

              {/* Four Stacked Rounded Benefit Cards */}
              <div className="mt-4 flex w-full flex-col gap-2.5">
                {(featuredProduct.id === 'absorb'
                  ? KEY_BENEFITS
                  : featuredProduct.fourBenefits.map((title, idx) => ({
                      id: `${featuredProduct.id}-benefit-${idx}`,
                      num: idx + 1,
                      title,
                      description:
                        idx === 0
                          ? featuredProduct.summary
                          : featuredProduct.featuredDescription,
                    }))
                ).map((item, idx) => {
                  const isActive = activeBenefitId === item.id

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveBenefitId(item.id)}
                      onMouseEnter={() => setActiveBenefitId(item.id)}
                      className={`group flex w-full cursor-pointer items-center gap-3 rounded-[20px] px-4 py-3 text-left transition-all duration-250 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3E6F3A] ${
                        isActive
                          ? 'border border-[#3E6F3A]/25 bg-[#E9F0EA] shadow-[0_8px_22px_rgba(6,76,53,0.08)]'
                          : 'border border-[#3E6F3A]/10 bg-white/95 shadow-[0_4px_16px_rgba(6,76,53,0.04)] hover:border-[#3E6F3A]/20 hover:bg-white hover:shadow-[0_8px_20px_rgba(6,76,53,0.07)]'
                      }`}
                    >
                      {/* Circular Icon */}
                      <span
                        className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${
                          isActive
                            ? 'bg-[#3E6F3A] text-white'
                            : 'bg-[#EDF4EE] text-[#3E6F3A]'
                        }`}
                        aria-hidden="true"
                      >
                        {idx === 0 && (
                          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 3 4 6.5v5.8c0 4.6 3.4 8.4 8 9.7 4.6-1.3 8-5.1 8-9.7V6.5L12 3Z" />
                            <path d="M12 9v6" />
                            <path d="M9 12h6" />
                          </svg>
                        )}
                        {idx === 1 && (
                          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M8 5c-2.5 0-4 1.6-4 3.5S5.5 12 8 12h8c2.5 0 4 1.5 4 3.5S18.5 19 16 19H9" />
                            <path d="M9 19v2" />
                            <path d="M8 5h7" />
                          </svg>
                        )}
                        {idx === 2 && (
                          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 3 4 6.5v5.8c0 4.6 3.4 8.4 8 9.7 4.6-1.3 8-5.1 8-9.7V6.5L12 3Z" />
                            <path d="M9.5 10.5c0-1.1.9-2 2-2h1c1.1 0 2 .9 2 2s-.9 2-2 2h-1c-1.1 0-2 .9-2 2s.9 2 2 2h1" />
                          </svg>
                        )}
                        {idx >= 3 && (
                          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="m6 12 4 4 8-8" />
                          </svg>
                        )}
                      </span>

                      {/* Thin Vertical Sage-Green Separator */}
                      <span className="h-7 w-px shrink-0 bg-[#3E6F3A]/25" aria-hidden="true" />

                      {/* Text Content */}
                      <div className="min-w-0 flex-1">
                        <h3
                          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                          className="text-[15px] font-bold leading-snug text-[#3E6F3A]"
                        >
                          {item.title}
                        </h3>
                        <p className="mt-0.5 text-[12.5px] leading-snug text-[#4A5249]">
                          {item.description}
                        </p>
                      </div>

                      {/* Right Circular Arrow Icon */}
                      <span
                        className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#3E6F3A]/15 bg-[#F8F7ED] text-[11px] font-semibold text-[#3E6F3A] transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      >
                        &rarr;
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Right Column (~54%): Key Benefits Illustration */}
            <div className="lg:w-[54%]">
              <div
                className={`mx-auto max-w-[500px] overflow-hidden rounded-[32px] border-4 border-white/95 bg-white shadow-[0_24px_60px_rgba(6,76,53,0.18)] transition-all duration-700 ease-out motion-reduce:transition-none sm:rounded-[40px] lg:max-w-[530px] lg:[transform:perspective(1200px)_rotateY(-4deg)_rotateZ(0.6deg)] lg:hover:[transform:perspective(1200px)_rotateY(0deg)_rotateZ(0deg)] ${
                  isBenefitsVisible ? 'scale-100 opacity-100' : 'scale-[0.985] opacity-0'
                }`}
              >
                <img
                  src={
                    featuredProduct.id === 'absorb'
                      ? '/images/KEY%20BENEFITS/cards/absorb.png'
                      : featuredProduct.id === 'gut-relief'
                        ? '/images/KEY%20BENEFITS/cards/gut-relief.png'
                        : featuredProduct.id === 'oralbiome'
                          ? '/images/KEY%20BENEFITS/cards/oralbiome.png'
                          : featuredProduct.id === 'sleepcalm'
                            ? '/images/KEY%20BENEFITS/cards/sleepcalm.png'
                            : '/images/KEY%20BENEFITS/cards/screen-eye.png'
                  }
                  alt={`${featuredProduct.featuredTitle} key health benefits illustration`}
                  className="block aspect-[6/5] w-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How to Use + Why Selected Product Split Band */}
      <section
        aria-label={`How to use and Why ${featuredProduct.featuredTitle}`}
        className="w-full bg-[#3E6F3A] py-10 text-white sm:py-12"
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-0">
            {/* Left: HOW TO USE */}
            <div data-cw-reveal="left" className="lg:col-span-5 lg:pr-10">
              <EyebrowBadge hero>
                HOW TO USE · {featuredProduct.name}
              </EyebrowBadge>

              <div className="mt-4 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-6">
                <div className="flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white p-1.5 shadow-sm sm:h-32 sm:w-32">
                  <img
                    src="/images/image%20copy%209.png"
                    alt={`${featuredProduct.name} daily ${featuredProduct.format.toLowerCase()} usage`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain"
                  />
                </div>

                <div>
                  <h2 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                    1 Daily {featuredProduct.format}
                  </h2>
                  <p className="mt-2 max-w-sm text-[13px] leading-relaxed text-[#E8EFE8] sm:text-sm">
                    {featuredProduct.timing}. Best taken as part of your daily routine or as
                    directed by a healthcare professional.
                  </p>
                </div>
              </div>
            </div>

            {/* Right: WHY SELECTED PRODUCT with Vertical Divider */}
            <div data-cw-reveal="right" className="border-t border-white/15 pt-8 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <EyebrowBadge hero>
                WHY {featuredProduct.featuredTitle}
              </EyebrowBadge>

              <div className="mt-4 grid grid-cols-2 gap-6 sm:grid-cols-4">
                <div className="group flex flex-col items-center text-center">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/45 text-white transition-colors duration-200 group-hover:border-[#E8EFE8] group-hover:bg-white/10">
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
                    </svg>
                  </span>
                  <span className="mt-2.5 text-[13px] font-medium leading-snug text-white">
                    Clinically
                    <span className="block">Studied Ingredients</span>
                  </span>
                </div>

                <div className="group flex flex-col items-center text-center">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/45 text-white transition-colors duration-200 group-hover:border-[#E8EFE8] group-hover:bg-white/10">
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="12" cy="12" r="9" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="12" cy="12" r="1" fill="currentColor" />
                    </svg>
                  </span>
                  <span className="mt-2.5 text-[13px] font-medium leading-snug text-white">
                    Evidence-Led
                    <span className="block">Formulation</span>
                  </span>
                </div>

                <div className="group flex flex-col items-center text-center">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/45 text-white transition-colors duration-200 group-hover:border-[#E8EFE8] group-hover:bg-white/10">
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M9 3h6" />
                      <path d="M10 3v6.2l-4.6 7.8A2 2 0 0 0 7.1 20h9.8a2 2 0 0 0 1.7-3L14 9.2V3" />
                      <path d="M8.5 14h7" />
                    </svg>
                  </span>
                  <span className="mt-2.5 text-[13px] font-medium leading-snug text-white">
                    Optimal
                    <span className="block">Ingredient Doses</span>
                  </span>
                </div>

                <div className="group flex flex-col items-center text-center">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/45 text-white transition-colors duration-200 group-hover:border-[#E8EFE8] group-hover:bg-white/10">
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="6" y="3" width="12" height="18" rx="2" />
                      <path d="M9 8h6" />
                    </svg>
                  </span>
                  <span className="mt-2.5 text-[13px] font-medium leading-snug text-white">
                    Convenient
                    <span className="block">Daily {featuredProduct.format}</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {addedProduct && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-full border border-[#E66C00]/50 bg-[#3E6F3A] px-5 py-3 text-xs font-semibold text-white shadow-lg"
        >
          <span className="h-2 w-2 rounded-full bg-[#E66C00]" aria-hidden="true" />
          <span>{addedProduct} selected — ready for checkout</span>
        </div>
      )}
    </div>
  )
}