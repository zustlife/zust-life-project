import { useEffect, useRef, useState } from 'react'
import { EnquiryModal } from './EnquiryModal'
import { EyebrowBadge } from './EyebrowBadge'

const HERO_BENEFITS = [
  {
    title: 'Improved Employee Health',
    description: 'Targeted daily nutrition designed to support everyday vitality.',
  },
  {
    title: 'Higher Productivity',
    description: 'Sustained focus and mental clarity through demanding workdays.',
  },
  {
    title: 'Lower Absenteeism',
    description: 'Proactive wellness habits that help teams feel their best consistently.',
  },
  {
    title: 'Greater Engagement',
    description: 'Thoughtful workplace care that energises and supports your people.',
  },
] as const

const WORKPLACE_CHALLENGES = [
  {
    number: '01',
    title: 'Screen-Intensive Work Life',
    product: 'SCREEN EYE®',
    description:
      'Targeted macular and tear-film nutrition to help ease digital eye fatigue during long screen-heavy workdays.',
    image: '/images/cw-challenge-screen.jpg',
    imageAlt: 'Indian professional taking a calm visual break at a sunlit laptop desk',
  },
  {
    number: '02',
    title: 'Irregular Eating Habits',
    product: 'ABSORB®',
    description:
      'Convenient daily sachet supporting intestinal barrier function and nutrient absorption through busy schedules.',
    image: '/images/image copy 35.png',
    imageAlt: 'Professionals enjoying daily ZUSTLife nutrition sachets and water at work',
  },
  {
    number: '03',
    title: 'Stress & Poor Sleep',
    product: 'SLEEPCALM®',
    description:
      'Fast-dissolving L-theanine oral strips designed to support calm relaxation and restorative sleep quality.',
    image: '/images/image copy 34.png',
    imageAlt: 'Stress relief and restorative sleep support',
  },
  {
    number: '04',
    title: 'Digestive Discomfort',
    product: 'GUT RELIEF®',
    description:
      'Gentle daily digestive comfort formulated to support regular bowel movement and reduce occasional bloating.',
    image: '/images/cw-challenge-digestive.jpg',
    imageAlt: 'Gentle daily digestive comfort and gut balance support',
  },
  {
    number: '05',
    title: 'Oral Health Challenges',
    product: 'ORALBIOME®',
    description:
      'Probiotic lozenges crafted for prolonged oral cavity contact to support teeth, gums, and fresh breath.',
    image: '/images/image copy 33.png',
    imageAlt: 'Oral microbiome and fresh breath confidence',
  },
] as const

const CORPORATE_PROGRAMS = [
  {
    number: '01',
    title: 'Gut Health & Absorption',
    product: 'ABSORB',
    quote: 'Supports intestinal barrier and gut health while aiding daily nutrient absorption.',
    benefits: [
      'Supports intestinal barrier and gut health',
      'Helps nutrient absorption',
      'Ideal for busy workplace schedules',
    ],
    image: '/PRODUCTS/cards/absorb.png',
    imageAlt: 'ZUSTLife ABSORB daily sachet for gut health and nutrient absorption',
    href: '#absorb',
  },
  {
    number: '02',
    title: 'Digestive Comfort',
    product: 'GUT RELIEF',
    quote: 'Gentle daily support for bowel regularity and digestive comfort.',
    benefits: [
      'Supports regular bowel movement',
      'Helps reduce gas & bloating',
      'Promotes digestive comfort',
    ],
    image: '/PRODUCTS/cards/gut-relief.png',
    imageAlt: 'ZUSTLife GUT RELIEF daily sachet for digestive comfort',
    href: '#gut-relief',
  },
  {
    number: '03',
    title: 'Oral Health',
    product: 'ORALBIOME',
    quote: 'Targeted probiotic lozenges for microbiome balance and fresh breath.',
    benefits: [
      'Supports healthy oral microbiome',
      'Fresh breath',
      'Teeth & gum wellness',
    ],
    image: '/PRODUCTS/cards/oralbiome.png',
    imageAlt: 'ZUSTLife ORALBIOME probiotic lozenges for oral health',
    href: '#oralbiome',
  },
  {
    number: '04',
    title: 'Sleep & Calm',
    product: 'SLEEPCALM',
    quote: 'Fast-dissolving relaxation support for high-stress workdays.',
    benefits: [
      'Supports better sleep maintenance',
      'Helps relaxation and calmer mind',
      'Ideal for high-stress work life',
    ],
    image: '/PRODUCTS/cards/sleepcalm.png',
    imageAlt: 'ZUSTLife SLEEPCALM oral strips for sleep and calm',
    href: '#sleepcalm',
  },
  {
    number: '05',
    title: 'Digital Eye Health',
    product: 'SCREEN EYE',
    quote: 'Daily visual nutrition engineered for screen-intensive teams.',
    benefits: [
      'Supports eye comfort during screen use',
      'Helps reduce eye fatigue',
      'Supports long-term visual health',
    ],
    image: '/PRODUCTS/cards/screen-eye.png',
    imageAlt: 'ZUSTLife SCREEN EYE oral strips for digital eye health',
    href: '#screen-eye',
  },
] as const

