import { useEffect, useRef, useState } from 'react'
import { EyebrowBadge } from './EyebrowBadge'

const PHILOSOPHY_STEPS = [
  {
    title: 'Identify the Health Need',
    description: 'Focus on real everyday digestive, sleep, oral, and visual challenges.',
    image: '/images/philosophy-health-need.jpg',
    imageAlt: 'Identifying everyday digestive and wellness health needs',
  },
  {
    title: 'Review Human Clinical Evidence',
    description: 'Evaluate published human studies before choosing any active ingredient.',
    image: '/images/philosophy-clinical-evidence.jpg',
    imageAlt: 'Reviewing human clinical evidence in laboratory research',
  },
  {
    title: 'Select the Right Ingredients',
    description: 'Prioritize standardised, clinically studied actives over generic fillers.',
    image: '/images/philosophy-select-ingredients.jpg',
    imageAlt: 'Selecting standardised botanical and clinical ingredients',
  },
  {
    title: 'Optimize Formulation & Dose',
    description: 'Formulate synergistic combinations at purposeful, evidence-led doses.',
    image: '/images/philosophy-optimize-dose.jpg',
    imageAlt: 'Optimizing formulation synergy and purposeful doses',
  },
  {
    title: 'Choose the Right Delivery Format',
    description: 'Match sachet, lozenge, or oral strip to biological absorption needs.',
    image: '/images/philosophy-delivery-format.jpg',
    imageAlt: 'Choosing daily sachet and targeted delivery formats',
  },
  {
    title: 'Test for Quality & Stability',
    description: 'Verify potency, purity, and shelf stability across every batch.',
    image: '/images/philosophy-quality-stability.jpg',
    imageAlt: 'Testing finished formulations for quality and stability',
  },
] as const

const SCIENCE_AREAS = [
  {
    id: 'absorb',
    title: 'Gut Barrier & Mucosal Health',
    description:
      'Research supporting intestinal barrier function, mucosal health and nutrient absorption.',
    image: '/images/image copy 27.png',
    imageAlt: 'Gut barrier and mucosal health research',
  },
  {
    id: 'gut-relief',
    title: 'Digestive Health',
    description:
      'Clinical research related to bowel regularity, gas, bloating and digestive comfort.',
    image: '/images/image copy 29.png',
    imageAlt: 'Digestive comfort and regularity research',
  },
  {
    id: 'oralbiome',
    title: 'Oral Microbiome',
    description:
      'Studies on beneficial microorganisms and the oral microbiome for teeth, gums and fresh breath.',
    image: '/images/image copy 30.png',
    imageAlt: 'Oral microbiome research',
  },
  {
    id: 'sleepcalm',
    title: 'Sleep & Relaxation',
    description:
      'Human research on ingredients that support sleep maintenance and relaxation.',
    image: '/images/image copy 31.png',
    imageAlt: 'Sleep maintenance and relaxation research',
  },
  {
    id: 'screen-eye',
    title: 'Digital Eye Nutrition',
    description:
      'Clinical studies on lutein, zeaxanthin, astaxanthin and other nutrients for visual health and eye comfort.',
    image: '/images/image copy 32.png',
    imageAlt: 'Digital eye nutrition and macular research',
  },
] as const

const STUDIED_INGREDIENTS = [
  {
    name: 'Lutein',
    note: 'Macular carotenoid studied in human trials for retinal pigment density and visual function.',
    image: '/images/ing-lutein.jpg',
    href: '#screen-eye',
  },
  {
    name: 'Astaxanthin',
    note: 'Marine carotenoid studied in human research for visual performance and eye fatigue support.',
    image: '/images/ing-astaxanthin.jpg',
    href: '#screen-eye',
  },
  {
    name: 'L-Theanine',
    note: 'Tea-derived amino acid studied in human trials for calm focus, relaxation, and sleep quality.',
    image: '/images/ing-l-theanine.jpg',
    href: '#sleepcalm',
  },
  {
    name: 'Maqui Berry',
    note: 'Standardised anthocyanin extract studied for tear-film stability and everyday eye comfort.',
    image: '/images/ing-maqui-berry.jpg',
    href: '#screen-eye',
  },
  {
    name: 'Probiotics',
    note: 'Clinically studied beneficial strains supporting gut barrier and oral microbiome balance.',
    image: '/images/ing-probiotics.jpg',
    href: '#oralbiome',
  },
] as const

const FORMULATION_STAGES = [
  {
    title: '1. Scientific Review',
    points: ['Human clinical studies', 'Meta-analyses', 'Evidence-based doses'],
  },
  {
    title: '2. Ingredient Selection',
    points: ['Clinically studied ingredients', 'Standardised or branded', 'Quality and purity'],
  },
  {
    title: '3. Formulation Design',
    points: ['Synergistic combinations', 'Purposeful doses', 'Targeted health benefit'],
  },
  {
    title: '4. Format Optimization',
    points: ['Sachet, lozenge, oral strip etc.', 'Based on formulation needs', 'Consumer convenience'],
  },
] as const

const COMMITMENTS = [
  'Science-backed ingredient selection',
  'Evidence-led formulations',
  'Quality and safety you can trust',
  'Compliance with regulatory standards',
  'Continuous research and innovation',
] as const

export interface OurSciencePageProps {
  onNavigateToSection?: (sectionId: string) => void
}

