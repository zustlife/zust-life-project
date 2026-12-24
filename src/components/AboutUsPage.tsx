import { useEffect, useRef } from 'react'
import { EyebrowBadge } from './EyebrowBadge'

interface AboutUsPageProps {
  onNavigateToSection: (sectionId: string) => void
}

const ZUST_ACRONYM = [
  { letter: 'Z', word: 'Zeal', detail: 'A passion to create healthier lives.' },
  { letter: 'U', word: 'Understanding', detail: 'Deep knowledge of human nutrition needs.' },
  { letter: 'S', word: 'Science', detail: 'Evidence-led formulations and innovation.' },
  { letter: 'T', word: 'Trust', detail: 'Our commitment to quality, safety and transparency.' },
] as const

const PURPOSE_VISION_MISSION = [
  {
    title: 'Our Purpose',
    icon: 'target',
    description:
      'To provide innovative, evidence-based nutritional solutions that improve the health and well-being of individuals, families and communities.',
  },
  {
    title: 'Our Vision',
    icon: 'eye',
    description:
      'To become a trusted global nutraceutical brand from India, recognized for scientific integrity, innovation and meaningful health impact.',
  },
  {
    title: 'Our Mission',
    icon: 'flag',
    description:
      'To deliver high-quality, clinically supported nutritional products that are accessible, effective and designed for modern lifestyles across all life stages.',
  },
] as const

const HERO_BADGES = [
  { label: 'Science Led', icon: 'leaf' },
  { label: 'People Focused', icon: 'users' },
  { label: 'Innovation Driven', icon: 'lightbulb' },
  { label: 'Healthier Lives', icon: 'heart' },
] as const

const QUALITY_STAT_BAR = [
  { value: 'Clinically Studied', label: 'Backed by Human Clinical Research' },
  { value: 'Evidence-Led', label: 'Right Ingredients in the Right Doses' },
  { value: 'US FDA · GMP · FSSAI', label: 'World-Class Manufacturing Standards' },
  { value: '100% Tested', label: 'Rigorous Stability & Transparency' },
] as const

const SCIENCE_QUALITY_CARDS = [
  {
    title: 'Clinically Studied Ingredients',
    description: 'Backed by human clinical research',
    icon: 'stethoscope',
    image: '/images/philosophy-clinical-evidence.jpg',
    imagePosition: 'object-[center_38%]',
  },
  {
    title: 'Evidence-Led Formulations',
    description: 'Right ingredients in the right doses',
    icon: 'cog',
    image: '/images/rd-formulations.jpg',
    imagePosition: 'object-[center_60%]',
  },
  {
    title: 'World-Class Manufacturing',
    description: 'US FDA Registered · GMP Certified · FSSAI Compliant',
    icon: 'factory',
    image: '/images/image%20copy%2015.png',
    imagePosition: 'object-[center_25%]',
  },
  {
    title: 'Quality & Safety Assurance',
    description: 'Rigorous testing, stability and transparency',
    icon: 'shield',
    image: '/images/philosophy-quality-stability.jpg',
    imagePosition: 'object-[center_32%]',
  },
] as const

const LEADERSHIP_POINTS = [
  { label: 'Deep knowledge in Nutrition & Life Sciences', icon: 'brain' },
  { label: 'Research-driven approach to develop innovative products', icon: 'flask' },
  { label: 'Strong understanding of Indian and global health needs', icon: 'globe' },
  { label: 'Focused on bringing world-class products to the public', icon: 'users' },
] as const

const WHO_WE_SERVE = [
  {
    title: 'Individuals & Families',
    description: 'Targeted nutrition for every stage of life.',
    image: '/images/image%20copy%2018.png',
    imageAlt: 'Individuals and families enjoying targeted daily nutrition',
    sectionId: 'products',
    icon: 'heart',
  },
  {
    title: 'Healthcare Professionals',
    description: 'Science-backed products to support better patient outcomes.',
    image: '/images/image%20copy%2017.png',
    imageAlt: 'Physicians and healthcare professionals reviewing clinical nutrition',
    sectionId: 'healthcare-professionals',
    icon: 'doctor',
  },
  {
    title: 'Corporate Wellness',
    description: 'Healthy employees. More productive workplaces.',
    image: '/images/corporate-wellness-india.jpg',
    imageAlt: 'Corporate team collaborating in a modern sunlit workplace',
    sectionId: 'corporate-wellness',
    icon: 'corporate',
  },
  {
    title: 'A Healthier India',
    description: 'Making quality nutrition accessible to more people.',
    image: '/images/corporate-wellness-hero.jpg',
    imageAlt: 'Healthy active adults across India',
    sectionId: 'our-science',
    icon: 'india',
  },
] as const