const ORGANISATION_BENEFITS = [
  {
    title: 'Healthier Employees',
    description: 'Targeted daily nutrition designed to support everyday immunity, gut, and sleep health.',
  },
  {
    title: 'Improved Productivity',
    description: 'Sustained focus and reduced screen fatigue for sharper daily performance.',
  },
  {
    title: 'Reduced Absenteeism',
    description: 'Consistent wellness habits that help teams feel their best all year round.',
  },
  {
    title: 'Higher Engagement',
    description: 'Meaningful workplace care that boosts morale, retention, and daily energy.',
  },
  {
    title: 'Lower Healthcare Costs',
    description: 'Preventive nutritional support that complements long-term employee wellbeing.',
  },
  {
    title: 'Stronger Workplace Culture',
    description: 'Demonstrates genuine commitment to people-first, sustainable performance.',
  },
] as const

const PRICING_POINTS = [
  'Attractive corporate discounts on all ZUST Life products',
  'Flexible program options based on your organisation size',
  'Customised wellness packs and branding (on request)',
  'Dedicated account support and fulfilment',
] as const

const HOW_IT_WORKS_STEPS = [
  {
    number: '1',
    title: '1. Understand Your Needs',
    description: 'Discuss your workforce size, health priorities and goals.',
  },
  {
    number: '2',
    title: '2. Recommend Solutions',
    description: 'We suggest the right ZUST products and program.',
  },
  {
    number: '3',
    title: '3. Special Pricing',
    description: 'Get best discounted pricing for your organisation.',
  },
  {
    number: '4',
    title: '4. Employee Kits',
    description: 'We supply and deliver customised wellness kits.',
  },
  {
    number: '5',
    title: '5. Engagement & Support',
    description: 'Awareness material, webinars and ongoing support.',
  },
] as const

const WORKPLACE_PILLARS = [
  {
    title: 'Digital Eye & Screen Fatigue Support',
    product: 'SCREEN EYE® Oral Strips',
    description:
      'Support teams spending 8+ hours daily on screens with targeted lutein, zeaxanthin, astaxanthin, and maqui berry.',
  },
  {
    title: 'Sustained Focus & Gut Balance',
    product: 'ABSORB® & GUT RELIEF® Sachets',
    description:
      'Combat midday sluggishness and digestive discomfort with convenient desk-ready daily sachets.',
  },
  {
    title: 'Restorative Sleep & Calm',
    product: 'SLEEPCALM® Oral Strips',
    description:
      'Help high-performance teams unwind naturally after demanding workdays for sharper next-day clarity.',
  },
]

const HR_TESTIMONIALS = [
  {
    quote:
      'Our team feels more energetic and focused. The ZUST wellness program has made a real difference in our employee well-being.',
    author: '– HR Head, IT Services Company',
  },
  {
    quote:
      'The screen-fatigue and sleep kits were effortless to roll out across our hybrid teams and saw strong adoption from week one.',
    author: '– VP People & Culture, FinTech Enterprise',
  },
  {
    quote:
      'Customised packs and responsive account support made ZUST Life our most practical employee well-being partner.',
    author: '– Director of HR Operations, SaaS Organisation',
  },
] as const