export function OurSciencePage({ onNavigateToSection }: OurSciencePageProps) {
  const heroRef = useRef<HTMLElement | null>(null)
  const philosophyRef = useRef<HTMLElement | null>(null)
  const [philosophyVisible, setPhilosophyVisible] = useState(false)
  const scienceAreasRef = useRef<HTMLElement | null>(null)
  const [scienceAreasVisible, setScienceAreasVisible] = useState(false)
  const ingredientsRef = useRef<HTMLElement | null>(null)
  const [ingredientsVisible, setIngredientsVisible] = useState(false)
  const rdApproachRef = useRef<HTMLElement | null>(null)
  const [rdApproachVisible, setRdApproachVisible] = useState(false)
  const trustRef = useRef<HTMLElement | null>(null)
  const [trustVisible, setTrustVisible] = useState(false)

  useEffect(() => {
    const heroEl = heroRef.current
    if (!heroEl) return

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const finePointerQuery = window.matchMedia('(pointer: fine)')

    if (reducedMotionQuery.matches) return

    let targetMx = 0
    let targetMy = 0
    let currentMx = 0
    let currentMy = 0
    let targetSy = 0
    let currentSy = 0
    let rafId = 0
    let isRunning = false

    const applyVars = () => {
      currentMx += (targetMx - currentMx) * 0.08
      currentMy += (targetMy - currentMy) * 0.08
      currentSy += (targetSy - currentSy) * 0.12

      heroEl.style.setProperty('--hero-mx', currentMx.toFixed(4))
      heroEl.style.setProperty('--hero-my', currentMy.toFixed(4))
      heroEl.style.setProperty('--hero-sy', currentSy.toFixed(4))

      const stillMoving =
        Math.abs(targetMx - currentMx) > 0.001 ||
        Math.abs(targetMy - currentMy) > 0.001 ||
        Math.abs(targetSy - currentSy) > 0.001

      if (stillMoving) {
        rafId = window.requestAnimationFrame(applyVars)
      } else {
        isRunning = false
      }
    }

    const scheduleTick = () => {
      if (!isRunning) {
        isRunning = true
        rafId = window.requestAnimationFrame(applyVars)
      }
    }

    const handleMouseMove = (event: MouseEvent) => {
      if (!finePointerQuery.matches) return
      const rect = heroEl.getBoundingClientRect()
      if (rect.width === 0 || rect.height === 0) return
      targetMx = ((event.clientX - rect.left) / rect.width - 0.5) * 2
      targetMy = ((event.clientY - rect.top) / rect.height - 0.5) * 2
      scheduleTick()
    }

    const handleMouseLeave = () => {
      targetMx = 0
      targetMy = 0
      scheduleTick()
    }

    const handleScroll = () => {
      const rect = heroEl.getBoundingClientRect()
      const progress = Math.min(Math.max(-rect.top / Math.max(rect.height, 1), 0), 1)
      targetSy = progress
      scheduleTick()
    }

    heroEl.addEventListener('mousemove', handleMouseMove, { passive: true })
    heroEl.addEventListener('mouseleave', handleMouseLeave, { passive: true })
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => {
      heroEl.removeEventListener('mousemove', handleMouseMove)
      heroEl.removeEventListener('mouseleave', handleMouseLeave)
      window.removeEventListener('scroll', handleScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [])

  useEffect(() => {
    const el = philosophyRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPhilosophyVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const el = scienceAreasRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setScienceAreasVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const entries: Array<[HTMLElement | null, (visible: boolean) => void]> = [
      [ingredientsRef.current, setIngredientsVisible],
      [rdApproachRef.current, setRdApproachVisible],
      [trustRef.current, setTrustVisible],
    ]
    const observers = entries.map(([el, setVisible]) => {
      if (!el) return null
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.disconnect()
          }
        },
        { threshold: 0.14, rootMargin: '0px 0px -40px 0px' },
      )
      observer.observe(el)
      return observer
    })
    return () => observers.forEach((obs) => obs?.disconnect())
  }, [])

  return (
    <div className="flex flex-col bg-[#F7F3E9] text-[#3E6F3A]">
      {/* 1. Hero Section: OUR SCIENCE */}
      <section
        ref={heroRef}
        aria-labelledby="science-hero-heading"
        className="relative flex min-h-[440px] w-full flex-col justify-center overflow-hidden bg-[#F7F3E9] sm:min-h-[460px] md:min-h-[480px] min-[1040px]:h-[calc(100svh_-_82px)] min-[1040px]:min-h-[580px]"
      >
        <style>{`
          @keyframes zustHeroFadeUp {
            from {
              opacity: 0;
              transform: translate3d(0, 18px, 0);
            }
            to {
              opacity: 1;
              transform: translate3d(0, 0, 0);
            }
          }
          @keyframes zustHeroImageFocus {
            from {
              opacity: 0;
              filter: blur(4px);
              transform: scale(1.03);
            }
            to {
              opacity: 0.92;
              filter: blur(0px);
              transform: scale(1);
            }
          }
          @keyframes zustHeroKenBurns {
            0% {
              transform: scale(1) translate3d(0%, 0%, 0);
            }
            50% {
              transform: scale(1.04) translate3d(-0.9%, -0.6%, 0);
            }
            100% {
              transform: scale(1) translate3d(0%, 0%, 0);
            }
          }
          @keyframes zustHeroGlassDrift {
            0%, 100% {
              transform: translate3d(0, 0, 0);
              opacity: 0.35;
            }
            50% {
              transform: translate3d(4px, -5px, 0);
              opacity: 0.55;
            }
          }
          @keyframes zustHeroHandwrite {
            from {
              opacity: 0;
              clip-path: inset(0 100% 0 0);
              transform: translate3d(0, 4px, 0);
            }
            15% {
              opacity: 1;
            }
            to {
              opacity: 1;
              clip-path: inset(0 0% 0 0);
              transform: translate3d(0, 0, 0);
            }
          }
          @keyframes zustHeroUnderlineDraw {
            from {
              stroke-dashoffset: 160;
              opacity: 0.4;
            }
            to {
              stroke-dashoffset: 0;
              opacity: 1;
            }
          }
          @keyframes zustHeroIconReveal {
            from {
              opacity: 0;
              transform: scale(0.95);
            }
            to {
              opacity: 1;
              transform: scale(1);
            }
          }
          @keyframes zustHeroParticleFloat {
            0%, 100% {
              transform: translate3d(0, 0, 0);
              opacity: 0.16;
            }
            50% {
              transform: translate3d(6px, -12px, 0);
              opacity: 0.34;
            }
          }
          .zust-hero-ease {
            animation-timing-function: cubic-bezier(0.22, 1, 0.36, 1);
            animation-fill-mode: both;
          }
          .zust-hero-kenburns {
            animation:
              zustHeroImageFocus 1100ms cubic-bezier(0.22, 1, 0.36, 1) 250ms both,
              zustHeroKenBurns 17s ease-in-out 1350ms infinite;
            will-change: transform, opacity;
          }
          .zust-hero-mask {
            -webkit-mask-image: linear-gradient(to right, transparent 0%, rgba(0, 0, 0, 0.45) 18%, black 38%, black 100%);
            mask-image: linear-gradient(to right, transparent 0%, rgba(0, 0, 0, 0.45) 18%, black 38%, black 100%);
          }
          .zust-hero-underline {
            stroke-dasharray: 160;
            stroke-dashoffset: 160;
            animation: zustHeroUnderlineDraw 550ms cubic-bezier(0.22, 1, 0.36, 1) 1900ms both;
          }
          @media (prefers-reduced-motion: reduce) {
            .zust-hero-ease,
            .zust-hero-kenburns,
            .zust-hero-underline,
            .zust-hero-particle,
            .zust-hero-glass-drift {
              animation: none !important;
              opacity: 1 !important;
              transform: none !important;
              clip-path: none !important;
              filter: none !important;
              stroke-dashoffset: 0 !important;
            }
            .zust-hero-parallax {
              transform: none !important;
              opacity: 1 !important;
            }
          }
        `}</style>

        {/* Layer 2: Desktop & Tablet Full Scientific Visual (6–12px parallax) */}
        <div
          className="zust-hero-parallax pointer-events-none absolute inset-0 hidden overflow-hidden md:block"
          style={{
            transform:
              'translate3d(calc(var(--hero-mx, 0) * 9px), calc(var(--hero-my, 0) * 6px - var(--hero-sy, 0) * 24px), 0) scale(calc(1 + var(--hero-sy, 0) * 0.02))',
          }}
          aria-hidden="true"
        >
          <img
            src="/images/science-hero-bg.jpg"
            alt=""
            className="zust-hero-kenburns h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#F7F3E9]/95 via-[#F7F3E9]/70 via-50% to-transparent lg:from-[#F7F3E9]/90 lg:via-[#F7F3E9]/35 lg:via-45%" />
        </div>

        <div
          className="zust-hero-parallax relative z-10 mx-auto w-full max-w-[1400px] px-4 py-7 sm:px-6 sm:py-10 lg:px-8 lg:py-10"
          style={{
            opacity: 'calc(1 - var(--hero-sy, 0) * 0.12)',
            transform: 'translate3d(0, calc(var(--hero-sy, 0) * -10px), 0)',
          }}
        >
          <div className="grid grid-cols-1 items-center gap-5 md:grid-cols-12 md:gap-6">
            {/* Layer 4: Left Focal Message & Primary CTA */}
            <div className="max-w-xl md:col-span-6 lg:col-span-6">
              <div
                className="zust-hero-ease"
                style={{ animation: 'zustHeroFadeUp 450ms cubic-bezier(0.22, 1, 0.36, 1) 200ms both' }}
              >
                <EyebrowBadge>OUR SCIENCE</EyebrowBadge>
              </div>

              <h1
                id="science-hero-heading"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                className="mt-2 text-3xl font-semibold leading-[1.1] tracking-tight text-[#3E6F3A] sm:text-4xl lg:text-[3.1rem]"
              >
                <span
                  className="zust-hero-ease block"
                  style={{ animation: 'zustHeroFadeUp 600ms cubic-bezier(0.22, 1, 0.36, 1) 400ms both' }}
                >
                  Evidence-Led Nutrition
                </span>
                <span
                  className="zust-hero-ease mt-1 block text-[#3E6F3A]"
                  style={{ animation: 'zustHeroFadeUp 600ms cubic-bezier(0.22, 1, 0.36, 1) 650ms both' }}
                >
                  for Real Health Impact.
                </span>
              </h1>

              <p
                className="zust-hero-ease mt-3.5 max-w-md text-[15px] font-normal leading-[1.6] text-[#3E6F3A]/90 sm:text-[16px]"
                style={{ animation: 'zustHeroFadeUp 450ms cubic-bezier(0.22, 1, 0.36, 1) 1000ms both' }}
              >
                Clinically studied ingredients. Precision formulations.
                <span className="block">Purpose-designed delivery formats.</span>
              </p>

              <div
                className="zust-hero-ease"
                style={{ animation: 'zustHeroFadeUp 450ms cubic-bezier(0.22, 1, 0.36, 1) 1200ms both' }}
              >
                <a
                  href="/products"
                  onClick={(event) => {
                    if (onNavigateToSection) {
                      event.preventDefault()
                      onNavigateToSection('products')
                    }
                  }}
                  className="group mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2.5 rounded-full border border-[#E66C00]/35 bg-[#FFF2E2] px-7 py-3 text-[13px] font-semibold tracking-wide text-[#3E6F3A] shadow-sm transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-[#FFE4C4] hover:shadow-[0_10px_24px_rgba(18,63,48,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3E6F3A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F3E9] sm:w-auto"
                >
                  <span>Explore the Products</span>
                  <span
                    className="inline-block transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5"
                    aria-hidden="true"
                  >
                    &rarr;
                  </span>
                </a>
              </div>
            </div>

            {/* Mobile: Scientific Image with Editorial Signature Placed in Open Left Bokeh Space */}
            <div
              className="zust-hero-ease relative overflow-hidden rounded-2xl border border-[#3E6F3A]/10 bg-[#EDE9DC] md:hidden"
              style={{ animation: 'zustHeroFadeUp 700ms cubic-bezier(0.22, 1, 0.36, 1) 500ms both' }}
            >
              <img
                src="/images/science-hero-bg.jpg"
                alt="Laboratory glassware and botanical extracts representing ZUSTLife evidence-led nutrition"
                className="zust-hero-kenburns h-48 w-full object-cover object-right sm:h-56"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F7F3E9]/75 via-[#F7F3E9]/30 to-transparent"
                aria-hidden="true"
              />
              <div className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 -rotate-3 select-none">
                <p
                  style={{ fontFamily: "'Dancing Script', cursive" }}
                  className="text-lg font-semibold leading-[1.08] text-[#3E6F3A]/85 sm:text-xl"
                >
                  <span className="block">Real Science</span>
                  <span className="block pl-1.5">Real Nutrition</span>
                  <span className="block pl-3">Real Life Benefits.</span>
                </p>
                <svg
                  className="mt-1 h-3 w-20 text-[#C9952C]/85"
                  viewBox="0 0 140 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    className="zust-hero-underline"
                    d="M4 12C42 4 92 2 136 6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>

            {/* Layer 3: Desktop/Tablet Handwritten Brand Signature */}
            <div className="hidden md:col-span-6 md:-ml-2 md:flex md:justify-start lg:-ml-6 xl:-ml-10">
              <div
                className="zust-hero-parallax -rotate-3 select-none md:-rotate-6"
                style={{
                  transform:
                    'translate3d(calc(var(--hero-mx, 0) * -4.5px), calc(var(--hero-my, 0) * -3px), 0)',
                }}
              >
                <p
                  style={{ fontFamily: "'Dancing Script', cursive" }}
                  className="text-xl font-semibold leading-[1.08] text-[#3E6F3A]/75 sm:text-2xl lg:text-[1.7rem]"
                >
                  <span
                    className="zust-hero-ease block"
                    style={{ animation: 'zustHeroHandwrite 550ms cubic-bezier(0.22, 1, 0.36, 1) 1200ms both' }}
                  >
                    Real Science
                  </span>
                  <span
                    className="zust-hero-ease block pl-2"
                    style={{ animation: 'zustHeroHandwrite 550ms cubic-bezier(0.22, 1, 0.36, 1) 1550ms both' }}
                  >
                    Real Nutrition
                  </span>
                  <span
                    className="zust-hero-ease block pl-4"
                    style={{ animation: 'zustHeroHandwrite 600ms cubic-bezier(0.22, 1, 0.36, 1) 1900ms both' }}
                  >
                    Real Life Benefits.
                  </span>
                </p>
                <svg
                  className="mt-1 h-3.5 w-24 text-[#C9952C]/80"
                  viewBox="0 0 140 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    className="zust-hero-underline"
                    d="M4 12C42 4 92 2 136 6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Supporting Credibility Strip (Uniform 2x2 Alignment + Subtle Hover) */}
          <div
            className="zust-hero-parallax mt-5 max-w-xl pt-1 sm:mt-7 sm:pt-2 lg:mt-8"
            style={{
              transform: 'translate3d(0, calc(var(--hero-sy, 0) * -6px), 0)',
            }}
          >
            <div className="grid grid-cols-2 gap-x-3 gap-y-3 sm:gap-x-6 sm:gap-y-4">
              {[
                'Clinically Studied Ingredients',
                'Evidence-Led Formulations',
                'Purpose-Designed Delivery Formats',
                'Designed for Modern Lifestyles',
              ].map((label, idx) => {
                const baseDelay = 1800 + idx * 180
                return (
                  <div
                    key={label}
                    className="group flex items-center gap-2.5 text-left sm:items-start sm:gap-3"
                  >
                    <span
                      className="zust-hero-ease inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#3E6F3A]/15 bg-white/90 text-[#3E6F3A] shadow-2xs transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] group-hover:border-[#3E6F3A]/35 group-hover:shadow-[0_4px_12px_rgba(18,63,48,0.1)] sm:h-9 sm:w-9"
                      style={{
                        animation: `zustHeroIconReveal 450ms cubic-bezier(0.22, 1, 0.36, 1) ${baseDelay}ms both`,
                      }}
                    >
                      {idx === 0 && (
                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                          <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
                        </svg>
                      )}
                      {idx === 1 && (
                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <circle cx="12" cy="12" r="9" />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                      )}
                      {idx === 2 && (
                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <rect x="6" y="3" width="12" height="18" rx="2" />
                          <path d="M9 8h6" />
                          <path d="M9 12h6" />
                        </svg>
                      )}
                      {idx === 3 && (
                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10Z" />
                        </svg>
                      )}
                    </span>
                    <span
                      className="zust-hero-ease max-w-[148px] pt-0.5 text-xs font-semibold leading-[1.35] text-[#3E6F3A]/90 transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5"
                      style={{
                        animation: `zustHeroFadeUp 450ms cubic-bezier(0.22, 1, 0.36, 1) ${baseDelay + 60}ms both`,
                      }}
                    >
                      {label}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Our Philosophy (Alternating Vertical Cards with Scroll Animation) */}
      <section
        ref={philosophyRef}
        id="our-philosophy"
        className="w-full overflow-hidden bg-[#F7F3E9] py-12 sm:py-14"
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div
            className={`mx-auto max-w-3xl text-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
              philosophyVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
            }`}
          >
            <EyebrowBadge>OUR PHILOSOPHY</EyebrowBadge>
            <h2
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              className="mt-2 text-2xl font-semibold leading-[1.16] tracking-tight text-[#3E6F3A] sm:text-3xl lg:text-[2.25rem]"
            >
              We Start With the Health Need,<br/> Not the Ingredient List.
            </h2>
            <p className="mt-2.5 text-xs leading-relaxed text-[#5B6B73] sm:text-sm">
              At ZUST Life, we believe nutritional solutions should be designed around real health
              needs, supported by human clinical evidence and delivered in the most appropriate
              format to maximise their benefits.
            </p>
          </div>

          <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 md:grid-cols-3 lg:grid-cols-6">
            {PHILOSOPHY_STEPS.map((step, index) => {
              const fromUp = index % 2 === 0
              return (
                <article
                  key={step.title}
                  style={{ transitionDelay: `${index * 70}ms` }}
                  className={`group relative flex h-[320px] w-[75vw] max-w-[270px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-[#3E6F3A]/25 bg-[#3E6F3A] shadow-sm transition-all duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none sm:h-[360px] sm:w-auto sm:max-w-none ${
                    fromUp ? 'justify-start' : 'justify-end'
                  } ${
                    philosophyVisible
                      ? 'translate-y-0 opacity-100'
                      : fromUp
                        ? '-translate-y-12 opacity-0'
                        : 'translate-y-12 opacity-0'
                  }`}
                >
                  <img
                    src={step.image}
                    alt={step.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Clean green editorial scrim so the photo stays clear and text remains legible */}
                  <div
                    className={`pointer-events-none absolute inset-0 ${
                      fromUp
                        ? 'bg-gradient-to-b from-[#3E6F3A]/80 via-[#3E6F3A]/35 to-transparent'
                        : 'bg-gradient-to-t from-[#3E6F3A]/85 via-[#3E6F3A]/35 to-transparent'
                    }`}
                    aria-hidden="true"
                  />

                  <div className="relative z-10 p-4 sm:p-5">
                    <h3
                      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                      className="text-base font-semibold leading-snug text-white sm:text-[17px]"
                    >
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-white/90">
                      {step.description}
                    </p>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* 3. Our Science Areas: Five Key Health Areas */}
      <section
        ref={scienceAreasRef}
        id="science-areas"
        className="w-full overflow-hidden bg-[#F7F3E9] py-5 sm:py-6"
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div
            className={`mx-auto flex max-w-3xl flex-col items-center text-center transition-all duration-600 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
              scienceAreasVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}
          >
            <EyebrowBadge>OUR SCIENCE AREAS</EyebrowBadge>
            <h2
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              className="mt-2.5 text-2xl font-semibold leading-[1.16] tracking-tight text-[#3E6F3A] sm:text-3xl lg:text-[2.25rem]"
            >
              Five Key Health Areas. Evidence-Led Nutrition.
            </h2>
            <p className="mt-1.5 text-xs text-[#4A5249] sm:text-sm">
              Each ZUST product is built on scientific research in a specific health area. Explore the evidence behind the ingredients we use.
            </p>
          </div>

          {/* 2 Top Wide Cards + 3 Bottom Cards Bento Grid */}
          <div className="mx-auto mt-5 max-w-[1120px] space-y-4">
            {/* Row 1: 2 Wide Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {SCIENCE_AREAS.slice(0, 2).map((area, idx) => (
                <a
                  key={area.id}
                  href={`#${area.id}`}
                  style={{ transitionDelay: `${idx * 90}ms` }}
                  className={`group relative flex h-56 flex-col justify-end overflow-hidden rounded-2xl border border-[#3E6F3A]/12 shadow-xs transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:shadow-md motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none sm:h-64 lg:h-72 ${
                    scienceAreasVisible
                      ? 'translate-y-0 opacity-100'
                      : 'translate-y-6 opacity-0'
                  }`}
                >
                  <img
                    src={area.image}
                    alt={area.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3E6F3A]/90 via-[#3E6F3A]/45 to-transparent"
                    aria-hidden="true"
                  />

                  <div className="relative z-10 flex max-w-md flex-col items-start p-5 sm:p-6">
                    <h3 className="text-lg font-semibold leading-snug text-white sm:text-xl">
                      {area.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-white/85 sm:text-[13px]">
                      {area.description}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            {/* Row 2: 3 Equal Cards (Horizontal on Mobile) */}
            <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:grid-cols-3">
              {SCIENCE_AREAS.slice(2, 5).map((area, idx) => (
                <a
                  key={area.id}
                  href={`#${area.id}`}
                  style={{ transitionDelay: `${(idx + 2) * 90}ms` }}
                  className={`group relative flex h-52 w-[78vw] max-w-[290px] shrink-0 snap-start flex-col justify-end overflow-hidden rounded-2xl border border-[#3E6F3A]/12 shadow-xs transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:shadow-md motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none sm:h-60 sm:w-auto sm:max-w-none lg:h-64 ${
                    idx === 2 ? 'sm:col-span-2 lg:col-span-1' : ''
                  } ${
                    scienceAreasVisible
                      ? 'translate-y-0 opacity-100'
                      : 'translate-y-6 opacity-0'
                  }`}
                >
                  <img
                    src={area.image}
                    alt={area.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] ${
                      idx === 0 ? 'object-top' : 'object-center'
                    }`}
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3E6F3A]/90 via-[#3E6F3A]/45 to-transparent"
                    aria-hidden="true"
                  />

                  <div className="relative z-10 flex flex-col items-start p-5">
                    <h3 className="text-base font-semibold leading-snug text-white sm:text-[17px]">
                      {area.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-white/85">
                      {area.description}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Clinically Studied Ingredients Strip (Botanical Organic Pebble Banner) */}
      <section
        ref={ingredientsRef}
        className="relative w-full overflow-hidden bg-[#3E6F3A] py-10 text-white sm:py-12"
      >
        {/* Subtle Botanical Leaf Silhouette Watermark on Right */}
        <svg
          className="pointer-events-none absolute -right-6 -top-4 h-full w-64 text-white/[0.07]"
          viewBox="0 0 220 220"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <path d="M180 20C140 50 120 110 115 200" />
          <path d="M148 58c-28-10-48 2-56 26 24 8 44-4 56-26Z" fill="currentColor" fillOpacity="0.25" />
          <path d="M135 106c-30-6-48 10-54 34 26 6 44-10 54-34Z" fill="currentColor" fillOpacity="0.25" />
          <path d="M150 92c26-14 48-6 58 18-24 12-46 4-58-18Z" fill="currentColor" fillOpacity="0.25" />
          <path d="M132 150c28-12 50-2 60 22-26 10-48 2-60-22Z" fill="currentColor" fillOpacity="0.25" />
        </svg>

        <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Left Side: Eyebrow, Heading & Cream Pill CTA */}
              <div className="lg:col-span-4">
                <p
                  className={`text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F7F3E9]/85 transition-all duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
                    ingredientsVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                  }`}
                >
                  CLINICALLY STUDIED INGREDIENTS
                </p>

                <h2
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  className={`mt-2 text-2xl font-medium leading-[1.18] tracking-tight text-white transition-all duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none sm:text-[1.75rem] ${
                    ingredientsVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                  }`}
                >
                  Ingredients with Human Clinical Research. Real Health Benefits.
                </h2>

               
              </div>

              {/* Right Side: 5 Organic Pebble Ingredient Medallions */}
              <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:col-span-8 lg:grid-cols-5 lg:gap-x-5">
                {STUDIED_INGREDIENTS.map((ing, idx) => {
                  const pebbleShapes = [
                    'rounded-[46%_54%_52%_48%/48%_44%_56%_52%]',
                    'rounded-[52%_48%_44%_56%/46%_54%_46%_54%]',
                    'rounded-[48%_52%_54%_46%/52%_46%_54%_48%]',
                    'rounded-[54%_46%_48%_52%/44%_52%_48%_56%]',
                    'rounded-[45%_55%_50%_50%/50%_46%_54%_50%]',
                  ] as const

                  return (
                    <a
                      key={ing.name}
                      href={ing.href}
                      style={{ transitionDelay: ingredientsVisible ? `${180 + idx * 80}ms` : '0ms' }}
                      className={`group flex flex-col items-center text-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
                        idx === 4 ? 'col-span-2 sm:col-span-1' : ''
                      } ${
                        ingredientsVisible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
                      }`}
                    >
                      <div
                        className={`h-24 w-24 overflow-hidden bg-[#F7F3E9] p-1.5 shadow-sm transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:scale-[1.04] sm:h-28 sm:w-28 ${pebbleShapes[idx]}`}
                      >
                        <img
                          src={ing.image}
                          alt={ing.name}
                          loading="lazy"
                          decoding="async"
                          className={`h-full w-full object-cover ${pebbleShapes[idx]}`}
                        />
                      </div>

                      <h3 className="mt-3 text-[13px] font-semibold leading-tight text-white">
                        {ing.name}
                      </h3>
                      <p className="mt-1 text-[11px] leading-snug text-[#F7F3E9]/85">
                        {ing.note}
                      </p>
                    </a>
                  )
                })}
              </div>
            </div>
          </div>
      </section>

      {/* 5. From Research to Real-World Formulations */}
      <section ref={rdApproachRef} id="rd-approach" className="w-full overflow-hidden bg-[#F7F3E9] py-10 sm:py-12">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 border border-[#3E6F3A]/30 bg-[#F7F3E9] lg:grid-cols-12">
            {/* Left Column: Header + 2x2 Bordered Formulation Grid */}
            <div className="flex flex-col justify-between lg:col-span-6">
              {/* Top Header Block */}
              <div
                className={`p-7 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none sm:p-9 lg:p-10 ${
                  rdApproachVisible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
                }`}
              >
                <h2
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  className="text-2xl font-semibold leading-[1.16] tracking-tight text-[#3E6F3A] sm:text-3xl lg:text-[2.25rem]"
                >
                  From Research to Real-World Formulations
                </h2>
                <p className="mt-3 max-w-lg text-xs leading-relaxed text-[#5B6B73] sm:text-sm">
                  We translate scientific research into targeted, evidence-led formulations with
                  purposeful doses and the right delivery format.
                </p>
               
              </div>

              {/* Bottom 2x2 Hairline-Bordered Stage Cells */}
              <div className="grid grid-cols-1 border-t border-[#3E6F3A]/30 sm:grid-cols-2">
                {FORMULATION_STAGES.map((stage, idx) => {
                  const borderClasses =
                    idx === 0
                      ? 'border-b border-[#3E6F3A]/30 sm:border-r'
                      : idx === 1
                        ? 'border-b border-[#3E6F3A]/30'
                        : idx === 2
                          ? 'border-b border-[#3E6F3A]/30 sm:border-b-0 sm:border-r'
                          : ''

                  return (
                    <article
                      key={stage.title}
                      style={{ transitionDelay: rdApproachVisible ? `${80 + idx * 80}ms` : '0ms' }}
                      className={`group flex min-h-[148px] cursor-pointer flex-col justify-between p-5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#3E6F3A] motion-reduce:translate-y-0 motion-reduce:opacity-100 sm:p-6 ${borderClasses} ${
                        rdApproachVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                      }`}
                    >
                      <ul className="space-y-1.5">
                        {stage.points.map((pt) => (
                          <li
                            key={pt}
                            className="flex items-start gap-2 text-xs leading-relaxed text-[#5B6B73] transition-colors duration-300 group-hover:text-[#E8EFE8]/90"
                          >
                            <span
                              className="mt-0.5 text-[#527C4A] transition-colors duration-300 group-hover:text-[#FFF2E2]"
                              aria-hidden="true"
                            >
                              &#10003;
                            </span>
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                      <h3 className="mt-4 text-right text-xs font-bold tracking-tight text-[#3E6F3A] transition-all duration-300 group-hover:-translate-x-1 group-hover:text-white sm:text-[13px]">
                        {stage.title}
                      </h3>
                    </article>
                  )
                })}
              </div>
            </div>

            {/* Right Column: Large Rounded-Oval Editorial Image */}
            <div className="flex items-center justify-center border-t border-[#3E6F3A]/30 p-6 sm:p-8 lg:col-span-6 lg:border-t-0 lg:border-l lg:p-10">
              <div
                style={{ transitionDelay: rdApproachVisible ? '160ms' : '0ms' }}
                className={`group/img h-[320px] w-full overflow-hidden rounded-[96px] bg-[#E3E4DC] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:scale-100 motion-reduce:opacity-100 motion-reduce:transition-none sm:h-[400px] sm:rounded-[140px] lg:h-[460px] lg:rounded-[180px] ${
                  rdApproachVisible ? 'scale-100 opacity-100' : 'scale-[0.96] opacity-0'
                }`}
              >
                <img
                  src="/images/rd-formulations.jpg"
                  alt="Scientist formulating targeted botanical nutrition in a modern R&D studio"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/img:scale-[1.04]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Quality, Safety & Transparency — Compact 6-Badge Row + Our Commitments Panel */}
      <section
        ref={trustRef}
        aria-labelledby="trust-matrix-heading"
        className="w-full border-t border-[#3E6F3A]/10 bg-[#F7F3E9] py-10 sm:py-12"
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-7">
            {/* Left 9 Columns: Title + 6 Compact Icon Cards in One Row */}
            <div
              className={`flex flex-col justify-between transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none lg:col-span-9 ${
                trustVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              }`}
            >
              <div>
                <h2
                  id="trust-matrix-heading"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  className="text-2xl font-semibold leading-[1.16] tracking-tight text-[#3E6F3A] sm:text-3xl lg:text-[2.25rem]"
                >
                  Quality, Safety &amp; Transparency
                </h2>
                <p className="mt-1 text-xs text-[#4A5249] sm:text-sm">
                  You can trust what&apos;s inside.
                </p>
              </div>

              <div className="mt-5 grid flex-1 auto-rows-fr grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-6">
                {/* 1. High-Quality Ingredients Seal */}
                <div className="flex h-full flex-col items-center justify-center rounded-xl border border-[#3E6F3A]/10 bg-[#EFEAE0]/70 px-3 py-5 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E66C00]">
                  <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden">
                    <img
                      src="/images/quality-ingredients-seal.jpg"
                      alt="High-Quality Ingredients botanical seal"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full scale-[1.55] object-contain brightness-115 contrast-125 mix-blend-multiply"
                    />
                  </span>
                  <span className="mt-3 text-[11.5px] font-bold leading-snug text-[#3E6F3A]">
                    High-Quality
                    <span className="block">Ingredients</span>
                  </span>
                </div>

                {/* 2. FSSAI Compliant Official Wordmark Seal */}
                <div className="flex h-full flex-col items-center justify-center rounded-xl border border-[#3E6F3A]/10 bg-[#EFEAE0]/70 px-3 py-5 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E66C00]">
                  <span className="inline-flex h-14 w-20 shrink-0 items-center justify-center">
                    <img
                      src="/images/quality-fssai-seal.jpg"
                      alt="FSSAI Compliant official logo"
                      loading="lazy"
                      decoding="async"
                      className="h-11 w-auto object-contain brightness-110 contrast-120 mix-blend-multiply"
                    />
                  </span>
                  <span className="mt-3 text-[11.5px] font-bold leading-snug text-[#3E6F3A]">
                    FSSAI
                    <span className="block">Compliant</span>
                  </span>
                </div>

                {/* 3. GMP Manufacturing Concentric Seal */}
                <div className="flex h-full flex-col items-center justify-center rounded-xl border border-[#3E6F3A]/10 bg-[#EFEAE0]/70 px-3 py-5 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E66C00]">
                  <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center text-[#3E6F3A]" aria-hidden="true">
                    <svg className="h-12 w-12" viewBox="0 0 48 48" fill="none">
                      <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="2.2" />
                      <line x1="7.5" y1="24" x2="10.2" y2="24" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                      <line x1="37.8" y1="24" x2="40.5" y2="24" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                      <circle cx="24" cy="24" r="11.5" fill="currentColor" />
                      <text
                        x="24"
                        y="27"
                        textAnchor="middle"
                        fill="#F7F3E9"
                        fontSize="8.5"
                        fontWeight="800"
                        letterSpacing="0.5"
                        fontFamily="system-ui, sans-serif"
                      >
                        GMP
                      </text>
                    </svg>
                  </span>
                  <span className="mt-3 text-[11.5px] font-bold leading-snug text-[#3E6F3A]">
                    GMP
                    <span className="block">Manufacturing</span>
                  </span>
                </div>

                {/* 4. Batch Testing & Quality Control Lab Flask */}
                <div className="flex h-full flex-col items-center justify-center rounded-xl border border-[#3E6F3A]/10 bg-[#EFEAE0]/70 px-3 py-5 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E66C00]">
                  <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center text-[#3E6F3A]" aria-hidden="true">
                    <svg className="h-12 w-12" viewBox="0 0 48 48" fill="none">
                      <rect x="18" y="8" width="12" height="3.2" rx="1.6" stroke="currentColor" strokeWidth="2" />
                      <path
                        d="M20.5 11.2V19.5L13 33.2C11.9 35.2 13.3 37.8 15.7 37.8H32.3C34.7 37.8 36.1 35.2 35 33.2L27.5 19.5V11.2"
                        stroke="currentColor"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <circle cx="24.5" cy="15.5" r="1.2" fill="currentColor" />
                      <path
                        d="M24 23.5C24 23.5 28.5 27.2 28.5 30.3C28.5 32.8 26.5 34.4 24 34.4C21.5 34.4 19.5 32.8 19.5 30.3C19.5 27.9 21.8 25.5 24 23.5Z"
                        fill="currentColor"
                      />
                      <circle cx="22.8" cy="30.8" r="1.1" fill="#F7F3E9" />
                    </svg>
                  </span>
                  <span className="mt-3 text-[11.5px] font-bold leading-snug text-[#3E6F3A]">
                    Batch Testing
                    <span className="block">&amp; Quality Control</span>
                  </span>
                </div>

                {/* 5. Stability Testing Shield-Check Seal */}
                <div className="flex h-full flex-col items-center justify-center rounded-xl border border-[#3E6F3A]/10 bg-[#EFEAE0]/70 px-3 py-5 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E66C00]">
                  <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center text-[#3E6F3A]" aria-hidden="true">
                    <svg className="h-12 w-12" viewBox="0 0 48 48" fill="none">
                      <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="1.75" />
                      <circle cx="24" cy="24" r="17" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.45" />
                      <path
                        d="M24 14L32 17.5V23.5C32 28.8 28.5 32.7 24 34.5C19.5 32.7 16 28.8 16 23.5V17.5L24 14Z"
                        fill="currentColor"
                        fillOpacity="0.12"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M20.5 24L23 26.5L28 21.5"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="mt-3 text-[11.5px] font-bold leading-snug text-[#3E6F3A]">
                    Stability
                    <span className="block">Testing</span>
                  </span>
                </div>

                {/* 6. Transparent Labeling Seal */}
                <div className="flex h-full flex-col items-center justify-center rounded-xl border border-[#3E6F3A]/10 bg-[#EFEAE0]/70 px-3 py-5 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E66C00]">
                  <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center text-[#3E6F3A]" aria-hidden="true">
                    <svg className="h-12 w-12" viewBox="0 0 48 48" fill="none">
                      <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="1.75" />
                      <circle cx="24" cy="24" r="17" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.45" />
                      <path
                        d="M24 14L32 17.5V23.5C32 28.8 28.5 32.7 24 34.5C19.5 32.7 16 28.8 16 23.5V17.5L24 14Z"
                        fill="currentColor"
                        fillOpacity="0.12"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M27.5 19.5C23.5 19.5 21 21.8 21 25C21 26 21.3 26.8 21.8 27.3C24.8 27.3 27.5 24.8 27.5 19.5Z"
                        fill="currentColor"
                      />
                    </svg>
                  </span>
                  <span className="mt-3 text-[11.5px] font-bold leading-snug text-[#3E6F3A]">
                    Transparent
                    <span className="block">Labeling</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Right 3 Columns: Our Commitments Panel */}
            <aside
              aria-label="Our Commitments"
              className={`flex flex-col justify-center rounded-2xl border border-[#3E6F3A]/10 bg-[#EAEBE2] p-5 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none sm:p-6 lg:col-span-3 ${
                trustVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              }`}
            >
              <h3 className="text-base font-bold text-[#3E6F3A]">Our Commitments</h3>
              <ul className="mt-3.5 space-y-2.5 text-xs font-medium text-[#3E6F3A]/90 sm:text-[13px]">
                {COMMITMENTS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <svg
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#3E6F3A]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="m5 12 5 5L20 7" />
                    </svg>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      {/* 7. Bottom Botanical CTA Banner */}
      <section className="w-full bg-[#F7F3E9] py-3 text-white sm:py-4">
        <div className="relative w-full overflow-hidden bg-[#3E6F3A] py-6 sm:py-7">
          <img
            src="/images/cta-botanical-bg.jpg"
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#3E6F3A]/85 via-[#3E6F3A]/60 to-transparent"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-5 px-4 text-center sm:px-6 lg:flex-row lg:px-8 lg:text-left">
            <div className="inline-flex shrink-0 items-center rounded-2xl bg-[#F7F3E9] px-4 py-2 shadow-sm">
              <img
                src="/logo/zustlife-logo.png?v=4"
                alt="ZUSTLife — Smarter Nutrition. Better Health."
                className="h-10 w-auto object-contain sm:h-12"
              />
            </div>

            <h2 className="text-lg font-medium leading-snug tracking-tight text-white sm:text-xl">
              Science-led nutrition
              <span className="block text-[#F3EFE6]">for a healthier tomorrow.</span>
            </h2>

            <a
              href="#products"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-[#E66C00]/35 bg-[#FFF2E2] px-7 py-3 text-xs font-bold tracking-wide text-[#3E6F3A] hover:bg-[#FFE4C4] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 sm:text-sm"
            >
              <span>Explore Our Products</span>
              <span
                className="transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              >
                &rarr;
              </span>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}