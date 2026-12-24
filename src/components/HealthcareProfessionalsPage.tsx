import { useEffect, useRef, useState } from 'react'
import { EnquiryModal } from './EnquiryModal'
import { EyebrowBadge } from './EyebrowBadge'

const HCP_HERO_HIGHLIGHTS = [
  'Clinically Studied Ingredients',
  'Evidence-Led Formulations',
  'Quality & Stability Tested',
  'Regulatory-Conscious Claims',
] as const

const WHY_CHOOSE_ZUST_CARDS = [
  {
    number: '01',
    title: ' Human Clinical Evidence',
    description:
      'Key actives selected with published human clinical research where available.',
    image: '/images/hcp-human-clinical-evidence.jpg',
    imageAlt: 'Published human clinical research documentation and active ingredients',
  },
  {
    number: '02',
    title: ' Evidence-Led Doses',
    description:
      'Formulation targets informed by studied doses while remaining within applicable regulatory limits.',
    image: '/images/hcp-evidence-led-doses.jpg',
    imageAlt: 'Precision dosing and clinical formulation measurement',
  },
  {
    number: '03',
    title: ' Targeted Formulations',
    description:
      'Each product addresses a defined nutritional need based on scientific evidence and real-world requirements.',
    image: '/images/hcp-targeted-formulations.jpg',
    imageAlt: 'Targeted nutritional formulations for specific health needs',
  },
  {
    number: '04',
    title: ' Purpose-Designed Delivery',
    description:
      'Sachet, lozenge or oral strip selected according to formulation requirements.',
    image: '/images/hcp-purpose-designed-delivery.jpg',
    imageAlt: 'Sachet, lozenge, and oral strip delivery formats',
  },
  {
    number: '05',
    title: ' Quality & Stability',
    description:
      'Identity, assay, microbiology, content uniformity and stability testing as appropriate.',
    image: '/images/image%20copy%2015.png',
    imageAlt: 'Laboratory quality control and stability testing',
  },
  {
    number: '06',
    title: ' Transparent Scientific Documentation',
    description:
      'Product monographs, ingredient specifications and evidence summaries for healthcare professionals.',
    image: '/images/hcp-transparent-documentation.jpg',
    imageAlt: 'Scientific monographs and ingredient specifications for healthcare professionals',
  },
] as const

const CLINICAL_PORTFOLIO = [
  {
    number: '1.',
    name: 'ABSORB™',
    subtitle: 'Intestinal Barrier + Mucosal + Absorption Support',
    deliveryFormat: 'Sachet',
    compositionHref: '#products',
    evidenceHref: '#our-science',
    guideHref: '#hcp-sample-request',
    topImage: '/PRODUCTS/cards/absorb.png',
    topAlt: 'ABSORB daily sachet formulation for gut barrier and absorption support',
    bottomImage: '/images/science-area-gut-barrier.jpg',
    bottomAlt: 'Intestinal barrier and mucosal absorption science',
  },
  {
    number: '2.',
    name: 'GUT RELIEF™',
    subtitle: 'Constipation + Gas + Bloating Triple Action',
    deliveryFormat: 'Sachet',
    compositionHref: '#products',
    evidenceHref: '#our-science',
    guideHref: '#hcp-sample-request',
    topImage: '/PRODUCTS/cards/gut-relief.png',
    topAlt: 'GUT RELIEF daily sachet formulation for digestive comfort',
    bottomImage: '/images/science-area-digestive.jpg',
    bottomAlt: 'Digestive motility and gas relief clinical research',
  },
  {
    number: '3.',
    name: 'ORALBIOME™',
    subtitle: 'Oral Microbiome Restoration',
    deliveryFormat: 'Slow-Dissolving Lozenge',
    compositionHref: '#products',
    evidenceHref: '#our-science',
    guideHref: '#hcp-sample-request',
    topImage: '/PRODUCTS/cards/oralbiome.png',
    topAlt: 'ORALBIOME slow-dissolving lozenge formulation',
    bottomImage: '/images/science-area-oral.jpg',
    bottomAlt: 'Oral microbiome balance and gum wellness science',
  },
  {
    number: '4.',
    name: 'SLEEPCALM™',
    subtitle: 'Sleep Maintenance + Calm Mind',
    deliveryFormat: 'Oral Strip',
    compositionHref: '#products',
    evidenceHref: '#our-science',
    guideHref: '#hcp-sample-request',
    topImage: '/PRODUCTS/cards/sleepcalm.png',
    topAlt: 'SLEEPCALM fast-dissolving oral strip formulation',
    bottomImage: '/images/science-area-sleep.jpg',
    bottomAlt: 'Restorative sleep maintenance and calm mind support',
  },
  {
    number: '5.',
    name: 'SCREEN EYE™',
    subtitle: 'Advanced Digital Eye Nutrition',
    deliveryFormat: 'Oral Strip',
    compositionHref: '#products',
    evidenceHref: '#our-science',
    guideHref: '#hcp-sample-request',
    topImage: '/PRODUCTS/cards/screen-eye.png',
    topAlt: 'SCREEN EYE oral strip formulation for digital eye nutrition',
    bottomImage: '/images/science-area-eye.jpg',
    bottomAlt: 'Macular carotenoids and digital eye nutrition science',
  },
] as const

const ORALBIOME_BENEFITS = [
  { title: 'Supports Healthy Oral Microbiome', icon: 'microbiome' },
  { title: 'Supports Teeth & Gum Wellness', icon: 'tooth' },
  { title: 'Fresh Breath Support', icon: 'breath' },
  { title: 'Convenient Lozenge Format', icon: 'lozenge' },
] as const

const SCREEN_EYE_BENEFITS = [
  { title: 'Macular Nutrition Support', icon: 'eye' },
  { title: 'Visual Performance Support', icon: 'screen' },
  { title: 'Eye-Fatigue Support', icon: 'energy' },
  { title: 'Tear-Film & Ocular-Surface Support', icon: 'drop' },
] as const

const AT_A_GLANCE_ROWS = [
  {
    product: 'ABSORB™',
    ingredients: 'Final composition pending formulation freeze',
    dose: 'TBD',
    evidence: 'Human clinical studies (on key actives)',
    support: 'Intestinal barrier, mucosal health, nutrient absorption',
    status: 'FSSAI (subject to approval)',
  },
  {
    product: 'GUT RELIEF™',
    ingredients: 'Final composition pending formulation freeze',
    dose: 'TBD',
    evidence: 'Human clinical studies (on key actives)',
    support: 'Bowel regularity, gas & bloating, digestive comfort',
    status: 'FSSAI (subject to approval)',
  },
  {
    product: 'ORALBIOME™',
    ingredients: 'Probiotic strains (e.g., L. rhamnosus, B. lactis) + supportive ingredients',
    dose: 'TBD',
    evidence: 'Human clinical studies (on key actives)',
    support: 'Oral microbiome, teeth & gums, fresh breath',
    status: 'FSSAI (subject to acceptance)',
  },
  {
    product: 'SLEEPCALM™',
    ingredients: 'Final composition pending formulation freeze',
    dose: 'TBD',
    evidence: 'Human clinical studies (on key actives)',
    support: 'Sleep maintenance, relaxation, calm mind',
    status: 'FSSAI (subject to approval)',
  },
  {
    product: 'SCREEN EYE™',
    ingredients: 'Lutein 10 mg, Zeaxanthin 2 mg, Astaxanthin 4 mg, Maqui Berry Extract 60 mg',
    dose: '1 strip (daily)',
    evidence: 'Human clinical studies (on key actives)',
    support: 'Macular nutrition, visual performance, eye fatigue & tear-film support',
    status: 'FSSAI (subject to approval)',
  },
] as const