export function CorporateWellnessPage() {
  const rootRef = useRef<HTMLDivElement>(null)
  const [activeChallenge, setActiveChallenge] = useState(0)
  const [selectedProgramIndex, setSelectedProgramIndex] = useState(0)
  const [testimonialIndex, setTestimonialIndex] = useState(0)
  const [enquiryOpen, setEnquiryOpen] = useState(false)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const targets = Array.from(root.querySelectorAll<HTMLElement>('[data-cw-reveal]'))
    if (!targets.length) return

    const revealInView = () => {
      const limit = window.innerHeight + 100
      targets.forEach((el) => {
        if (el.classList.contains('is-visible')) return
        const rect = el.getBoundingClientRect()
        if (rect.top <= limit) {
          el.classList.add('is-visible')
        }
      })
    }

    revealInView()

    if (typeof IntersectionObserver === 'undefined') {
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
      { threshold: 0.01, rootMargin: '100px 0px 100px 0px' },
    )

    targets.forEach((el) => observer.observe(el))
    window.addEventListener('scroll', revealInView, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', revealInView)
    }
  }, [])

  return (
    <div ref={rootRef} className="flex flex-col bg-[#F7F3E9] text-[#3E6F3A]">
      {/* Corporate Hero Banner */}
      <section
        aria-labelledby="corporate-hero-heading"
        className="relative flex min-h-[340px] w-full flex-col justify-center overflow-hidden bg-[#3E6F3A] text-white sm:min-h-[370px] md:min-h-[400px] lg:min-h-[430px]"
      >
        <img
          src="/images/corporate-wellness-hero-v2.jpg"
          alt="Corporate professionals in a sunlit modern office with indoor greenery, water glasses, and daily nutrition sachets"
          decoding="async"
          className="cw-hero-zoom absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Left-to-Right Green Editorial Scrim for Crisp Left Text & Clear Right Photography */}
        <div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(62,111,58,0.92)_0%,rgba(62,111,58,0.72)_38%,rgba(62,111,58,0.22)_72%,rgba(62,111,58,0.08)_100%)]"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-center px-4 py-8 sm:px-6 sm:py-10 lg:px-10 lg:py-11">
          {/* Top-Left: Trust Pill + Large Serif Headline */}
          <div className="max-w-xl">
            <div className="animate-fade-up flex flex-wrap items-center gap-3">
              <EyebrowBadge hero>CORPORATE WELLNESS</EyebrowBadge>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#3E6F3A]/60 px-3 py-1 text-[11px] font-medium text-white/95 backdrop-blur-xs">
                <span className="text-[#E66C00]" aria-hidden="true">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
                <span>Workplace Nutrition Programs</span>
              </span>
            </div>

            <h1
              id="corporate-hero-heading"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              className="mt-4 text-3xl font-semibold leading-[1.06] tracking-tight text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.35)] sm:text-5xl lg:text-[3.5rem]"
            >
              <span className="animate-fade-up-delay-1 block">Healthier People.</span>
              <span className="animate-fade-up-delay-2 mt-1 block italic font-medium text-[#E66C00]">
                Better Workdays.
              </span>
            </h1>
          </div>

          {/* Bottom Row: Left Copy + CTA */}
          <div className="mt-5 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-md">
              <p className="animate-fade-up-delay-3 text-sm leading-relaxed text-white/95 drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)] sm:text-[15px]">
                Targeted nutrition programs for a healthier, more productive workforce &mdash; built
                around real workplace health needs.
              </p>

              <div className="animate-fade-up-delay-4 mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setEnquiryOpen(true)}
                  className="group inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full border border-[#E66C00]/35 bg-[#FFF2E2] px-7 py-3 text-xs font-bold text-[#3E6F3A] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFE4C4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E66C00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#3E6F3A] sm:text-[13px]"
                >
                  <span>Partner with Us</span>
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
        </div>
      </section>

      {/* Four Corporate Wellness Benefits Strip (Below Hero) */}
      <section aria-label="Corporate wellness benefits" className="w-full border-b border-[#3E6F3A]/10 bg-[#EAE8E0] py-7 sm:py-8">
        <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {HERO_BENEFITS.map((benefit, idx) => (
              <div
                key={benefit.title}
                data-cw-reveal=""
                style={{ transitionDelay: `${idx * 70}ms` }}
                className="flex items-start gap-4"
              >
                <span className="mt-0.5 shrink-0 text-[#3E6F3A]/85" aria-hidden="true">
                  {idx === 0 && (
                    <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                    </svg>
                  )}
                  {idx === 1 && (
                    <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                      <polyline points="16 7 22 7 22 13" />
                    </svg>
                  )}
                  {idx === 2 && (
                    <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                  )}
                  {idx === 3 && (
                    <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                  )}
                </span>
                <div>
                  <h2 className="text-sm font-bold leading-snug text-[#3E6F3A]">
                    {benefit.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#4A5249]">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Corporate Wellness with ZUST Life? — 5 Expanding Workplace Challenge Panels */}
      <section className="w-full bg-[#F7F3E9] py-9 sm:py-11">
        <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div data-cw-reveal="" className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <EyebrowBadge>WHY ZUST Life?</EyebrowBadge>
              <h2
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                className="mt-1.5 text-2xl font-semibold leading-[1.16] tracking-tight text-[#3E6F3A] sm:text-3xl lg:text-[2.25rem]"
              >
                Why Corporate Wellness{' '}
                <span className="font-semibold leading text-[#3E6F3A]">with ZUST Life?</span>
              </h2>
              <p className="mt-2.5 text-xs leading-relaxed text-[#4A5249] sm:text-sm">
                Modern work life brings unique health challenges. Our targeted nutrition solutions
                help employees address real needs &mdash; from gut health and digestion to better
                sleep and digital eye care.
              </p>
            </div>
          </div>

          {/* Desktop 5-Panel Expanding Accordion Strip */}
          <div data-cw-reveal="" className="mt-8 hidden h-[350px] gap-3 md:flex">
            {WORKPLACE_CHALLENGES.map((item, idx) => {
              const isActive = activeChallenge === idx
              return (
                <button
                  key={item.number}
                  type="button"
                  onClick={() => setActiveChallenge(idx)}
                  onMouseEnter={() => setActiveChallenge(idx)}
                  aria-expanded={isActive}
                  className={`group relative flex h-full cursor-pointer flex-col justify-between overflow-hidden rounded-2xl text-left transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E66C00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F3E9] ${
                    isActive ? 'flex-[2.8]' : 'flex-[0.75]'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ${
                      isActive ? 'scale-100' : 'scale-105 group-hover:scale-100'
                    }`}
                  />
                  <div
                    className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
                      isActive
                        ? 'bg-gradient-to-t from-[#3E6F3A]/85 via-[#3E6F3A]/35 to-[#3E6F3A]/15'
                        : 'bg-[#3E6F3A]/40 group-hover:bg-[#3E6F3A]/25'
                    }`}
                    aria-hidden="true"
                  />

                  {/* Top Pill / Number */}
                  <div className="relative z-10 flex items-center justify-between p-4 sm:p-5">
                    {isActive && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-[#3E6F3A]/65 px-3 py-1 text-[10.5px] font-semibold tracking-wider text-white backdrop-blur-sm">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#E66C00]" aria-hidden="true" />
                        <span>{item.product}</span>
                      </span>
                    )}
                  </div>

                  {/* Bottom Title & Description */}
                  <div className="relative z-10 p-5 sm:p-6">
                    {isActive ? (
                      <>
                        <h3
                          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                          className="text-xl font-semibold leading-snug text-white sm:text-2xl"
                        >
                          {item.title}
                        </h3>
                        <p className="mt-1.5 max-w-md text-xs leading-relaxed text-white/85 sm:text-[13px]">
                          {item.description}
                        </p>
                      </>
                    ) : (
                      <span className="block truncate text-xs font-semibold text-white/90">
                        {item.title}
                      </span>
                    )}
                  </div>
                </button>
              )
            })}
          </div>

          {/* Mobile Clean Vertical Stack */}
          <div className="mt-6 grid grid-cols-1 gap-3.5 md:hidden">
            {WORKPLACE_CHALLENGES.map((item) => (
              <article
                key={item.number}
                className="relative flex min-h-[160px] flex-col justify-between overflow-hidden rounded-2xl p-5 text-white"
              >
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3E6F3A]/85 via-[#3E6F3A]/35 to-[#3E6F3A]/15"
                  aria-hidden="true"
                />
                <span className="relative z-10 self-start rounded-full border border-white/30 bg-[#3E6F3A]/65 px-3 py-1 text-[10px] font-semibold text-white backdrop-blur-sm">
                  {item.product}
                </span>
                <div className="relative z-10 mt-6">
                  <h3
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    className="text-lg font-semibold text-white"
                  >
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-white/85">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Workplace Solutions */}
      <section id="workplace-solutions" className="w-full scroll-mt-20 bg-[#3E6F3A] py-9 text-white sm:py-11">
        <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <h2
            data-cw-reveal=""
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            className="text-2xl font-semibold tracking-tight text-white sm:text-3xl"
          >
            Built for Modern Workforces
          </h2>

          <div className="mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-3 md:overflow-visible md:pb-0">
            {WORKPLACE_PILLARS.map((item, idx) => (
              <article
                key={item.title}
                data-cw-reveal=""
                style={{ transitionDelay: `${idx * 90}ms` }}
                className="w-[80vw] max-w-[300px] shrink-0 snap-start rounded-2xl border border-white/15 bg-white/8 p-5 backdrop-blur-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#E66C00]/45 hover:bg-white/12 md:w-auto md:max-w-none"
              >
                <span className="inline-block rounded-full border border-white/25 border border-[#E66C00]/35 bg-[#FFF2E2] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#3E6F3A]">
                  {item.product}
                </span>
                <h3 className="mt-3 text-base font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#E8EFE8]/85 sm:text-[13px]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Corporate Wellness Programs (Featured Left + 2, 2, 1 Cards Right) */}
      <section className="w-full bg-[#EAE6DC] py-8 sm:py-10">
        <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8">
          {/* Editorial Header with Inline Pill Image */}
          <div data-cw-reveal="">
            <EyebrowBadge>OUR CORPORATE WELLNESS PROGRAMS</EyebrowBadge>

            <h2
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-2xl font-semibold leading-[1.16] tracking-tight text-[#3E6F3A] sm:text-3xl lg:flex-nowrap lg:whitespace-nowrap lg:text-[2.25rem]"
            >
              <span>Five Focused Solutions for a</span>
              <span className="inline-flex h-8 w-20 shrink-0 overflow-hidden rounded-full border-2 border-white shadow-sm sm:h-10 sm:w-24">
                <img
                  src="/images/corporate-wellness-hero.jpg"
                  alt=""
                  aria-hidden="true"
                  className="h-full w-full object-cover object-center"
                />
              </span>
              <span className="font-semibold leading text-[#3E6F3A]">Healthier Workforce</span>
            </h2>

            <p className="mt-2 max-w-xl text-xs leading-relaxed text-[#4A5249] sm:text-sm">
              Choose the right program or a combination based on your organisation&apos;s needs.
            </p>
          </div>

          {/* 1 Large Featured Program (Left) + 5 Interactive Program Cards (Right) */}
          <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-stretch">
            {/* Left Featured Program (Updates dynamically on right card click) */}
            {(() => {
              const featured = CORPORATE_PROGRAMS[selectedProgramIndex]
              return (
                <a
                  key={featured.number}
                  href={featured.href}
                  className="animate-fade-up group relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-3xl border-2 border-white bg-[#3E6F3A] p-5 text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl lg:col-span-5"
                >
                  <img
                    src={featured.image}
                    alt={featured.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3E6F3A]/95 via-[#3E6F3A]/45 to-[#3E6F3A]/20"
                    aria-hidden="true"
                  />

                  <div className="relative z-10 flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#3E6F3A]/75 px-3.5 py-1.5 text-[11px] font-semibold tracking-wider text-white backdrop-blur-sm">
                      <span className="h-2 w-2 rounded-full bg-[#E66C00]" aria-hidden="true" />
                      <span>PRODUCT: {featured.product}</span>
                    </span>
                  </div>

                  <div className="relative z-10 flex items-end justify-between gap-4">
                    <div className="min-w-0">
                      <p
                        style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                        className="text-sm italic leading-snug text-white/95 sm:text-base"
                      >
                        &ldquo;{featured.quote}&rdquo;
                      </p>

                      <h3
                        style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                        className="mt-3 text-2xl font-semibold leading-tight text-white"
                      >
                        {featured.title}
                      </h3>

                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {featured.benefits.map((b) => (
                          <span
                            key={b}
                            className="rounded-full bg-white/15 px-2.5 py-1 text-[10.5px] font-medium text-white/95 backdrop-blur-xs"
                          >
                            {b}
                          </span>
                        ))}
                      </div>
                    </div>

                    <span
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-sm font-bold text-[#3E6F3A] shadow-sm transition-transform duration-200 group-hover:translate-x-1"
                      aria-label={`Learn More about ${featured.title}`}
                    >
                      &rarr;
                    </span>
                  </div>
                </a>
              )
            })()}

            {/* Right 2, 2, 1 Grid: 01..05 (Click to switch Left Featured Card) */}
            <div data-cw-reveal="" className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
              {CORPORATE_PROGRAMS.map((prog, idx) => {
                const isSelected = selectedProgramIndex === idx
                const isLast = idx === CORPORATE_PROGRAMS.length - 1
                return (
                  <article
                    key={prog.number}
                    onMouseEnter={() => setSelectedProgramIndex(idx)}
                    className={`group flex flex-col justify-between gap-2.5 rounded-2xl border bg-white p-3.5 text-left transition-all duration-200 ${
                      isLast ? 'sm:col-span-2 sm:flex-row sm:items-center' : ''
                    } ${
                      isSelected
                        ? 'border-[#3E6F3A] shadow-md ring-1 ring-[#3E6F3A]/20'
                        : 'border-[#3E6F3A]/8 shadow-xs hover:-translate-y-0.5 hover:border-[#3E6F3A]/30 hover:shadow-md'
                    }`}
                  >
                    <button
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelectedProgramIndex(idx)}
                      className={`flex cursor-pointer items-start gap-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3E6F3A] rounded-xl ${
                        isLast ? 'sm:flex-1 sm:items-center' : 'w-full'
                      }`}
                    >
                      <div className="h-14 w-16 shrink-0 overflow-hidden rounded-xl bg-[#F7F3E9]">
                        <img
                          src={prog.image}
                          alt={prog.imageAlt}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <span className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#E66C00]">
                          {prog.product}
                        </span>

                        <h3
                          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                          className="mt-0.5 text-[15px] font-semibold leading-snug text-[#3E6F3A]"
                        >
                          {prog.title}
                        </h3>
                      </div>
                    </button>

                    <div className={`flex items-end justify-between gap-2 ${isLast ? 'sm:shrink-0' : 'mt-1'}`}>
                      <div className={`flex flex-wrap gap-1 ${isLast ? 'sm:hidden' : ''}`}>
                        {prog.benefits.slice(0, 2).map((b) => (
                          <span
                            key={b}
                            className="rounded-full bg-[#F5EFE8] px-2 py-0.5 text-[10px] font-medium text-[#5B493E]"
                          >
                            {b}
                          </span>
                        ))}
                      </div>

                      <a
                        href={prog.href}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-full py-0.5 pl-1.5 text-[10.5px] font-semibold text-[#3E6F3A] transition-opacity hover:opacity-85"
                      >
                        <span className={isLast ? 'inline' : 'hidden xl:inline'}>Learn More</span>
                        <span
                          className={`inline-flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold transition-all duration-200 group-hover:translate-x-0.5 ${
                            isSelected
                              ? 'bg-[#E66C00] text-white'
                              : 'bg-[#3E6F3A] text-white'
                          }`}
                          aria-hidden="true"
                        >
                          &rarr;
                        </span>
                      </a>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Program Benefits for Your Organisation (Full-Width Dark Band) */}
      <section className="w-full bg-[#3E6F3A] py-9 text-white sm:py-11">
        <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8">
          {/* Centered Header + Accent Underline */}
          <div data-cw-reveal="" className="mx-auto max-w-2xl text-center">
            <EyebrowBadge hero>PROGRAM BENEFITS FOR YOUR ORGANISATION</EyebrowBadge>
            <h2
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              className="mt-1.5 text-2xl font-semibold leading-tight tracking-tight text-white sm:text-3xl"
            >
              Program Benefits{' '}
              <span className="italic font-medium text-[#E66C00]">for Your Organisation</span>
            </h2>
            <div className="mx-auto mt-2.5 h-0.5 w-10 rounded-full bg-[#E66C00]" aria-hidden="true" />
            <p className="mt-2.5 text-xs leading-relaxed text-[#E8EFE8]/85 sm:text-sm">
              A healthier workforce creates a stronger, more productive organisation.
            </p>
          </div>

          {/* 6-Column Full-Width Strip with Vertical Hairline Dividers */}
          <div className="mt-7 grid grid-cols-1 gap-y-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 lg:divide-x lg:divide-white/15">
            {ORGANISATION_BENEFITS.map((item, idx) => (
              <div
                key={item.title}
                data-cw-reveal=""
                style={{ transitionDelay: `${idx * 65}ms` }}
                className="group flex flex-col items-start px-2 sm:px-4 lg:px-5 first:lg:pl-0 last:lg:pr-0"
              >
                <span
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E66C00]/30 bg-white/8 text-[#E66C00]"
                  aria-hidden="true"
                >
                  {idx === 0 && (
                    <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                    </svg>
                  )}
                  {idx === 1 && (
                    <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                      <polyline points="16 7 22 7 22 13" />
                    </svg>
                  )}
                  {idx === 2 && (
                    <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                  )}
                  {idx === 3 && (
                    <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                  )}
                  {idx === 4 && (
                    <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M15 9.5a3 3 0 0 0-6 0c0 2 6 1.5 6 4a3 3 0 0 1-6 0" />
                      <path d="M12 6.5v11" />
                    </svg>
                  )}
                  {idx === 5 && (
                    <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 3l2.4 5.1 5.6.8-4 3.9.9 5.5L12 15.6l-4.9 2.7.9-5.5-4-3.9 5.6-.8L12 3Z" />
                    </svg>
                  )}
                </span>

                <h3 className="mt-4 text-sm font-bold leading-snug text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#E8EFE8]/75">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Special Corporate Pricing */}
      <section className="w-full bg-[#F7F3E9] py-9 sm:py-11">
        <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Left-Side Editorial Image */}
            <div
              data-cw-reveal="scale"
              className="relative h-64 overflow-hidden rounded-3xl border border-[#3E6F3A]/10 bg-[#E3E4DC] shadow-md sm:h-72 lg:col-span-5 lg:h-auto"
            >
              <img
                src="/images/corporate-wellness-cinematic.jpg"
                alt="Corporate team members discussing employee wellness kits in a sunlit modern office"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-center"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3E6F3A]/35 via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>

            {/* Right: Eyebrow, Heading, 4 Pricing Benefits & Highlight Panel */}
            <div data-cw-reveal="right" className="flex flex-col justify-between gap-4 lg:col-span-7">
              <div>
                <EyebrowBadge>SPECIAL CORPORATE PRICING</EyebrowBadge>
                <h2
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  className="mt-1.5 text-2xl font-semibold leading-[1.16] tracking-tight text-[#3E6F3A] sm:text-3xl lg:text-[2.25rem]"
                >
                  Best Discounted Prices for Employee
                  <span className="mt-0.5 block font-semibold leading text-[#3E6F3A]">
                     Wellness Programs.
                  </span>
                </h2>

                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {PRICING_POINTS.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 rounded-xl border border-[#3E6F3A]/12 bg-white/75 px-3.5 py-2.5 text-xs font-medium leading-snug text-[#3E6F3A]/90 sm:text-[13px]"
                    >
                      <span
                        className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#E66C00]/60 bg-white text-[10px] font-bold text-[#E66C00]"
                        aria-hidden="true"
                      >
                        &#10003;
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Highlight Panel */}
              <div className="rounded-2xl bg-[#3E6F3A] p-5 text-white shadow-md sm:p-6">
                <div className="h-0.5 w-10 rounded-full bg-[#E66C00]" aria-hidden="true" />

                <div className="mt-3 flex flex-col gap-3">
                  <h3
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    className="text-base font-semibold leading-snug tracking-tight text-white sm:text-lg xl:text-[1.22rem] md:whitespace-nowrap"
                  >
                    The More People You Support ,{' '}
                    <span className="font-medium text-[#E66C00]">
                      The Greater the Value.
                    </span>
                  </h3>

                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <p className="max-w-md text-xs leading-relaxed text-[#E8EFE8]/85">
                      We offer special corporate pricing and volume-based discounts to make employee
                      wellness programs more accessible and impactful.
                    </p>

                    <button
                      type="button"
                      onClick={() => setEnquiryOpen(true)}
                      className="group inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-2 self-start rounded-full border border-[#E66C00]/35 bg-[#FFF2E2] px-5 py-2.5 text-xs font-bold text-[#3E6F3A] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFE4C4] sm:self-end"
                    >
                      <span>Get a Custom Quote</span>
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
            </div>
          </div>
        </div>
      </section>

      {/* 7. How Our Corporate Wellness Program Works */}
      <section className="w-full bg-[#E3E4DC]/70 py-9 sm:py-11">
        <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div data-cw-reveal="" className="mx-auto max-w-2xl text-center">
            <EyebrowBadge>HOW IT WORKS</EyebrowBadge>
            <h2
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              className="mt-2.5 text-2xl font-semibold leading-[1.16] tracking-tight text-[#3E6F3A] sm:text-3xl lg:text-[2.25rem]"
            >
              How Our Corporate Wellness Program Works
            </h2>
          </div>

          <div className="relative mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:grid-cols-5 lg:gap-4">
            {/* Horizontal connecting line on desktop */}
            <div
              className="pointer-events-none absolute left-10 right-10 top-6 hidden h-px bg-[#E66C00]/45 lg:block"
              aria-hidden="true"
            />

            {HOW_IT_WORKS_STEPS.map((step, idx) => (
              <article
                key={step.number}
                data-cw-reveal=""
                style={{ transitionDelay: `${idx * 75}ms` }}
                className="group relative flex w-[75vw] max-w-[270px] shrink-0 snap-start flex-col items-center rounded-2xl border border-[#3E6F3A]/10 bg-[#F7F3E9] p-4 text-center shadow-2xs transition-all duration-250 hover:-translate-y-1 hover:border-[#3E6F3A] hover:bg-[#3E6F3A] hover:shadow-md sm:w-auto sm:max-w-none"
              >
                <span
                  className="relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E66C00] bg-white text-xs font-bold text-[#3E6F3A] shadow-2xs transition-colors duration-200 group-hover:border-[#E66C00] group-hover:bg-[#E66C00] group-hover:text-white"
                  aria-hidden="true"
                >
                  &#10003;
                </span>
                <h3 className="mt-3 text-sm font-bold leading-snug text-[#3E6F3A] transition-colors duration-200 group-hover:text-white">
                  {step.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#4A5249] transition-colors duration-200 group-hover:text-[#E8EFE8]/85">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8 & 9. Final CTA + Testimonials Split Banner */}
      <section className="w-full bg-[#F7F3E9] py-9 sm:py-11">
        <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-stretch">
            {/* Left: Final CTA Card */}
            <div
              data-cw-reveal="left"
              className="relative flex flex-col justify-center overflow-hidden rounded-2xl bg-[#3E6F3A] p-7 text-white shadow-md sm:p-8 lg:col-span-5"
            >
              <img
                src="/images/cta-botanical-bg.jpg"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#3E6F3A]/92 via-[#3E6F3A]/85 to-[#3E6F3A]/75"
                aria-hidden="true"
              />

              <div id="corporate-proposal" className="relative z-10 scroll-mt-24">
                <h2
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  className="text-2xl font-semibold leading-tight tracking-tight text-white sm:text-[1.75rem]"
                >
                  Let&apos;s Build a
                  <span className="mt-0.5 block">Healthier Workforce Together.</span>
                </h2>
                <p className="mt-2.5 max-w-sm text-xs leading-relaxed text-[#E8EFE8]/85 sm:text-[13px]">
                  Partner with ZUST Life for a customised corporate wellness program.
                </p>

                <button
                  type="button"
                  onClick={() => setEnquiryOpen(true)}
                  className="group mt-5 inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-[#E66C00]/35 bg-[#FFF2E2] px-6 py-2.5 text-xs font-bold text-[#3E6F3A] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFE4C4] sm:text-[13px]"
                >
                  <span>Enquire Now</span>
                  <span
                    className="transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    &rarr;
                  </span>
                </button>
              </div>
            </div>

            {/* Right: What HR Leaders Say Testimonial Card */}
            <div
              data-cw-reveal="right"
              className="relative flex min-h-[250px] flex-col justify-between overflow-hidden rounded-2xl border border-[#3E6F3A]/10 bg-[#F3F5F2] p-7 shadow-xs sm:p-8 lg:col-span-7"
            >
              {/* Right-Side Portrait Image with Smooth Left Fade */}
              <div
                className="pointer-events-none absolute inset-y-0 right-0 hidden w-[46%] sm:block"
                aria-hidden="true"
              >
                <img
                  src="/images/life-focus.jpg"
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-[68%_20%]"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#F3F5F2] via-[#F3F5F2]/55 to-transparent" />
              </div>

              <div className="relative z-10 flex h-full flex-col justify-between sm:max-w-[65%]">
                <div>
                  <h2
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    className="text-xl font-semibold tracking-tight text-[#3E6F3A] sm:text-2xl"
                  >
                    What HR Leaders Say
                  </h2>

                  <div key={testimonialIndex} className="animate-fade-up mt-4 flex items-start gap-2.5">
                    <span
                      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                      className="select-none text-4xl leading-none text-[#3E6F3A]/15"
                      aria-hidden="true"
                    >
                      &ldquo;
                    </span>
                    <div>
                      <blockquote className="text-xs leading-relaxed text-[#2C3A33] sm:text-[13px]">
                        &ldquo;{HR_TESTIMONIALS[testimonialIndex].quote}&rdquo;
                      </blockquote>
                      <p className="mt-2.5 text-xs font-medium text-[#5B6B73]">
                        {HR_TESTIMONIALS[testimonialIndex].author}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Pagination Dots */}
                <div className="mt-5 flex items-center gap-1.5" aria-label="Testimonial slides">
                  {HR_TESTIMONIALS.map((item, idx) => (
                    <button
                      key={item.author}
                      type="button"
                      onClick={() => setTestimonialIndex(idx)}
                      aria-label={`Show testimonial ${idx + 1}`}
                      className={`h-1.5 cursor-pointer rounded-full transition-all duration-200 ${
                        idx === testimonialIndex
                          ? 'w-5 bg-[#3E6F3A]'
                          : 'w-1.5 bg-[#3E6F3A]/25 hover:bg-[#3E6F3A]/50'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Prev / Next Carousel Buttons */}
              <div className="relative z-20 mt-4 flex items-center gap-2 self-end sm:absolute sm:bottom-5 sm:right-5 sm:mt-0">
                <button
                  type="button"
                  onClick={() =>
                    setTestimonialIndex(
                      (prev) => (prev - 1 + HR_TESTIMONIALS.length) % HR_TESTIMONIALS.length,
                    )
                  }
                  aria-label="Previous testimonial"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#3E6F3A]/10 bg-white text-xs font-bold text-[#3E6F3A] shadow-sm transition-colors hover:bg-[#3E6F3A] hover:text-white"
                >
                  &lsaquo;
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setTestimonialIndex((prev) => (prev + 1) % HR_TESTIMONIALS.length)
                  }
                  aria-label="Next testimonial"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#3E6F3A]/10 bg-white text-xs font-bold text-[#3E6F3A] shadow-sm transition-colors hover:bg-[#3E6F3A] hover:text-white"
                >
                  &rsaquo;
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <EnquiryModal
        isOpen={enquiryOpen}
        eyebrow="CORPORATE WELLNESS"
        title="Request a Corporate Proposal"
        description="Share your team size and focus areas. Our wellness specialists will prepare a tailored ZUSTLife workplace program."
        organizationLabel="Company Name"
        organizationPlaceholder="Your company"
        optionLabel="Team Size"
        options={['25–100 employees', '100–500 employees', '500–2,000 employees', '2,000+ employees']}
        submitLabel="Request Proposal"
        onClose={() => setEnquiryOpen(false)}
      />
    </div>
  )
}