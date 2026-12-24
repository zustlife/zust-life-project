import { useEffect, useRef, useState, type ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { EyebrowBadge } from './EyebrowBadge'

interface FormatItem {
  number: string
  name: string
  image: string
  imageAlt: string
  points: string[]
}

const FORMATS: FormatItem[] = [
  {
    number: '01',
    name: 'Sachet',
    image: '/images/format-sachet.png',
    imageAlt: 'ZUSTLife precision nutraceutical sachet format',
    points: [
      'Ideal for higher ingredient loading',
      'Supports gut-focused nutrition',
      'Convenient and easy to use',
    ],
  },
  {
    number: '02',
    name: 'Lozenge',
    image: '/images/format-lozenge.png',
    imageAlt: 'ZUSTLife precision oral lozenge format',
    points: [
      'Prolonged contact in oral cavity',
      'Supports oral microbiome',
      'Convenient, on-the-go use',
    ],
  },
  {
    number: '03',
    name: 'Oral Strip',
    image: '/images/format-oral-strip.png',
    imageAlt: 'ZUSTLife fast-dissolving oral thin film strip format',
    points: [
      'Fast-dissolving, no water needed',
      'Ideal for targeted ingredients',
      'Portable and travel-friendly',
    ],
  },
]

interface BenefitItem {
  id: string
  label: string
  detail: string
  icon: ReactNode
}

const LIFESTYLE_BENEFITS: BenefitItem[] = [
  {
    id: 'effective-delivery',
    label: 'Effective Delivery',
    detail: 'Targeted absorption engineered for bioavailability.',
    icon: (
      <svg
        className="h-4 w-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09Z" />
        <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2Z" />
        <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
        <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
      </svg>
    ),
  },
  {
    id: 'better-compliance',
    label: 'Better Compliance',
    detail: 'Effortless daily routines that stay consistent.',
    icon: (
      <svg
        className="h-4 w-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 3 4.5 6.2v5.4c0 4.4 3.2 8 7.5 9.4 4.3-1.4 7.5-5 7.5-9.4V6.2L12 3Z" />
        <path d="m9 12.2 2.1 2.1 4-4.2" />
      </svg>
    ),
  },
  {
    id: 'convenient-usage',
    label: 'Convenient Usage',
    detail: 'Pocket-ready formats with no measuring needed.',
    icon: (
      <svg
        className="h-4 w-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 7.5V12l3.2 2" />
      </svg>
    ),
  },
  {
    id: 'enjoyable-experience',
    label: 'Enjoyable Experience',
    detail: 'Clean botanical taste without pill fatigue.',
    icon: (
      <svg
        className="h-4 w-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 3.5c1.8 3.7 4.8 6.7 8.5 8.5-3.7 1.8-6.7 4.8-8.5 8.5-1.8-3.7-4.8-6.7-8.5-8.5 3.7-1.8 6.7-4.8 8.5-8.5Z" />
      </svg>
    ),
  },
]

export function PrecisionDeliveryFormats() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const formatsTrackRef = useRef<HTMLDivElement | null>(null)
  const formatCardRefs = useRef<(HTMLElement | null)[]>([])
  const [activeIndex, setActiveIndex] = useState(0)
  const [activeBenefitId, setActiveBenefitId] = useState(LIFESTYLE_BENEFITS[0].id)

  const handleSelectFormat = (idx: number) => {
    setActiveIndex(idx)
    const track = formatsTrackRef.current
    const card = formatCardRefs.current[idx]
    if (track && card && track.scrollWidth > track.clientWidth) {
      track.scrollTo({
        left: card.offsetLeft,
        behavior: 'smooth',
      })
    }
  }

  const activeBenefit =
    LIFESTYLE_BENEFITS.find((b) => b.id === activeBenefitId) ?? LIFESTYLE_BENEFITS[0]

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const section = sectionRef.current
    if (!section) return

    const mm = gsap.matchMedia()

    mm.add('(min-width: 768px)', () => {
      const ctx = gsap.context(() => {
        // 1. Header reveal
        gsap.fromTo(
          '.pdf-header-reveal',
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 80%',
              once: true,
            },
          },
        )

        // 2. Sequential product entrance: clip mask + subtle 3D rotation + scale 0.85 -> 1
        gsap.fromTo(
          '.pdf-product-frame',
          {
            clipPath: 'inset(0% 0% 100% 0%)',
            scale: 0.85,
            rotateX: 10,
            rotateY: -6,
            opacity: 0,
          },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            scale: 1,
            rotateX: 0,
            rotateY: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.14,
            ease: 'power3.out',
            transformPerspective: 900,
            scrollTrigger: {
              trigger: '.pdf-products-grid',
              start: 'top 82%',
              once: true,
            },
          },
        )

        // 3. Benefit circular SVG stroke drawing + icon scale + label upward reveal
        gsap.fromTo(
          '.pdf-benefit-ring',
          { strokeDashoffset: 114, scale: 0.88, opacity: 0 },
          {
            strokeDashoffset: 0,
            scale: 1,
            opacity: 1,
            duration: 0.75,
            stagger: 0.12,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '.pdf-benefits-col',
              start: 'top 82%',
              once: true,
            },
          },
        )

        gsap.fromTo(
          '.pdf-benefit-label',
          { y: 12, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.12,
            delay: 0.12,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '.pdf-benefits-col',
              start: 'top 82%',
              once: true,
            },
          },
        )
      }, sectionRef)

      return () => ctx.revert()
    })

    // Simplified mobile entrance (no 3D rotation or overflow)
    mm.add('(prefers-reduced-motion: no-preference) and (max-width: 767px)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          '.pdf-mobile-reveal',
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 84%',
              once: true,
            },
          },
        )
      }, sectionRef)

      return () => ctx.revert()
    })

    return () => mm.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      aria-labelledby="formats-heading"
      className="relative w-full overflow-hidden border-t border-[#3E6F3A]/10 bg-[#F7F3E9] py-7 text-[#3E6F3A] sm:py-9"
    >
      <style>{`
        @keyframes pdfFloatSlow {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(0, -4px, 0); }
        }
        .pdf-float {
          animation: pdfFloatSlow 4.2s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .pdf-float {
            animation: none !important;
          }
        }
      `}</style>

      {/* Subtle Corner Botanical Leaves & Organic Hairline Curves (matching reference UI) */}
      <svg
        className="pointer-events-none absolute -top-4 -right-4 hidden h-40 w-44 text-[#3E6F3A]/35 lg:block"
        viewBox="0 0 180 160"
        fill="none"
        aria-hidden="true"
      >
        <path d="M175 5 C135 42, 96 76, 36 112" stroke="currentColor" strokeWidth="1.4" />
        <path d="M128 45 C115 24, 92 16, 76 28 C84 44, 108 54, 128 45 Z" fill="currentColor" fillOpacity="0.45" />
        <path d="M150 72 C170 60, 178 40, 166 26 C152 36, 144 54, 150 72 Z" fill="currentColor" fillOpacity="0.35" />
        <path d="M96 72 C76 58, 52 60, 44 76 C60 88, 82 86, 96 72 Z" fill="currentColor" fillOpacity="0.4" />
      </svg>
      <svg
        className="pointer-events-none absolute -bottom-4 -left-4 hidden h-36 w-40 text-[#3E6F3A]/30 lg:block"
        viewBox="0 0 160 150"
        fill="none"
        aria-hidden="true"
      >
        <path d="M5 145 C42 110, 76 82, 125 56" stroke="currentColor" strokeWidth="1.4" />
        <path d="M46 108 C32 90, 14 88, 6 102 C18 116, 34 118, 46 108 Z" fill="currentColor" fillOpacity="0.4" />
        <path d="M74 92 C88 106, 108 108, 118 94 C104 80, 86 80, 74 92 Z" fill="currentColor" fillOpacity="0.35" />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        {/* Editorial Header matching reference UI */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <div className="pdf-header-reveal pdf-mobile-reveal flex items-center gap-3">
              <EyebrowBadge>DELIVERY FORMATS</EyebrowBadge>
              <span className="h-[1.5px] w-14 bg-[#E66C00]/70" aria-hidden="true" />
            </div>
            <h2
              id="formats-heading"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              className="pdf-header-reveal pdf-mobile-reveal mt-1 text-2xl font-semibold leading-[1.16] tracking-tight text-[#3E6F3A] sm:text-3xl lg:text-[2.25rem]"
            >
              Precision in Every Format
            </h2>
            <p className="pdf-header-reveal pdf-mobile-reveal mt-0.5 text-xs font-medium text-[#4A5249] sm:text-sm">
              The right delivery format{' '}
              <span className="underline decoration-[#E66C00] decoration-2 underline-offset-4">
                for
              </span>{' '}
              the right health solution.
            </p>
          </div>

          <p className="pdf-header-reveal pdf-mobile-reveal max-w-md border-l-2 border-[#E66C00]/80 pl-4 text-xs leading-relaxed text-[#4A5249]">
            We don&apos;t choose the format first. We choose what works for the formulation. Each
            ZUSTLife product is developed in the most suitable format based on its ingredients,
            targeted action and consumer convenience.
          </p>
        </div>

        {/* Main Showcase: 3 Format Cards + Pill Tabs (Left 8 cols) + Purpose-Designed Panel (Right 4 cols) */}
        <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Centered Pill Tab Bar + 3 White Format Cards */}
          <div className="pdf-products-grid relative flex min-w-0 flex-col lg:col-span-8">
            {/* Centered Pill Tab Selector */}
            <div className="mb-3.5 flex justify-center">
              <div
                role="tablist"
                aria-label="Select delivery format"
                className="inline-flex items-center gap-1 rounded-full border border-[#3E6F3A]/12 bg-[#EFEAE0] p-1 shadow-2xs"
              >
                {FORMATS.map((fmt, idx) => {
                  const isSelected = idx === activeIndex
                  return (
                    <button
                      key={fmt.name}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => handleSelectFormat(idx)}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-200 ${
                        isSelected
                          ? 'bg-[#E66C00] text-white shadow-sm'
                          : 'text-[#3E6F3A]/80 hover:text-[#3E6F3A]'
                      }`}
                    >
                      <span aria-hidden="true">
                        {idx === 0 ? (
                          <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <rect x="6" y="4" width="12" height="16" rx="2" />
                            <path d="M9 8h6" />
                          </svg>
                        ) : idx === 1 ? (
                          <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <ellipse cx="12" cy="12" rx="7" ry="4.5" />
                          </svg>
                        ) : (
                          <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <path d="M4 14 14 4l6 6L10 20H4v-6Z" />
                          </svg>
                        )}
                      </span>
                      <span>{fmt.name}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            <p className="text-[11px] font-medium text-[#5B6B73] sm:hidden">
              Swipe to explore formats &rarr;
            </p>

            <div
              ref={formatsTrackRef}
              className="relative flex flex-1 snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-3 sm:overflow-visible sm:pb-0"
            >
              {FORMATS.map((fmt, idx) => {
                const isActive = idx === activeIndex
                return (
                  <article
                    key={fmt.name}
                    ref={(el) => {
                      formatCardRefs.current[idx] = el
                    }}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => handleSelectFormat(idx)}
                    className={`pdf-mobile-reveal group relative flex h-full w-[78vw] max-w-[290px] shrink-0 snap-start cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border bg-[#EFEAE0]/55 p-4 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:bg-[#EFEAE0]/85 hover:shadow-md sm:w-auto sm:max-w-none ${
                      isActive ? 'border-[#3E6F3A]/55 ring-1 ring-[#3E6F3A]/20' : 'border-[#3E6F3A]/12'
                    }`}
                  >
                    {/* Product Image floating over Soft Organic Tilted Oval Halo */}
                    <div className="pdf-product-frame relative mb-2 flex h-28 items-center justify-center sm:h-32">
                      <span
                        className="pointer-events-none absolute h-20 w-32 -rotate-12 rounded-full bg-[#E8EFE3]/85"
                        aria-hidden="true"
                      />
                      <div
                        className={`pdf-float relative z-10 flex h-full w-full items-center justify-center p-1.5 transition-transform duration-300 ${
                          isActive ? 'scale-[1.05]' : 'scale-100'
                        }`}
                        style={{ animationDelay: `${idx * 0.45}s` }}
                      >
                        <img
                          src={fmt.image}
                          alt={fmt.imageAlt}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    </div>

                    {/* Title + Subtitle */}
                    <div className="relative z-10">
                      <h3
                        style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                        className="text-lg font-bold tracking-tight text-[#3E6F3A] sm:text-xl"
                      >
                        {fmt.name}
                      </h3>
                      <p className="mt-0.5 text-[11.5px] font-medium text-[#4A5249]">{fmt.points[0]}</p>

                      {/* 2 Circular-Icon Feature Bullets */}
                      <ul className="mt-2.5 space-y-1.5 border-t border-[#3E6F3A]/8 pt-2.5">
                        {fmt.points.slice(1).map((pt, ptIdx) => (
                          <li key={pt} className="flex items-center gap-2 text-xs text-[#4A5249]">
                            <span
                              className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E8EFE6] text-[#3E6F3A]"
                              aria-hidden="true"
                            >
                              {idx === 0 && ptIdx === 0 ? (
                                <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1">
                                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                                </svg>
                              ) : idx === 0 && ptIdx === 1 ? (
                                <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1">
                                  <circle cx="12" cy="12" r="9" />
                                  <path d="m9 12 2 2 4-4" />
                                </svg>
                              ) : idx === 1 && ptIdx === 0 ? (
                                <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1">
                                  <circle cx="12" cy="12" r="9" />
                                  <path d="M12 7v5l3 2" />
                                </svg>
                              ) : idx === 1 && ptIdx === 1 ? (
                                <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1">
                                  <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                                </svg>
                              ) : idx === 2 && ptIdx === 0 ? (
                                <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1">
                                  <path d="M22 2 11 13" />
                                  <path d="m22 2-7 20-4-9-9-4Z" />
                                </svg>
                              ) : (
                                <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1">
                                  <rect x="3" y="7" width="18" height="13" rx="2" />
                                  <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                                </svg>
                              )}
                            </span>
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Bottom Learn More + Organic Dark Green Corner Wave */}
                    <div className="relative z-10 mt-3.5 flex items-center justify-between">
                      <a
                        href="#products"
                        onClick={(event) => event.stopPropagation()}
                        className="inline-flex items-center gap-2 text-xs font-bold text-[#3E6F3A] transition-colors hover:text-[#3E6F3A]"
                      >
                        <span>Learn More</span>
                        <span
                          className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[#3E6F3A]/35 text-[11px] transition-transform duration-200 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        >
                          &rarr;
                        </span>
                      </a>
                    </div>

                    <svg
                      className="pointer-events-none absolute right-0 bottom-0 h-11 w-14 text-[#3E6F3A]"
                      viewBox="0 0 56 44"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M56 0 C46 18, 24 30, 0 44 L56 44 Z" />
                    </svg>
                  </article>
                )
              })}
            </div>
          </div>

          {/* Right 4 Columns: Purpose-Designed Formats for Modern Lifestyles */}
          <div className="pdf-benefits-col flex flex-col justify-between border-t border-[#E66C00]/35 pt-5 lg:col-span-4 lg:border-t-0 lg:border-l lg:pl-7 lg:pt-10">
            <div>
              <h3
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                className="pdf-mobile-reveal text-lg font-bold leading-snug tracking-tight text-[#3E6F3A] sm:text-xl"
              >
                Purpose-Designed Formats
                <span className="block italic font-medium text-[#3E6F3A]">
                  for Modern Lifestyles
                </span>
              </h3>
              <div className="mt-2 h-[1.5px] w-10 bg-[#E66C00]/70" aria-hidden="true" />

              <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-4">
                {LIFESTYLE_BENEFITS.map((benefit) => {
                  const isSelected = benefit.id === activeBenefitId
                  return (
                    <button
                      key={benefit.id}
                      type="button"
                      onClick={() => setActiveBenefitId(benefit.id)}
                      onMouseEnter={() => setActiveBenefitId(benefit.id)}
                      aria-pressed={isSelected}
                      className="pdf-mobile-reveal group flex cursor-pointer flex-col items-center text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3E6F3A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F3E9]"
                    >
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-200 group-hover:scale-105 ${
                          isSelected
                            ? 'border-[#E66C00] bg-[#E66C00] text-white shadow-sm'
                            : 'border-[#3E6F3A]/15 bg-[#E9EFE6] text-[#3E6F3A]'
                        }`}
                      >
                        <span className="pdf-benefit-ring inline-flex">{benefit.icon}</span>
                      </div>

                      <span
                        className={`pdf-benefit-label mt-2 text-xs font-semibold leading-snug transition-colors duration-200 ${
                          isSelected ? 'text-[#3E6F3A]' : 'text-[#4A5249] group-hover:text-[#3E6F3A]'
                        }`}
                      >
                        {benefit.label}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="mt-4 flex items-center gap-3 rounded-2xl border border-[#3E6F3A]/10 bg-[#E7ECE1] p-3.5">
              <span
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/80 text-[#3E6F3A]"
                aria-hidden="true"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                  <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
                </svg>
              </span>
              <p className="text-[11.5px] leading-relaxed text-[#4A5249]">
                <strong className="font-bold text-[#3E6F3A]">{activeBenefit.label}:</strong>{' '}
                {activeBenefit.detail}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}