const QUALITY_COMPLIANCE_ITEMS = [
  {
    number: '01',
    icon: 'shield-check',
    title: 'FSSAI Compliance',
    description: 'Product development and labelling as per FSSAI nutritional regulations.',
  },
  {
    number: '02',
    icon: 'factory',
    title: 'GMP Manufacturing',
    description: 'Manufactured in GMP-certified facilities.',
  },
  {
    number: '03',
    icon: 'building',
    title: 'US FDA-Registered Facility (where applicable)',
    description:
      'Manufactured at a US FDA-registered facility, where applicable and independently verified.',
  },
  {
    number: '04',
    icon: 'flask-conical',
    title: 'Batch Testing & Quality Control',
    description: 'Identity, assay, microbiology and content uniformity testing.',
  },
  {
    number: '05',
    icon: 'calendar-check',
    title: 'Stability Tested',
    description: 'Stability studies to support shelf life and product quality.',
  },
  {
    number: '06',
    icon: 'leaf',
    title: 'Traceable Ingredients',
    description: 'Use of standardised and, where possible, branded ingredients.',
  },
  {
    number: '07',
    icon: 'clipboard-check',
    title: 'Manufacturing Documentation',
    description: 'Full documentation available for healthcare professionals.',
  },
] as const

function QualityMilestoneIcon({ icon }: { icon: string }) {
  switch (icon) {
    case 'shield-check':
      return (
        <img
          src="/images/quality-fssai-seal.jpg"
          alt="FSSAI Compliant seal"
          loading="lazy"
          decoding="async"
          className="h-6 w-auto object-contain mix-blend-multiply"
        />
      )
    case 'factory':
      return (
        <svg className="h-7 w-7" viewBox="0 0 48 48" fill="none" aria-hidden="true">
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
      )
    case 'building':
      return (
        <svg className="h-7 w-7" viewBox="0 0 48 48" fill="none" aria-hidden="true">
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
            FDA
          </text>
        </svg>
      )
    case 'flask-conical':
      return (
        <svg className="h-7 w-7" viewBox="0 0 48 48" fill="none" aria-hidden="true">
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
      )
    case 'calendar-check':
      return (
        <svg className="h-7 w-7" viewBox="0 0 48 48" fill="none" aria-hidden="true">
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
      )
    case 'leaf':
      return (
        <img
          src="/images/quality-ingredients-seal.jpg"
          alt="Traceable Ingredients botanical seal"
          loading="lazy"
          decoding="async"
          className="h-7 w-7 scale-[1.5] object-contain brightness-105 contrast-110 mix-blend-multiply"
        />
      )
    default:
      return (
        <svg className="h-7 w-7" viewBox="0 0 48 48" fill="none" aria-hidden="true">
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
      )
  }
}

const PATIENT_CONSIDERATIONS = [
  { title: 'Addresses real nutritional needs', icon: 'target' },
  { title: 'Clinically studied ingredients', icon: 'flask' },
  { title: 'Evidence-led dose rationale', icon: 'scale' },
  { title: 'Convenient, adherence-friendly formats', icon: 'format' },
  { title: 'Transparent composition', icon: 'file-check' },
  { title: 'Professional scientific literature available', icon: 'book' },
  { title: 'Quality and stability controls', icon: 'shield' },
] as const

function ClinicalConsiderationIcon({ icon }: { icon: string }) {
  switch (icon) {
    case 'target':
      return (
        <svg className="h-[17px] w-[17px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="5" />
          <circle cx="12" cy="12" r="1.5" />
        </svg>
      )
    case 'flask':
      return (
        <svg className="h-[17px] w-[17px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2" />
          <path d="M8.5 2h7M7 16h10" />
        </svg>
      )
    case 'scale':
      return (
        <svg className="h-[17px] w-[17px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3v18M5 7h14M5 7l-2 6h4l-2-6ZM19 7l-2 6h4l-2-6ZM8 21h8" />
        </svg>
      )
    case 'format':
      return (
        <svg className="h-[17px] w-[17px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="4" width="16" height="16" rx="4" />
          <path d="M9 12h6M12 9v6" />
        </svg>
      )
    case 'file-check':
      return (
        <svg className="h-[17px] w-[17px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
          <path d="M14 2v6h6M9 15l2 2 4-4" />
        </svg>
      )
    case 'book':
      return (
        <svg className="h-[17px] w-[17px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2V4ZM22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8V4Z" />
        </svg>
      )
    default:
      return (
        <svg className="h-[17px] w-[17px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      )
  }
}

function LuxuryBenefitIcon({ icon }: { icon: string }) {
  switch (icon) {
    case 'microbiome':
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="5" />
          <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1" />
        </svg>
      )
    case 'tooth':
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 3C4.8 3 3 4.8 3 7.2c0 2.5 1.1 4.6 1.7 7.1.5 2.1 1 6.7 2.8 6.7 1.2 0 1.8-2.8 2.5-4.8.4-1.2 1.6-1.2 2 0 .7 2 1.3 4.8 2.5 4.8 1.8 0 2.3-4.6 2.8-6.7.6-2.5 1.7-4.6 1.7-7.1C21 4.8 19.2 3 17 3c-1.8 0-3.2 1-5 1s-3.2-1-5-1Z" />
        </svg>
      )
    case 'breath':
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2" />
          <path d="M9.6 4.6A2 2 0 1 1 11 8H2" />
          <path d="M12.6 19.4A2 2 0 1 0 14 16H2" />
        </svg>
      )
    case 'lozenge':
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
          <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
        </svg>
      )
    case 'eye':
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      )
    case 'screen':
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="4" width="20" height="14" rx="2" />
          <path d="M8 21h8M12 18v3" />
        </svg>
      )
    case 'energy':
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      )
    default:
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
        </svg>
      )
  }
}