const CLOSING_PILLARS = [
  { label: 'Better Health', icon: 'heart' },
  { label: 'More Energy', icon: 'energy' },
  { label: 'Greater Wellness', icon: 'leaf' },
  { label: 'Brighter Tomorrows', icon: 'users' },
] as const

function AboutIcon({ icon, className = 'h-5 w-5' }: { icon: string; className?: string }) {
  switch (icon) {
    case 'leaf':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
          <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
        </svg>
      )
    case 'users':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      )
    case 'heart':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        </svg>
      )
    case 'target':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="5" />
          <circle cx="12" cy="12" r="1.5" />
        </svg>
      )
    case 'eye':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      )
    case 'flag':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
          <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
        </svg>
      )
    case 'brain':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 4.44-1.04Z" />
          <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-4.44-1.04Z" />
        </svg>
      )
    case 'flask':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2" />
          <path d="M8.5 2h7M7 16h10" />
        </svg>
      )
    case 'globe':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20" />
        </svg>
      )
    case 'energy':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      )
    case 'lightbulb':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
          <path d="M9 18h6M10 22h4" />
        </svg>
      )
    case 'stethoscope':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3" />
          <path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4" />
          <circle cx="20" cy="10" r="2" />
        </svg>
      )
    case 'cog':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
        </svg>
      )
    case 'factory':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
          <path d="M17 18h1M12 18h1M7 18h1" />
        </svg>
      )
    case 'shield':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      )
    case 'doctor':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="7" r="4" />
          <path d="M5.5 21a6.5 6.5 0 0 1 13 0M12 14v5M9.5 16.5h5" />
        </svg>
      )
    case 'corporate':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="2" width="16" height="20" rx="2" />
          <path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M8 10h.01" />
        </svg>
      )
    default:
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 21s-6-4.35-6-10a6 6 0 0 1 12 0c0 5.65-6 10-6 10Z" />
          <circle cx="12" cy="11" r="2" />
        </svg>
      )
  }
}