export function HealthcareProfessionalsPage() {
  const rootRef = useRef<HTMLDivElement>(null)
  const [activePortfolioIndex, setActivePortfolioIndex] = useState(0)
  const [activeAtAGlanceIndex, setActiveAtAGlanceIndex] = useState(0)
  const [hoveredQualityIndex, setHoveredQualityIndex] = useState<number | null>(null)
  const [enquiryOpen, setEnquiryOpen] = useState(false)
  const portfolioItemRefs = useRef<(HTMLDivElement | null)[]>([])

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

  useEffect(() => {
    let rafId = 0

    const updateActiveOnScroll = () => {
      rafId = 0
      const targetY = window.innerHeight * 0.45
      let closestIdx = 0
      let closestDist = Number.POSITIVE_INFINITY
      let hasAnyVisible = false

      portfolioItemRefs.current.forEach((el, idx) => {
        if (!el) return
        const rect = el.getBoundingClientRect()
        if (rect.bottom > 0 && rect.top < window.innerHeight) {
          hasAnyVisible = true
        }
        const centerY = rect.top + rect.height / 2
        const dist = Math.abs(centerY - targetY)
        if (dist < closestDist) {
          closestDist = dist
          closestIdx = idx
        }
      })

      if (hasAnyVisible) {
        setActivePortfolioIndex((prev) => (prev === closestIdx ? prev : closestIdx))
      }
    }

    const handleScroll = () => {
      if (rafId) return
      rafId = window.requestAnimationFrame(updateActiveOnScroll)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <div ref={rootRef} className="flex flex-col bg-[#F7F3E9] text-[#3E6F3A]">
      {/* HCP Hero Banner (Refined Arched Deep-Emerald & Stone-Cream Strip UI) */}
      <section className="relative flex min-h-[440px] w-full flex-col justify-between overflow-hidden bg-[#3E6F3A] text-[#F4EFE4] sm:min-h-[460px] md:min-h-[480px] min-[1040px]:h-[calc(100svh_-_82px)] min-[1040px]:min-h-[580px]">
        {/* Upper Logo-Green Hero Area (Fits Above the Fold with Trust Strip) */}
        <div className="relative flex flex-1 flex-col justify-center overflow-hidden">
          {/* Logo-Green Ambient Backdrop & Subtle Concentric Arcs */}
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_24%_38%,rgba(62,111,58,0.45)_0%,rgba(62,111,58,0.95)_58%,#3E6F3A_100%)]"
            aria-hidden="true"
          />
          <svg
            className="hcp-arc-drift pointer-events-none absolute -bottom-8 left-4 hidden h-44 w-60 text-[#FFF2E2]/[0.18] lg:block"
            viewBox="0 0 260 190"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="95" cy="185" r="72" stroke="currentColor" strokeWidth="1" />
            <circle cx="95" cy="185" r="96" stroke="currentColor" strokeWidth="1" />
            <circle cx="95" cy="185" r="120" stroke="currentColor" strokeWidth="1" />
            <circle cx="95" cy="185" r="144" stroke="currentColor" strokeWidth="1" />
          </svg>

          {/* Subtle Botanical Leaf Accent */}
          <svg
            className="pointer-events-none absolute -bottom-4 -left-4 z-10 hidden h-24 w-24 text-[#3E6F3A]/60 lg:block"
            viewBox="0 0 120 120"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M5 115 C12 70, 42 42, 82 32 C68 68, 42 98, 5 115 Z" />
            <path d="M25 118 C48 92, 78 82, 112 86 C86 108, 56 118, 25 118 Z" opacity="0.7" />
          </svg>

          {/* Tablet & Desktop Full-Bleed Right Arched Image (Seamless Blend, No Border) */}
          <div className="hidden md:block md:absolute md:bottom-0 md:right-0 md:top-6 md:w-[48%] lg:top-5 lg:w-[55%] 2xl:w-[52%]">
            <div className="hcp-hero-image-enter relative h-full w-full overflow-hidden rounded-tl-[420px] rounded-tr-[260px]">
              <img
                src="/images/image%20copy%2017.png"
                alt="Healthcare professionals and physicians reviewing patient nutrition data together in a modern clinic"
                decoding="async"
                className="h-full w-full object-cover object-[50%_22%]"
              />
              {/* Soft Left-Edge & Top-Arch Green Vignette for Seamless Blend */}
              <div
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(62,111,58,0.88)_0%,rgba(62,111,58,0.36)_22%,transparent_48%),linear-gradient(180deg,rgba(62,111,58,0.32)_0%,transparent_22%)]"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Main Hero Content Container */}
          <div className="relative z-10 mx-auto w-full max-w-[1400px] px-4 pt-9 sm:px-6 sm:pt-12 md:py-12 lg:px-10 lg:py-10 xl:py-12">
            <div className="md:w-[52%] md:pr-6 lg:w-[48%]">
              <p className="animate-fade-up text-[11px] font-semibold uppercase tracking-[0.28em] text-[#FFF2E2]">
                FOR HEALTHCARE PROFESSIONALS
              </p>

              <h1
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                className="mt-3.5 text-3xl font-semibold uppercase leading-[1.06] tracking-[0.025em] text-white sm:text-4xl lg:text-[2.9rem] xl:text-[3.3rem]"
              >
                <span className="animate-fade-up-delay-1 block">Evidence-Led</span>
                <span className="animate-fade-up-delay-2 block">Nutrition For</span>
                <span className="animate-fade-up-delay-3 block text-[#D7B571]">Patient Support</span>
              </h1>

              <p className="animate-fade-up-delay-4 mt-4 max-w-[460px] text-sm leading-relaxed text-[#E4DFD3]/85 sm:text-[15px]">
                Clinically studied ingredients. Evidence-led doses. Purpose-designed
                formulations. Quality you can evaluate.
              </p>

              {/* Primary Gold Pill CTA + Secondary Professional Sample Kit CTA */}
              <div className="animate-fade-up-delay-5 mt-6 flex flex-col items-stretch gap-3 pb-6 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5 md:pb-0">
               

                <button
                  type="button"
                  onClick={() => setEnquiryOpen(true)}
                  className="group inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-full border border-[#E66C00]/35 bg-[#FFF2E2] px-7 py-3 text-xs font-bold tracking-wide text-[#3E6F3A] hover:bg-[#FFE4C4] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E66C00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#3E6F3A] sm:w-auto"
                >
                  <svg
                    className="h-4 w-4 shrink-0 text-white transition-transform duration-200 group-hover:scale-105"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="8" y1="13" x2="16" y2="13" />
                    <line x1="8" y1="17" x2="13" y2="17" />
                  </svg>
                  <span>Request Professional Samples</span>
                  <span
                    className="transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    &rarr;
                  </span>
                </button>
              </div>
            </div>

            {/* Mobile Arched Photo */}
            <div className="hcp-hero-image-enter relative mx-auto w-full max-w-lg overflow-hidden rounded-t-[180px] sm:rounded-t-[260px] md:hidden">
              <img
                src="/images/image%20copy%2017.png"
                alt="Healthcare professionals and physicians reviewing patient nutrition data together in a modern clinic"
                decoding="async"
                className="h-64 w-full object-cover object-[50%_26%] sm:h-84"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3E6F3A]/40 via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

        {/* Bottom Stone-Cream 3-Pillar Clinical Trust Strip */}
        <div className="relative z-20 w-full border-b border-[#3E6F3A]/10 bg-[#EDE7DD] text-[#3E6F3A]">
          <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 divide-y divide-[#3E6F3A]/12 px-4 sm:px-6 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-10">
            <div className="animate-fade-up flex items-center gap-3.5 py-4 md:py-5 md:pr-8">
              <svg
                className="h-6 w-6 shrink-0 text-[#3E6F3A]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.35"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M9 3h6" />
                <path d="M10 3v6l-4.5 7.5A2 2 0 0 0 7.2 20h9.6a2 2 0 0 0 1.7-3.5L14 9V3" />
              </svg>
              <div>
                <p className="text-sm font-semibold tracking-tight text-[#3E6F3A]">
                  {HCP_HERO_HIGHLIGHTS[0]}
                </p>
                <p className="mt-0.5 text-xs leading-snug text-[#3E6F3A]/70">
                  Selected with published human clinical research where available
                </p>
              </div>
            </div>

            <div className="animate-fade-up-delay-1 flex items-center gap-3.5 py-4 md:px-8 md:py-5">
              <svg
                className="h-6 w-6 shrink-0 text-[#3E6F3A]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.35"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
              </svg>
              <div>
                <p className="text-sm font-semibold tracking-tight text-[#3E6F3A]">
                  {HCP_HERO_HIGHLIGHTS[1]}
                </p>
                <p className="mt-0.5 text-xs leading-snug text-[#3E6F3A]/70">
                  Formulated to studied doses within applicable regulatory limits
                </p>
              </div>
            </div>

            <div className="animate-fade-up-delay-2 flex items-center gap-3.5 py-4 md:py-5 md:pl-8">
              <svg
                className="h-6 w-6 shrink-0 text-[#3E6F3A]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.35"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
              <div>
                <p className="text-sm font-semibold tracking-tight text-[#3E6F3A]">
                  {HCP_HERO_HIGHLIGHTS[2]}
                </p>
                <p className="mt-0.5 text-xs leading-snug text-[#3E6F3A]/70">
                  Verified for purity, consistency, and shelf-life stability
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Healthcare Professionals Choose ZUST (2x3 Hover-Reveal Cards) */}
      <section id="clinical-resources" className="w-full scroll-mt-20 bg-[#E3E4DC]/65 py-10 sm:py-12">
        <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div data-cw-reveal="" className="max-w-2xl lg:max-w-none">
            <EyebrowBadge>WHY ZUST LIFE</EyebrowBadge>
            <h2
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              className="mt-1.5 text-2xl font-semibold leading-[1.16] tracking-tight text-[#3E6F3A] sm:text-3xl lg:whitespace-nowrap lg:text-[2.25rem]"
            >
              Why Healthcare Professionals Choose ZUST
            </h2>
          </div>

          <div className="mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:pb-0 lg:grid-cols-3">
            {WHY_CHOOSE_ZUST_CARDS.map((card, idx) => (
              <article
                key={card.number}
                tabIndex={0}
                data-cw-reveal=""
                style={{ transitionDelay: `${idx * 70}ms` }}
                className="group relative flex h-[250px] w-[78vw] max-w-[300px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-2xl border border-[#3E6F3A]/15 bg-[#3E6F3A] p-5 text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E66C00] sm:h-[265px] sm:w-auto sm:max-w-none"
              >
                <img
                  src={card.image}
                  alt={card.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105 group-focus:scale-105"
                />

                {/* Gradient darkens on hover/focus as the description slides up */}
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3E6F3A]/85 via-[#3E6F3A]/25 to-transparent transition-all duration-300 group-hover:from-[#3E6F3A]/95 group-hover:via-[#3E6F3A]/75 group-hover:to-[#3E6F3A]/30 group-focus:from-[#3E6F3A]/95 group-focus:via-[#3E6F3A]/75 group-focus:to-[#3E6F3A]/30"
                  aria-hidden="true"
                />

                <div className="relative z-10 mt-auto transition-transform duration-300">
                  <h3
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    className="text-lg font-semibold leading-snug text-white sm:text-[1.15rem]"
                  >
                    {card.title}
                  </h3>
                  <p className="mt-0 max-h-0 translate-y-3 overflow-hidden text-xs leading-relaxed text-[#E8EFE8]/95 opacity-0 transition-all duration-300 ease-out group-hover:mt-1.5 group-hover:max-h-36 group-hover:translate-y-0 group-hover:opacity-100 group-focus:mt-1.5 group-focus:max-h-36 group-focus:translate-y-0 group-focus:opacity-100 sm:text-[13px]">
                    {card.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Our Clinical Portfolio (Scroll/Click Accordion + Fixed Right Vertical Image Slider) */}
      <section className="w-full bg-[#F7F3E9] py-10 sm:py-12">
        <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Pill Eyebrow, Heading, 5 Interactive Product Accordions & CTA */}
            <div data-cw-reveal="left" className="lg:col-span-6">
              <EyebrowBadge>OUR CLINICAL PORTFOLIO</EyebrowBadge>

              <h2
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                className="mt-3 text-2xl font-semibold leading-[1.16] tracking-tight text-[#3E6F3A] sm:text-3xl lg:text-[2.25rem]"
              >
                Our Clinical Portfolio
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#4A5249] sm:text-sm">
                Five targeted solutions to support your patients&apos; nutritional needs.
              </p>

              {/* 5 Product Accordion Items */}
              <div className="mt-6 divide-y divide-[#3E6F3A]/12 border-t border-b border-[#3E6F3A]/12 lg:min-h-[340px]">
                {CLINICAL_PORTFOLIO.map((product, idx) => {
                  const isActive = idx === activePortfolioIndex
                  return (
                    <div
                      key={product.name}
                      ref={(el) => {
                        portfolioItemRefs.current[idx] = el
                      }}
                      className="py-3.5 sm:py-4"
                    >
                      <button
                        type="button"
                        onClick={() => setActivePortfolioIndex(idx)}
                        aria-expanded={isActive}
                        className="flex w-full cursor-pointer items-center justify-between gap-4 text-left focus-visible:outline-none"
                      >
                        <span
                          className={`text-sm font-bold transition-colors sm:text-base ${
                            isActive ? 'text-[#3E6F3A]' : 'text-[#3E6F3A]/75 hover:text-[#3E6F3A]'
                          }`}
                        >
                          {product.name}
                        </span>
                        <span
                          className={`text-xs font-semibold transition-transform duration-200 ${
                            isActive ? 'rotate-90 text-[#E66C00]' : 'text-[#3E6F3A]/45'
                          }`}
                          aria-hidden="true"
                        >
                          &rarr;
                        </span>
                      </button>

                      {isActive && (
                        <div className="animate-fade-up mt-2.5 space-y-2.5 pr-4">
                          <p className="text-xs font-semibold text-[#3E6F3A] sm:text-[13px]">
                            {product.subtitle}
                          </p>
                          <p className="text-xs text-[#4A5249]">
                            <span className="font-semibold text-[#3E6F3A]">Delivery format:</span>{' '}
                            {product.deliveryFormat}
                          </p>

                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1">
                            <a
                              href={product.compositionHref}
                              className="inline-flex items-center gap-1 text-[11px] font-bold text-[#3E6F3A] underline decoration-[#E66C00]/70 underline-offset-4 transition-colors hover:text-[#E66C00]"
                            >
                              <span>View Composition</span>
                              <span aria-hidden="true">&rarr;</span>
                            </a>
                            <a
                              href={product.evidenceHref}
                              className="inline-flex items-center gap-1 text-[11px] font-bold text-[#3E6F3A] underline decoration-[#E66C00]/70 underline-offset-4 transition-colors hover:text-[#E66C00]"
                            >
                              <span>View Clinical Evidence</span>
                              <span aria-hidden="true">&rarr;</span>
                            </a>
                            <a
                              href={product.guideHref}
                              className="inline-flex items-center gap-1 text-[11px] font-bold text-[#3E6F3A] underline decoration-[#E66C00]/70 underline-offset-4 transition-colors hover:text-[#E66C00]"
                            >
                              <span>Professional Guide</span>
                              <span aria-hidden="true">&rarr;</span>
                            </a>
                          </div>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>

              {/* Bottom Pill CTA */}
              <div className="mt-6">
                <a
                  href="#products"
                  className="group inline-flex items-center gap-3 rounded-full bg-[#E66C00] py-1.5 pl-5 pr-1.5 text-xs font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFE4C4]"
                >
                  <span>Explore All Formulations</span>
                  <span
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#3E6F3A] text-white transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  >
                    &#8599;
                  </span>
                </a>
              </div>
            </div>

            {/* Right Column: Fixed-Position Vertical Up-to-Down Image Slider */}
            <div data-cw-reveal="right" className="lg:col-span-6">
              <div className="relative h-[360px] overflow-hidden rounded-3xl border border-[#3E6F3A]/10 bg-[#E3E4DC] shadow-md sm:h-[430px] lg:h-[470px]">
                <div
                  className="h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{ transform: `translateY(-${activePortfolioIndex * 100}%)` }}
                >
                  {CLINICAL_PORTFOLIO.map((product) => (
                    <div key={product.name} className="relative h-full w-full shrink-0">
                      <img
                        src={product.topImage}
                        alt={product.topAlt}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-center"
                      />
                      <div
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3E6F3A]/80 via-[#3E6F3A]/15 to-transparent"
                        aria-hidden="true"
                      />
                      <span className="absolute left-5 top-5 rounded-full bg-[#3E6F3A]/85 px-3.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#E66C00] backdrop-blur-sm">
                        {product.name} &middot; {product.deliveryFormat}
                      </span>
                      <p
                        style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                        className="absolute bottom-5 left-5 right-5 text-base font-medium text-white sm:text-lg"
                      >
                        {product.subtitle}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Section One — ZUST ORALBIOME™ (Luxury Seamless Full-Bleed Left Image + Forest-Green Content) */}
      <section className="relative w-full overflow-hidden bg-[#3E6F3A] text-white">
        {/* Left Side: Seamless Full-Bleed Photography */}
        <div className="group relative h-[210px] w-full overflow-hidden bg-[#3E6F3A] sm:h-[260px] lg:absolute lg:inset-y-0 lg:left-0 lg:h-full lg:w-[50%]">
          <img
            src="/images/image%20copy%2036.png"
            alt="Radiant smiling woman representing everyday oral wellness"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-[22%_top] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,transparent_50%,rgba(62,111,58,0.45)_75%,#3E6F3A_100%)] lg:hidden"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(to_right,transparent_46%,rgba(62,111,58,0.35)_65%,rgba(62,111,58,0.82)_84%,#3E6F3A_95%,#3E6F3A_100%)] lg:block"
            aria-hidden="true"
          />
        </div>

        {/* Right Side: Deep Forest-Green Editorial Content */}
        <div className="relative z-10 flex w-full justify-end">
          <div
            data-cw-reveal="right"
            className="flex w-full flex-col justify-center px-5 pb-12 pt-4 sm:px-8 sm:pb-14 sm:pt-5 lg:w-[56%] lg:px-10 lg:pb-14 lg:pt-6 xl:px-14"
          >
            <EyebrowBadge hero>ZUST ORALBIOME&trade;</EyebrowBadge>

            <h2
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              className="mt-2 max-w-xl text-xl font-semibold leading-[1.18] tracking-tight text-white sm:text-2xl lg:text-[1.95rem]"
            >
              A Microbiome-Oriented Approach to{' '}
              <span className="block sm:inline">
                Everyday{' '}
                <span className="italic font-medium text-[#E66C00]">Oral Wellness.</span>
              </span>
            </h2>

            <div className="mt-2.5 h-px w-14 bg-[#E66C00]/55" aria-hidden="true" />

            <p className="mt-2.5 max-w-2xl text-xs leading-relaxed text-white/90 sm:text-[13px]">
              The oral cavity hosts a diverse microbiome. Diet, lifestyle and oral hygiene can
              influence this ecosystem. ZUST ORALBIOME&trade; uses a targeted probiotic and
              supportive ingredients in a slow-dissolving lozenge designed for prolonged contact
              within the oral cavity.
            </p>

            {/* Four Premium Benefit Cards — Equal Height */}
            <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {ORALBIOME_BENEFITS.map((benefit, idx) => (
                <div
                  key={benefit.title}
                  data-cw-reveal=""
                  style={{ transitionDelay: `${idx * 65}ms` }}
                  className="group flex h-full min-h-[42px] items-center gap-3 rounded-xl border border-[#E66C00]/30 bg-[#3E6F3A]/80 px-3.5 py-1.5 transition-all duration-250 hover:-translate-y-0.5 hover:border-[#E66C00]/75 hover:bg-[#3E6F3A]"
                >
                  <span
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E66C00]/35 bg-[#3E6F3A] text-[#E66C00] transition-transform duration-250 group-hover:scale-105"
                    aria-hidden="true"
                  >
                    <LuxuryBenefitIcon icon={benefit.icon} />
                  </span>
                  <span className="text-xs font-semibold leading-snug text-white sm:text-[12.5px]">
                    {benefit.title}
                  </span>
                </div>
              ))}
            </div>

            
          </div>
        </div>

        {/* Smooth Visible Curved Transition into ZUST SCREEN EYE™ */}
        <svg
          className="pointer-events-none absolute -bottom-px left-0 right-0 z-20 h-8 w-full text-[#FFF2E2] sm:h-10 lg:h-12"
          viewBox="0 0 1440 120"
          fill="currentColor"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0,96 C380,8 920,118 1440,22 L1440,120 L0,120 Z" />
          <path
            d="M0,96 C380,8 920,118 1440,22"
            fill="none"
            stroke="#D4B06A"
            strokeOpacity="0.55"
            strokeWidth="2.5"
          />
        </svg>
      </section>

      {/* Product Section Two — ZUST SCREEN EYE™ (Seamless Full-Bleed Right Image + Champagne-Gold Content) */}
      <section className="relative w-full overflow-hidden bg-[#FFF2E2] text-[#3E6F3A]">
        {/* Right Side: Seamless Full-Bleed Blue-Eye & Packaging Photography */}
        <div className="group relative h-[210px] w-full overflow-hidden bg-[#FFF2E2] sm:h-[260px] lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[44%] [mask-image:linear-gradient(to_bottom,black_80%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_80%,transparent_100%)] lg:[mask-image:linear-gradient(to_left,black_80%,transparent_100%)] lg:[-webkit-mask-image:linear-gradient(to_left,black_80%,transparent_100%)]">
          <img
            src="/images/image%20copy%2037.png"
            alt="Focused man working comfortably at a screen in warm natural daylight"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#E66C00]/15 via-[#E66C00]/10 to-transparent"
            aria-hidden="true"
          />
        </div>

        {/* Left Side: High-Contrast Champagne-Gold Editorial Content */}
        <div className="relative z-10 flex w-full justify-start">
          <div
            data-cw-reveal="left"
            className="flex w-full flex-col justify-center px-5 pb-6 pt-3 sm:px-8 sm:pb-7 sm:pt-4 lg:w-[56%] lg:px-10 lg:py-6 xl:px-14"
          >
            <EyebrowBadge>ZUST SCREEN EYE&trade;</EyebrowBadge>

            <h2
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              className="mt-2 max-w-xl text-2xl font-semibold leading-[1.16] tracking-tight text-[#3E6F3A] sm:text-3xl lg:text-[2.25rem]"
            >
              Advanced Digital Eye Nutrition{' '}
              <span className="block sm:inline">
                for{' '}
                <span className="italic font-semibold text-[#3E6F3A]">
                  Screen-Intensive Lifestyles.
                </span>
              </span>
            </h2>

            <div className="mt-2.5 h-px w-14 bg-[#3E6F3A]/40" aria-hidden="true" />

            <p className="mt-2.5 max-w-2xl text-xs font-medium leading-relaxed text-[#3E6F3A] sm:text-[13px]">
              Built around clinically studied eye-health ingredients such as lutein, zeaxanthin,
              astaxanthin and standardised botanical extracts to support macular nutrition, visual
              performance and ocular comfort.
            </p>

            {/* Four Benefit Cards — Equal Height */}
            <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {SCREEN_EYE_BENEFITS.map((benefit, idx) => (
                <div
                  key={benefit.title}
                  data-cw-reveal=""
                  style={{ transitionDelay: `${idx * 65}ms` }}
                  className="group flex h-full min-h-[42px] items-center gap-3 rounded-xl border border-[#3E6F3A]/20 bg-[#FAF6EE]/85 px-3.5 py-1.5 shadow-2xs transition-all duration-250 hover:-translate-y-0.5 hover:border-[#3E6F3A]/45 hover:bg-[#FAF6EE]"
                >
                  <span
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#3E6F3A] text-[#FF9E5E] transition-transform duration-250 group-hover:scale-105"
                    aria-hidden="true"
                  >
                    <LuxuryBenefitIcon icon={benefit.icon} />
                  </span>
                  <span className="text-xs font-bold leading-snug text-[#3E6F3A] sm:text-[12.5px]">
                    {benefit.title}
                  </span>
                </div>
              ))}
            </div>

           
          </div>
        </div>
      </section>

      {/* Composition, Dose & Evidence – At a Glance (6-Column Comparison Table) */}
      <section
        id="at-a-glance"
        className="w-full scroll-mt-20 bg-[#F7F3E9] py-10 text-[#3E6F3A] sm:py-12"
      >
        <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div
            data-cw-reveal=""
            className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
          >
            <div>
              <EyebrowBadge>CLINICAL REFERENCE SUMMARY</EyebrowBadge>
              <h2
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                className="mt-1.5 text-2xl font-semibold leading-[1.16] tracking-tight text-[#3E6F3A] sm:text-3xl lg:text-[2.25rem]"
              >
                Composition, Dose &amp; Evidence &ndash; At a Glance
              </h2>
            </div>

            <a
              href="#hcp-sample-request"
              className="group inline-flex min-h-[42px] shrink-0 items-center gap-2 self-start rounded-full border border-[#E66C00]/35 bg-[#FFF2E2] px-5 py-2.5 text-xs font-bold text-[#3E6F3A] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFE4C4] sm:self-end"
            >
              <span>Download Product Monograph (All)</span>
              <span
                className="text-[#E66C00] transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              >
                &rarr;
              </span>
            </a>
          </div>

          <div
            data-cw-reveal=""
            className="mt-5 flex flex-wrap items-center justify-between gap-3"
          >
            <div className="flex flex-wrap items-center gap-2">
              {AT_A_GLANCE_ROWS.map((row, idx) => {
                const isSelected = idx === activeAtAGlanceIndex
                return (
                  <button
                    key={row.product}
                    type="button"
                    onClick={() => setActiveAtAGlanceIndex(idx)}
                    onMouseEnter={() => setActiveAtAGlanceIndex(idx)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[11px] font-bold transition-all duration-250 ${
                      isSelected
                        ? 'bg-[#3E6F3A] text-[#E66C00] shadow-sm ring-1 ring-[#E66C00]/50'
                        : 'border border-[#3E6F3A]/15 bg-white text-[#3E6F3A]/75 hover:border-[#3E6F3A]/40 hover:text-[#3E6F3A]'
                    }`}
                  >
                    {row.product}
                  </button>
                )
              })}
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-[#E66C00]/40 bg-white/90 px-3.5 py-1.5 text-[11px] font-semibold text-[#3E6F3A] shadow-2xs">
              <span className="h-2 w-2 rounded-full bg-[#E66C00]" aria-hidden="true" />
              <span>{AT_A_GLANCE_ROWS[activeAtAGlanceIndex].product}</span>
              <span className="text-[#3E6F3A]/40">&bull;</span>
              <span className="font-bold text-[#E66C00]">
                {AT_A_GLANCE_ROWS[activeAtAGlanceIndex].dose}
              </span>
              <span className="text-[#3E6F3A]/40">&bull;</span>
              <span className="text-[#3E6F3A]">
                {AT_A_GLANCE_ROWS[activeAtAGlanceIndex].status}
              </span>
            </div>
          </div>

          <p className="mt-4 text-[11px] font-medium text-[#5A5C53] lg:hidden">
            Scroll horizontally to compare all 5 products &rarr;
          </p>
          <div
            data-cw-reveal="scale"
            className="mt-2 overflow-x-auto rounded-2xl border border-[#3E6F3A]/12 bg-white shadow-xs lg:mt-4"
          >
            <table className="w-full min-w-[920px] text-left">
              <thead>
                <tr className="border-b border-[#3E6F3A]/12 bg-[#3E6F3A] text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#E66C00]">
                  <th className="px-4 py-3.5">Product</th>
                  <th className="px-4 py-3.5">Key Active Ingredients (Examples)</th>
                  <th className="px-4 py-3.5">Daily Dose</th>
                  <th className="px-4 py-3.5">Evidence Type</th>
                  <th className="px-4 py-3.5">Intended Nutritional Support</th>
                  <th className="px-4 py-3.5">Regulatory Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#3E6F3A]/10 text-xs sm:text-[13px]">
                {AT_A_GLANCE_ROWS.map((row, idx) => {
                  const isActiveRow = idx === activeAtAGlanceIndex
                  return (
                    <tr
                      key={row.product}
                      onMouseEnter={() => setActiveAtAGlanceIndex(idx)}
                      onClick={() => setActiveAtAGlanceIndex(idx)}
                      className={`cursor-pointer border-l-4 transition-colors duration-150 ${
                        isActiveRow
                          ? 'border-l-[#E66C00] bg-[#F2EFE5]/90'
                          : idx % 2 === 1
                            ? 'border-l-transparent bg-[#FAF8F3] hover:bg-[#F7F3E9]/70'
                            : 'border-l-transparent bg-white hover:bg-[#F7F3E9]/70'
                      }`}
                    >
                      <td className="px-4 py-3.5 font-bold text-[#3E6F3A] whitespace-nowrap">
                        <span className="inline-flex items-center gap-2">
                          <span
                            className={`h-1.5 w-1.5 rounded-full transition-transform duration-300 ${
                              isActiveRow ? 'scale-125 bg-[#E66C00]' : 'scale-75 bg-[#3E6F3A]/25'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{row.product}</span>
                        </span>
                      </td>
                      <td className="px-4 py-3.5 leading-relaxed text-[#2C3A33]">
                        {row.ingredients}
                      </td>
                      <td className="px-4 py-3.5 font-semibold text-[#E66C00] whitespace-nowrap">
                        {row.dose}
                      </td>
                      <td className="px-4 py-3.5 leading-relaxed text-[#2C3A33]">
                        {row.evidence}
                      </td>
                      <td className="px-4 py-3.5 leading-relaxed text-[#2C3A33]">
                        {row.support}
                      </td>
                      <td className="px-4 py-3.5 font-medium text-[#3E6F3A]">
                        {row.status}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          <ul className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-1.5 text-[11.5px] leading-relaxed text-[#4A5249]">
            <li>&bull; Example ingredients subject to final formulation.</li>
            <li>&bull; Target dose based on clinical research and subject to regulatory review.</li>
            <li>&bull; Note: Claims are for nutritional support within normal physiological function.</li>
          </ul>
        </div>
      </section>

      {/* THE ZUST QUALITY JOURNEY — Wave-Connected 7-Step Process */}
      <section
        id="quality-compliance"
        className="relative w-full scroll-mt-20 overflow-hidden bg-[#3E6F3A] py-7 text-white sm:py-9"
      >

        <div className="relative z-10 mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8">
          {/* Centered Editorial Section Header */}
          <div data-cw-reveal="" className="mx-auto max-w-2xl text-center">
            <EyebrowBadge hero>QUALITY &amp; REGULATORY STANDARDS</EyebrowBadge>
            <h2
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              className="mt-2 text-2xl font-semibold leading-[1.16] tracking-tight text-[#ffffff] sm:text-3xl lg:text-[2.3rem]"
            >
              Excellence in Every Step.
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#E8EFE8]/85 sm:text-sm">
              From ingredient selection to finished product, quality, manufacturing standards and
              regulatory responsibility guide every stage.
            </p>
          </div>

          {/* Desktop: 7 Dark-Glass Pill Cards Connected by Alternating Wave Path */}
          {(() => {
            const totalSteps = QUALITY_COMPLIANCE_ITEMS.length - 1
            const isAnyActive = hoveredQualityIndex !== null
            const activeSegmentOffset =
              hoveredQualityIndex === null ? 0.24 : 0.11 - hoveredQualityIndex / totalSteps

            return (
              <div data-cw-reveal="" className="mt-5 hidden lg:block">
                <div className="relative py-5">
                  {/* Alternating Sinusoidal Wave Centered Exactly Behind the 7 Cards */}
                  <svg
                    className="pointer-events-none absolute inset-0 h-full w-full"
                    viewBox="0 0 1400 200"
                    preserveAspectRatio="none"
                    fill="none"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="qualityWaveBase" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="rgba(124,224,190,0.18)" />
                        <stop offset="50%" stopColor="rgba(164,214,188,0.28)" />
                        <stop offset="100%" stopColor="rgba(124,224,190,0.18)" />
                      </linearGradient>
                      <linearGradient id="qualityWaveActive" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#E66C00" />
                        <stop offset="50%" stopColor="#FF8C1A" />
                        <stop offset="100%" stopColor="#E66C00" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M 100 100 Q 200 -68 300 100 T 500 100 T 700 100 T 900 100 T 1100 100 T 1300 100"
                      stroke="url(#qualityWaveBase)"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      vectorEffect="non-scaling-stroke"
                    />
                    <path
                      d="M 100 100 Q 200 -68 300 100 T 500 100 T 700 100 T 900 100 T 1100 100 T 1300 100"
                      stroke="url(#qualityWaveActive)"
                      strokeWidth="3.25"
                      strokeLinecap="round"
                      vectorEffect="non-scaling-stroke"
                      pathLength={1}
                      strokeDasharray="0.22 2"
                      strokeDashoffset={activeSegmentOffset}
                      style={{
                        opacity: isAnyActive ? 1 : 0,
                        transition: isAnyActive
                          ? 'stroke-dashoffset 550ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease'
                          : 'stroke-dashoffset 600ms cubic-bezier(0.22, 1, 0.36, 1), opacity 240ms ease 400ms',
                      }}
                    />
                  </svg>

                  <div
                    className="relative z-10 grid min-h-[124px] grid-cols-7 items-center gap-2.5"
                    onMouseLeave={() => setHoveredQualityIndex(null)}
                  >
                    {QUALITY_COMPLIANCE_ITEMS.map((item, idx) => {
                      const isSelected = idx === hoveredQualityIndex
                      return (
                        <button
                          key={item.number}
                          type="button"
                          onMouseEnter={() => setHoveredQualityIndex(idx)}
                          onFocus={() => setHoveredQualityIndex(idx)}
                          onClick={() => setHoveredQualityIndex(idx)}
                          aria-pressed={isSelected}
                          className={`group flex min-h-[80px] cursor-pointer flex-col justify-center rounded-2xl border px-2.5 py-2 text-left backdrop-blur-md transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E66C00] ${
                            isSelected
                              ? '-translate-y-1 border-[#E66C00]/85 bg-[#3E6F3A]/95 shadow-[0_14px_30px_rgba(0,0,0,0.35),0_0_18px_rgba(230,108,0,0.22)] ring-1 ring-[#E66C00]/45'
                              : 'border-white/15 bg-[#3E6F3A]/80 shadow-md hover:-translate-y-0.5 hover:border-[#E66C00]/55 hover:bg-[#3E6F3A]/90'
                          }`}
                        >
                          <div className="flex w-full items-center gap-2">
                            <span
                              className={`inline-flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl border bg-[#F7F3E9] text-[#3E6F3A] transition-all duration-300 xl:h-10 xl:w-10 ${
                                isSelected
                                  ? 'border-[#E66C00] shadow-[0_0_14px_rgba(230,108,0,0.38)]'
                                  : 'border-[#E66C00]/45 group-hover:border-[#E66C00]'
                              }`}
                            >
                              <QualityMilestoneIcon icon={item.icon} />
                            </span>
                            <span
                              className={`min-w-0 flex-1 break-words text-[10px] font-bold leading-snug transition-colors xl:text-[10.5px] ${
                                isSelected ? 'text-[#FF9E5E]' : 'text-[#FF9E5E]/95 group-hover:text-[#FF9E5E]'
                              }`}
                            >
                              {item.title}
                            </span>
                          </div>

                          <div
                            className={`grid w-full transition-all duration-300 ease-out ${
                              isSelected
                                ? 'mt-2 grid-rows-[1fr] opacity-100'
                                : 'mt-0 grid-rows-[0fr] opacity-0'
                            }`}
                          >
                            <p className="overflow-hidden text-[10.5px] leading-relaxed text-[#E8EFE8]/85">
                              {item.description}
                            </p>
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>
            )
          })()}

          {/* Mobile & Tablet: Interactive Dark-Glass Pill Cards Grid */}
          <div data-cw-reveal="" className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:hidden">
            {QUALITY_COMPLIANCE_ITEMS.map((item, idx) => {
              const isSelected = idx === hoveredQualityIndex
              return (
                <button
                  key={item.number}
                  type="button"
                  onClick={() => setHoveredQualityIndex(isSelected ? null : idx)}
                  aria-pressed={isSelected}
                  className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 text-left backdrop-blur-sm transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E66C00] ${
                    isSelected
                      ? 'border-[#E66C00]/85 bg-[#3E6F3A]/95 shadow-[0_10px_24px_rgba(0,0,0,0.32),0_0_16px_rgba(230,108,0,0.2)] ring-1 ring-[#E66C00]/40'
                      : 'border-white/15 bg-[#3E6F3A]/85 shadow-md hover:border-[#E66C00]/45'
                  }`}
                >
                  <span
                    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border bg-[#F7F3E9] text-[#3E6F3A] transition-colors ${
                      isSelected
                        ? 'border-[#E66C00] shadow-[0_0_12px_rgba(230,108,0,0.35)]'
                        : 'border-[#E66C00]/45'
                    }`}
                  >
                    <QualityMilestoneIcon icon={item.icon} />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold leading-snug text-[#FF9E5E]">{item.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#E8EFE8]/80">
                      {item.description}
                    </p>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Regulatory & Documentary Verification Note (No Box) */}
          <div data-cw-reveal="" className="mx-auto mt-6 max-w-4xl text-center text-white">
            <p className="text-[10.5px] font-bold uppercase tracking-[0.22em] text-[#E66C00]">
              Regulatory &amp; Documentary Verification
            </p>
            <p className="mt-1.5 text-xs leading-[1.7] text-white/85 sm:text-[13px]">
              Compliance note: Certification and registration marks are displayed only after
              documentary verification. FSSAI covers health supplements and nutraceuticals. Claims,
              labelling and applicable regulations must be reviewed before treatment or use claims
              appear on ZUST Life products.
            </p>
          </div>
        </div>
      </section>

      {/* 7. Why Consider ZUST for Appropriate Patients? */}
      <section className="w-full bg-[#F7F3E9] py-10 text-[#3E6F3A] sm:py-12">
        <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div data-cw-reveal="left" className="lg:col-span-5">
              <EyebrowBadge>CLINICAL CONSIDERATIONS</EyebrowBadge>
              <h2
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                className="mt-2.5 text-2xl font-semibold leading-[1.16] tracking-tight text-[#3E6F3A] sm:text-3xl lg:text-[2.25rem]"
              >
                Why Consider ZUST for Appropriate Patients?
              </h2>

              <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[#E66C00]/45 bg-white/85 px-4 py-3.5 shadow-2xs">
                <span
                  className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#3E6F3A] text-[11px] font-extrabold text-[#E66C00]"
                  aria-hidden="true"
                >
                  !
                </span>
                <div>
                  <p className="text-[10.5px] font-extrabold uppercase tracking-[0.2em] text-[#E66C00]">
                    Important Note
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#4A5249]">
                    Nutraceuticals are not a substitute for diagnosis, treatment or a balanced diet.
                    Healthcare professionals should evaluate individual patient suitability,
                    medications, contraindications and clinical context.
                  </p>
                </div>
              </div>
            </div>

            {/* Sophisticated Clinical Decision Framework (7 Connected Cards) */}
            <div className="relative lg:col-span-7">
              <div
                className="pointer-events-none absolute bottom-6 left-4 top-6 hidden w-px bg-gradient-to-b from-[#E66C00]/20 via-[#E66C00]/65 to-[#E66C00]/20 sm:block"
                aria-hidden="true"
              />

              <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:pl-8">
                {PATIENT_CONSIDERATIONS.map((point, idx) => (
                  <li
                    key={point.title}
                    data-cw-reveal="scale"
                    style={{ transitionDelay: `${idx * 65}ms` }}
                    className={`group relative flex items-center gap-3.5 rounded-2xl border border-[#3E6F3A]/10 bg-white/90 px-4 py-3.5 shadow-2xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E66C00] hover:bg-white hover:shadow-md ${
                      idx === PATIENT_CONSIDERATIONS.length - 1
                        ? 'sm:col-span-2 sm:mx-auto sm:w-[calc(50%-0.375rem)]'
                        : ''
                    }`}
                  >
                    <span
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E66C00]/40 bg-[#3E6F3A] text-[#E66C00] transition-all duration-300 group-hover:scale-105 group-hover:shadow-[0_0_12px_rgba(230,108,0,0.3)]"
                      aria-hidden="true"
                    >
                      <ClinicalConsiderationIcon icon={point.icon} />
                    </span>

                    <div className="min-w-0 flex-1">
                      <span className="block text-xs font-semibold leading-snug text-[#3E6F3A] sm:text-[13px]">
                        {point.title}
                      </span>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Final CTA Banner */}
      <section
        id="hcp-sample-request"
        className="relative w-full scroll-mt-20 overflow-hidden bg-[#3E6F3A] py-10 text-white sm:py-12"
      >
        {/* Botanical Background Image */}
        <img
          src="/images/cta-botanical-bg.jpg"
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-45"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#3E6F3A]/92 via-[#3E6F3A]/78 to-[#3E6F3A]/68"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col items-center justify-between gap-6 px-4 text-center sm:px-6 lg:flex-row lg:px-8 lg:text-left">
          <div data-cw-reveal="left" className="max-w-2xl">
            <EyebrowBadge hero>ZUSTLife</EyebrowBadge>
            <h2
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              className="mt-2 text-2xl font-semibold leading-tight tracking-tight text-white sm:text-3xl lg:text-[2.25rem]"
            >
              Science You Can Review.{' '}
              <span className="block font-semibold text-[#E66C00]">
                Nutrition You Can Recommend <br/> With Confidence.
              </span>
            </h2>
          </div>

          <div
            data-cw-reveal="right"
            className="flex shrink-0 flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <button
              type="button"
              onClick={() => setEnquiryOpen(true)}
              className="group inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full border border-[#E66C00]/35 bg-[#FFF2E2] px-6 py-3 text-xs font-bold text-[#3E6F3A] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFE4C4] sm:text-[13px]"
            >
              <span>Request Doctor Samples</span>
              <span
                className="transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              >
                &rarr;
              </span>
            </button>

            <button
              type="button"
              onClick={() => setEnquiryOpen(true)}
              className="group inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full border border-white/40 bg-transparent px-6 py-3 text-xs font-semibold text-white transition-all duration-200 hover:border-white hover:bg-white/10 sm:text-[13px]"
            >
              <span>Speak to Our Scientific Team</span>
              <span
                className="transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              >
                &rarr;
              </span>
            </button>
          </div>
        </div>
      </section>

      <EnquiryModal
        isOpen={enquiryOpen}
        eyebrow="HEALTHCARE PROFESSIONALS"
        title="Doctor Sample & Scientific Enquiry"
        description="Request clinic evaluation sample kits, product monographs, or a scientific briefing from our medical affairs team."
        organizationLabel="Clinic / Hospital"
        organizationPlaceholder="Clinic or institution name"
        optionLabel="Request Type"
        options={[
          'Clinic Sample Evaluation Kit',
          'Product Monographs & Dossiers',
          'Scientific Team Briefing',
        ]}
        submitLabel="Submit Enquiry"
        onClose={() => setEnquiryOpen(false)}
      />
    </div>
  )
}