export function AboutUsPage({ onNavigateToSection }: AboutUsPageProps) {
  const rootRef = useRef<HTMLDivElement>(null)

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
      {/* 1. Centered Photographic Hero Banner (matching reference UI) */}
      <section
        aria-labelledby="about-hero-heading"
        className="relative flex min-h-[440px] w-full flex-col justify-end overflow-hidden bg-[#3E6F3A] text-white sm:min-h-[460px] md:min-h-[480px] min-[1040px]:h-[calc(100svh_-_82px)] min-[1040px]:min-h-[580px]"
      >
        <img
          src="/images/image%20copy%2019.png"
          alt="ZUSTLife collaborative wellness and clinical environment"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-[center_42%] sm:object-[center_40%]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3E6F3A]/88 via-[#3E6F3A]/38 via-[42%] to-[#3E6F3A]/10"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto flex w-full flex-1 flex-col items-center justify-end px-4 pb-10 pt-24 text-center sm:px-6 sm:pb-12 lg:px-10 lg:pb-14">
          <EyebrowBadge hero className="animate-fade-up">
            ABOUT ZUST LIFE
          </EyebrowBadge>
          <h1
            id="about-hero-heading"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            className="mt-2 text-3xl font-semibold leading-[1.1] tracking-tight text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)] sm:text-4xl lg:text-[3.1rem]"
          >
            <span className="animate-fade-up-delay-1 inline-block">Better Nutrition for</span>{' '}
            <span className="animate-fade-up-delay-2 inline-block text-[#E66C00]">
              Brighter Tomorrows.
            </span>
          </h1>
          <p className="animate-fade-up-delay-3 mt-3 max-w-2xl text-xs leading-relaxed text-white/95 drop-shadow-[0_1px_6px_rgba(0,0,0,0.5)] sm:text-sm">
            We are a science-driven nutraceutical company committed to bringing evidence-based,
            purpose-designed nutritional solutions to people across India and the world.
          </p>
          <p className="animate-fade-up-delay-4 mt-2 text-xs font-medium tracking-wide text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.5)]">
            Good Nutrition for a Healthier India.
          </p>

          <div className="animate-fade-up-delay-5 mt-4 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5">
            {HERO_BADGES.map((badge) => (
              <span
                key={badge.label}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E66C00]/45 bg-[#3E6F3A]/75 px-3 py-1.5 text-[11px] font-semibold text-white/95 backdrop-blur-xs"
              >
                <AboutIcon icon={badge.icon} className="h-3.5 w-3.5 text-[#E66C00]" />
                <span>{badge.label}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Overlapping Dual-Photo Collage + What is ZUST? (matching reference UI) */}
      <section className="w-full overflow-x-clip bg-[#F7F3E9] py-8 sm:py-10">
        <div className="mx-auto max-w-[1260px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left: Overlapping Dual-Photo Collage + Dark Stat Badge */}
            <div data-cw-reveal="left" className="relative pb-4 sm:pb-6 lg:col-span-6">
              <div className="group relative w-[84%] overflow-hidden rounded-2xl bg-[#E3E4DC] shadow-md">
                <img
                  src="/images/image%20copy%2020.png"
                  alt="Individuals enjoying everyday science-led nutrition"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover object-[50%_30%] transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              {/* Overlapping Secondary Photo */}
              <div className="group relative z-10 ml-auto -mt-16 w-[48%] overflow-hidden rounded-2xl border-4 border-[#F7F3E9] bg-[#E3E4DC] shadow-xl sm:-mt-24 sm:w-[46%]">
                <img
                  src="/images/image%20copy%2021.png"
                  alt="Botanical science and natural ingredients"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              {/* Dark Forest-Green Accent Stat Box */}
              <div className="absolute bottom-3 left-4 z-20 rounded-xl border-b-4 border-[#E66C00] bg-[#3E6F3A] px-6 py-3.5 text-white shadow-lg sm:bottom-5 sm:left-6">
                <p
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  className="text-2xl font-bold text-[#E66C00] sm:text-3xl"
                >
                  Z·U·S·T
                </p>
                <p className="mt-0.5 text-[11px] font-semibold tracking-wide text-white/90">
                  Zeal · Understanding · Science · Trust
                </p>
              </div>
            </div>

            {/* Right: What is ZUST? Content + Acronym + Quote + Gold CTA */}
            <div data-cw-reveal="right" className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <EyebrowBadge>WHAT IS ZUST?</EyebrowBadge>
                <span className="h-[2px] w-12 bg-[#E66C00]" aria-hidden="true" />
              </div>

              <h2
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                className="mt-2.5 text-2xl font-semibold leading-[1.16] tracking-tight text-[#3E6F3A] sm:text-3xl lg:text-[2.25rem]"
              >
                Smarter Nutrition.{' '}
                <span className="font-semibold text-[#3E6F3A]">Better Health.</span>
              </h2>

              <p className="mt-3 text-xs leading-relaxed text-[#4A5249] sm:text-sm">
                ZUST is derived from the words {' '}
                <strong className="text-[#3E6F3A]">
                  Zeal, Understanding, Science and Trust.
                </strong>
              </p>

              {/* Quoted Belief Callout */}
              <blockquote className="mt-4 rounded-r-lg border-l-2 border-[#E66C00] bg-white/85 px-4 py-3 text-xs  leading-relaxed text-[#3E6F3A]/90 shadow-sm sm:text-[13px]">
                &ldquo;ZUST represents our belief that the right nutrition, backed by science and
                delivered with care, can help every individual live a healthier, fuller life.&rdquo;
              </blockquote>

              {/* Z-U-S-T 4 Items */}
              <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {ZUST_ACRONYM.map((item) => (
                  <li
                    key={item.letter}
                    className="group -m-1 flex items-start gap-2.5 rounded-xl p-2 text-xs transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-white/75 hover:shadow-xs"
                  >
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#3E6F3A] text-[11px] font-bold text-[#E66C00] transition-transform duration-200 ease-out group-hover:scale-110">
                      {item.letter}
                    </span>
                    <span className="leading-snug text-[#4A5249]">
                      <strong className="block font-bold text-[#3E6F3A]">{item.word}</strong>
                      {item.detail}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-6">
                <a
                  href="#products"
                  onClick={(event) => {
                    event.preventDefault()
                    onNavigateToSection('products')
                  }}
                  className="group inline-flex items-center gap-2 rounded-md border border-[#E66C00]/35 bg-[#FFF2E2] px-6 py-3 text-xs font-bold text-[#3E6F3A] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFE4C4] hover:shadow-md"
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
          </div>
        </div>
      </section>

      {/* 3. Split Principles Band + Overlapping Target Emblem + 3 Stacked Cards + Stat Bar */}
      <section className="relative w-full overflow-x-clip bg-[#F7F3E9] pb-5">
        <div className="relative w-full overflow-hidden shadow-md">
          <div className="relative grid grid-cols-1 lg:grid-cols-12">
            {/* Left Dark Emerald Panel */}
            <div className="relative overflow-hidden bg-[#3E6F3A] px-6 py-7 text-white sm:px-10 sm:py-8 lg:col-span-5 lg:flex lg:flex-col lg:justify-center lg:py-8 lg:pl-10 lg:pr-20 xl:pl-14 xl:pr-24">
              <img
                src="/images/science-hero-bg.jpg"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-12"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-[#3E6F3A]/85"
                aria-hidden="true"
              />

              <div data-cw-reveal="left" className="relative z-10 max-w-lg">
                <EyebrowBadge hero>OUR PURPOSE, VISION &amp; MISSION</EyebrowBadge>

                <h2
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  className="mt-3 text-2xl font-bold leading-[1.14] tracking-tight text-white sm:text-3xl lg:text-[1.72rem] xl:text-[2rem]"
                >
                  <span className="block lg:whitespace-nowrap">Discover The Core</span>
                  <span className="mt-0.5 block text-[#E66C00] lg:whitespace-nowrap">
                    Principles That Guide Us
                  </span>
                </h2>

                <p
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  className="mt-2.5 text-sm font-medium italic leading-relaxed text-[#E66C00]/95 sm:text-base"
                >
                  Nutrition Rooted in Science.{' '}
                  <span className="text-white/95">Made for Real Lives.</span>
                </p>

                <p className="mt-2 text-[12.5px] leading-relaxed text-white/85 sm:text-[13px]">
                  Every ZUST Life formulation is built around clinical integrity, transparent
                  standards, and measurable daily health impact for modern lifestyles.
                </p>
              </div>
            </div>

            {/* Center Overlapping Target Emblem (Desktop Seam) */}
            <div
              data-cw-reveal="scale"
              aria-hidden="true"
              className="pointer-events-none hidden lg:absolute lg:left-[41.6667%] lg:top-1/2 lg:z-20 lg:flex lg:h-[148px] lg:w-[148px] lg:-translate-x-1/2 lg:-translate-y-1/2 lg:items-center lg:justify-center lg:rounded-full lg:bg-white lg:p-2.5 lg:shadow-[0_16px_38px_rgba(8,37,26,0.28)] xl:h-[164px] xl:w-[164px]"
            >
              <div className="flex h-full w-full items-center justify-center rounded-full border-[10px] border-[#E66C00]/85 bg-white p-2">
                <svg className="h-full w-full" viewBox="0 0 120 120" fill="none">
                  <circle cx="60" cy="60" r="46" fill="#3E6F3A" />
                  <circle cx="60" cy="60" r="35" fill="#FFFFFF" />
                  <circle cx="60" cy="60" r="24" fill="#3E6F3A" />
                  <circle cx="60" cy="60" r="13" fill="#FFFFFF" />
                  <circle cx="60" cy="60" r="6" fill="#E66C00" />
                  {/* Dart / Arrow hitting bullseye */}
                  <line
                    x1="62"
                    y1="58"
                    x2="100"
                    y2="20"
                    stroke="#3E6F3A"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                  <line
                    x1="62"
                    y1="58"
                    x2="100"
                    y2="20"
                    stroke="#E66C00"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <path d="M88 22L97 13L101 24L90 29L88 22Z" fill="#3E6F3A" />
                  <path d="M98 32L107 23L96 19L91 30L98 32Z" fill="#E66C00" />
                </svg>
              </div>
            </div>

            {/* Right Warm Sage/Cream Panel with 3 Horizontal Stacked Cards */}
            <div className="relative bg-[#EAEBE2] px-4 py-6 sm:px-8 sm:py-7 lg:col-span-7 lg:flex lg:flex-col lg:justify-center lg:py-7 lg:pl-0 lg:pr-8 xl:pr-12">
              <div className="flex flex-col gap-3">
                {PURPOSE_VISION_MISSION.map((item, idx) => {
                  const isHighlighted = idx === 1
                  return (
                    <div
                      key={item.title}
                      data-cw-reveal="right"
                      style={{ transitionDelay: `${idx * 90}ms` }}
                    >
                      <article
                        className={`group relative flex items-center gap-3.5 rounded-2xl px-4 py-3.5 transition-all duration-300 ease-out hover:-translate-y-1 sm:gap-4 sm:px-5 sm:py-3.5 lg:rounded-l-none lg:rounded-r-2xl lg:pl-26 xl:pl-28 ${
                          isHighlighted
                            ? 'bg-[#EED99D] text-[#3E6F3A] shadow-md hover:shadow-[0_16px_32px_-10px_rgba(230,108,0,0.42),0_8px_20px_-6px_rgba(8,37,26,0.22)] lg:ml-6'
                            : 'bg-transparent text-[#3E6F3A] lg:mr-5'
                        }`}
                      >
                        <span
                          className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 ease-out group-hover:scale-110 group-hover:-rotate-3 ${
                            isHighlighted
                              ? 'bg-[#3E6F3A] text-[#E66C00]'
                              : 'border border-[#3E6F3A]/15 bg-[#F7F3E9] text-[#3E6F3A]'
                          }`}
                          aria-hidden="true"
                        >
                          <AboutIcon icon={item.icon} className="h-5 w-5" />
                        </span>

                        <div className="min-w-0">
                          <h3
                            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                            className="text-base font-bold text-[#3E6F3A] sm:text-lg"
                          >
                            {item.title}
                          </h3>
                          <p className="mt-0.5 text-xs leading-snug text-[#3F4A42]">
                            {item.description}
                          </p>
                        </div>
                      </article>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Science & Quality Bar */}
        <div className="relative z-20 w-full border-b border-[#3E6F3A]/10 bg-transparent text-center text-[#3E6F3A]">
          <div
            data-cw-reveal="scale"
            className="mx-auto grid w-full max-w-[1400px] grid-cols-1 divide-y divide-[#3E6F3A]/15 px-4 py-4 sm:grid-cols-2 sm:divide-y-0 sm:px-6 lg:grid-cols-4 lg:divide-x lg:divide-[#3E6F3A]/18 lg:px-10"
          >
            {QUALITY_STAT_BAR.map((stat) => (
              <div
                key={stat.value}
                className="flex flex-col items-center justify-center px-4 py-2.5"
              >
                <p
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  className="text-lg font-bold text-[#3E6F3A] sm:text-xl"
                >
                  {stat.value}
                </p>
                <p className="mt-1 text-[11px] font-semibold text-[#3E6F3A]/85">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Two-Column Vertical Split Photos + Leadership Team Copy (matching reference UI) */}
      <section className="w-full bg-[#F7F3E9] py-7 sm:py-9">
        <div className="mx-auto max-w-[1260px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Leadership Copy + 4 Expertise Points + CTA */}
            <div data-cw-reveal="left" className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <EyebrowBadge>LEADERSHIP &amp; EXPERTISE</EyebrowBadge>
                <span className="h-[2px] w-12 bg-[#E66C00]" aria-hidden="true" />
              </div>

              <h2
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                className="mt-2.5 text-2xl font-semibold leading-[1.16] tracking-tight text-[#3E6F3A] sm:text-3xl lg:whitespace-nowrap lg:text-[1.85rem] xl:text-[1.95rem]"
              >
                A Leadership Team with Deep Expertise
              </h2>

              <p className="mt-3 text-xs leading-relaxed text-[#4A5249] sm:text-sm">
                Our management team brings decades of experience in nutrition, life sciences,
                healthcare and business, combined with a strong research mindset. We understand the
                science, the market and most importantly, the real health needs of people.
              </p>

              <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {LEADERSHIP_POINTS.map((point) => (
                  <li
                    key={point.label}
                    className="flex items-start gap-2.5 rounded-xl border border-[#3E6F3A]/10 bg-white/85 px-3.5 py-2.5 text-xs font-semibold text-[#3E6F3A]"
                  >
                    <span
                      className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#3E6F3A] text-[#E66C00]"
                      aria-hidden="true"
                    >
                      <AboutIcon icon={point.icon} className="h-3.5 w-3.5" />
                    </span>
                    <span className="leading-snug">{point.label}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6">
                <a
                  href="#our-science"
                  onClick={(event) => {
                    event.preventDefault()
                    onNavigateToSection('our-science')
                  }}
                  className="group inline-flex items-center gap-2 rounded-md border border-[#E66C00]/35 bg-[#FFF2E2] px-6 py-3 text-xs font-bold text-[#3E6F3A] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFE4C4]"
                >
                  <span>Our Scientific Philosophy</span>
                  <span
                    className="transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    &rarr;
                  </span>
                </a>
              </div>
            </div>

            {/* Right: Overlapping Photo Collage + Top-Right Stat Badge + Bottom-Right Arch Photo */}
            <div data-cw-reveal="right" className="relative pb-6 pr-2 pt-3 sm:pb-8 sm:pr-4 sm:pt-4 lg:col-span-6">
              {/* Main Large Rounded Photo */}
              <div className="group h-[300px] w-[86%] overflow-hidden rounded-2xl bg-[#E3E4DC] shadow-md sm:h-[360px] sm:w-[82%]">
                <img
                  src="/images/image%20copy%2017.png"
                  alt="ZUSTLife clinical and leadership team collaborating"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-[50%_20%] transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              {/* Top-Right Overlapping Leadership & Expertise Badge */}
              <div className="absolute right-0 top-0 z-10 flex items-center gap-3 overflow-hidden rounded-2xl border-4 border-[#F7F3E9] bg-[#3E6F3A] px-5 py-3.5 text-white shadow-lg sm:px-6 sm:py-4">
                <span
                  aria-hidden="true"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#E66C00]"
                >
                  <AboutIcon icon="award" className="h-5 w-5" />
                </span>
                <div className="leading-tight">
                  <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#E66C00]">
                    Leadership &amp;
                  </span>
                  <span className="mt-0.5 block text-xs font-bold uppercase tracking-[0.14em] text-white sm:text-[13px]">
                    Expertise
                  </span>
                </div>
              </div>

              {/* Bottom-Right Overlapping Arch-Topped Photo */}
              <div className="group absolute bottom-0 right-0 z-20 h-[185px] w-[48%] overflow-hidden rounded-t-full rounded-b-2xl border-[6px] border-[#F7F3E9] bg-[#E3E4DC] shadow-xl sm:h-[225px] sm:w-[46%]">
                <img
                  src="/images/leadership-team-meeting.jpg"
                  alt="ZUST Life leadership and research executives collaborating"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-[50%_25%] transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4.5 Science, Innovation and Quality (2x2 Photographic Grid matching reference UI) */}
      <section className="w-full border-t border-[#3E6F3A]/10 bg-[#F7F3E9] py-8 sm:py-10">
        <div className="mx-auto max-w-[1260px] px-4 sm:px-6 lg:px-10">
          {/* Centered Header */}
          <div data-cw-reveal="" className="mx-auto max-w-2xl text-center">
            <EyebrowBadge>QUALITY &amp; REGULATORY EXCELLENCE</EyebrowBadge>
            <h2
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              className="mt-3 text-2xl font-semibold leading-[1.16] tracking-tight text-[#3E6F3A] sm:text-3xl lg:text-[2.25rem]"
            >
              Science, Innovation and Quality
            </h2>
            <p className="mt-2.5 text-xs leading-relaxed text-[#4A5249] sm:text-sm">
              We carefully select clinically studied ingredients, use evidence-led doses and design
              each product in the most suitable format. Our manufacturing partners are US FDA
              registered, GMP certified and FSSAI compliant, ensuring global quality standards and
              safety.
            </p>
          </div>

          {/* 2x2 Photographic Cards Grid */}
          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
            {SCIENCE_QUALITY_CARDS.map((card, idx) => (
              <div
                key={card.title}
                data-cw-reveal=""
                style={{ transitionDelay: `${idx * 80}ms` }}
              >
                <article className="group relative flex h-[250px] flex-col justify-between overflow-hidden rounded-2xl border border-[#3E6F3A]/15 bg-[#3E6F3A] p-5 text-white shadow-md transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#E66C00]/60 hover:shadow-xl sm:h-[280px] sm:p-6">
                  <img
                    src={card.image}
                    alt={card.title}
                    loading="lazy"
                    decoding="async"
                    className={`absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${card.imagePosition}`}
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(62,111,58,0.2)_0%,rgba(62,111,58,0.48)_48%,rgba(62,111,58,0.92)_100%)]"
                    aria-hidden="true"
                  />

                  {/* Top-Left Circular White Icon Badge */}
                  <div className="relative z-10">
                    <span
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#C48B28] shadow-md transition-transform duration-300 group-hover:scale-105"
                      aria-hidden="true"
                    >
                      <AboutIcon icon={card.icon} className="h-5 w-5" />
                    </span>
                  </div>

                  {/* Bottom-Left Title & Description */}
                  <div className="relative z-10 max-w-md">
                    <h3 className="text-base font-bold leading-snug text-white sm:text-lg">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-white/90">
                      {card.description}
                    </p>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Who We Serve */}
      <section className="w-full border-t border-[#3E6F3A]/10 bg-[#F7F3E9] py-7 sm:py-9">
        <div className="mx-auto max-w-[1260px] px-4 sm:px-6 lg:px-10">
          <div data-cw-reveal="" className="mx-auto max-w-2xl text-center">
            <EyebrowBadge>WHO WE SERVE</EyebrowBadge>
            <h2
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              className="mt-2.5 text-2xl font-semibold leading-[1.16] tracking-tight text-[#3E6F3A] sm:text-3xl lg:text-[2.25rem]"
            >
              Nutrition Built for Every Stage
            </h2>
          </div>

          <div className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:pb-0 lg:grid-cols-4">
            {WHO_WE_SERVE.map((audience, idx) => (
              <button
                key={audience.title}
                type="button"
                onClick={() => onNavigateToSection(audience.sectionId)}
                data-cw-reveal=""
                style={{ transitionDelay: `${idx * 65}ms` }}
                className="group flex w-[78vw] max-w-[290px] shrink-0 snap-start cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#3E6F3A]/12 bg-white text-left shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-[#E66C00] hover:shadow-md sm:w-auto sm:max-w-none"
              >
                <div className="h-40 w-full overflow-hidden bg-[#E3E4DC]">
                  <img
                    src={audience.image}
                    alt={audience.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-[50%_25%] transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 items-start gap-3 p-4">
                  <span
                    className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#3E6F3A] text-[#E66C00] transition-transform duration-250 group-hover:scale-105"
                    aria-hidden="true"
                  >
                    <AboutIcon icon={audience.icon} className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-[#3E6F3A]">{audience.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#4A5249]">
                      {audience.description}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Full-Width Dark Closing Banner (matching reference UI) */}
      <section className="relative w-full overflow-hidden bg-[#3E6F3A] text-white">
        <img
          src="/images/image%20copy%2022.png"
          alt="Multi-generational family walking together at sunrise"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-[70%_42%]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(62,111,58,0.92)_0%,rgba(62,111,58,0.8)_48%,rgba(62,111,58,0.48)_100%)]"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto flex min-h-[210px] max-w-[1260px] flex-col items-center justify-between gap-6 px-4 py-9 text-center sm:px-6 sm:py-10 lg:flex-row lg:px-10 lg:text-left">
          <div data-cw-reveal="left" className="max-w-xl">
            <h2
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl"
            >
              Smarter Nutrition.{' '}
              <span className="block font-bold leading-tight text-[#E66C00]">Better Health.</span>
            </h2>
            <p className="mt-2.5 text-xs text-white/85 sm:text-sm">
              For People. For Families. For a Healthier Tomorrow.
            </p>
            <div className="mt-5">
              <a
                href="#products"
                onClick={(event) => {
                  event.preventDefault()
                  onNavigateToSection('products')
                }}
                className="group inline-flex items-center gap-2 rounded-md border border-[#E66C00]/35 bg-[#FFF2E2] px-6 py-3 text-xs font-bold text-[#3E6F3A] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFE4C4]"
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

          <div
            data-cw-reveal="right"
            className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-5"
          >
            {CLOSING_PILLARS.map((pillar) => (
              <div key={pillar.label} className="flex flex-col items-center text-center">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E66C00]/50 bg-[#3E6F3A]/85 text-[#E66C00]">
                  <AboutIcon icon={pillar.icon} className="h-5 w-5" />
                </span>
                <span className="mt-2 text-[11px] font-bold leading-tight text-white">
                  {pillar.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}