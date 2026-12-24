import type { ReactNode } from 'react'
import { useInView } from '../hooks/useInView'
import { EyebrowBadge } from './EyebrowBadge'

interface ScientificPrinciple {
  step: string
  title: string
  description: string
  icon: ReactNode
}

const PRINCIPLES: ScientificPrinciple[] = [
  {
    step: '',
    title: 'Identify the Health Need',
    description: 'Understand specific health concerns and nutritional requirements.',
    icon: (
      <svg
        className="h-6 w-6 text-[#3E6F3A]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
        <path d="M11 8v6" />
        <path d="M8 11h6" />
      </svg>
    ),
  },
  {
    step: '',
    title: 'Review Human Clinical Evidence',
    description: 'Evaluate scientific research and human clinical studies.',
    icon: (
      <svg
        className="h-6 w-6 text-[#3E6F3A]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="5" y="4" width="14" height="17" rx="2" />
        <path d="M9 4V2h6v2" />
        <path d="M9 11h6" />
        <path d="M9 15h4" />
      </svg>
    ),
  },
  {
    step: '',
    title: 'Select Clinically Studied Ingredients',
    description: 'Choose ingredients supported by scientific evidence.',
    icon: (
      <svg
        className="h-6 w-6 text-[#3E6F3A]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 21V9" />
        <path d="M12 13c-3.5 0-6-2.5-6-6 3.5 0 6 2.5 6 6Z" />
        <path d="M12 11c3.5 0 6-2.5 6-6-3.5 0-6 2.5-6 6Z" />
      </svg>
    ),
  },
  {
    step: '',
    title: 'Optimize Formulation & Dose',
    description: 'Develop precise formulations with carefully considered ingredient levels.',
    icon: (
      <svg
        className="h-6 w-6 text-[#3E6F3A]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M9 3h6" />
        <path d="M10 3v6.2l-4.6 7.8A2 2 0 0 0 7.1 20h9.8a2 2 0 0 0 1.7-3L14 9.2V3" />
        <path d="M8.5 14h7" />
      </svg>
    ),
  },
  {
    step: '',
    title: 'Choose the Right Delivery Format',
    description: 'Select suitable delivery formats for effective and convenient use.',
    icon: (
      <svg
        className="h-6 w-6 text-[#3E6F3A]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
        <path d="m3.3 7 8.7 5 8.7-5" />
        <path d="M12 22V12" />
      </svg>
    ),
  },
  {
    step: '',
    title: 'Test for Quality & Stability',
    description: 'Prioritize product quality, consistency and stability.',
    icon: (
      <svg
        className="h-6 w-6 text-[#3E6F3A]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
]

export function OurPhilosophy() {
  const { ref: sectionRef, isInView } = useInView<HTMLElement>()

  return (
    <section
      ref={sectionRef}
      id="our-science"
      aria-labelledby="our-philosophy-heading"
      className="w-full overflow-hidden bg-[#F7F3E9] py-10 text-[#3E6F3A] sm:py-12"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-8">
          {/* Left Side (~38%): Label, Heading, Description & CTA */}
          <div
            className={`flex flex-col items-start transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none lg:col-span-4 ${
              isInView ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
            }`}
          >
            <EyebrowBadge>OUR PHILOSOPHY</EyebrowBadge>

            <h2
              id="our-philosophy-heading"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              className="mt-2.5 text-2xl font-semibold leading-[1.16] tracking-tight text-[#3E6F3A] sm:text-3xl lg:text-[2.25rem]"
            >
              Science First.
              <span className="mt-0.5 block text-[#3E6F3A]">Purpose Always.</span>
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#3E6F3A]/80 sm:text-[15px]">
              We don&apos;t add ingredients just to make a longer label. Every ZUSTLife formulation
              is designed around a specific health need, using clinically studied ingredients in
              evidence-led doses and delivery formats.
            </p>
          </div>

          {/* Right Side (~62%): Connected 6-Step Scientific Process & Pale Gold Banner (no white box) */}
          <div className="lg:col-span-8">
            <div className="relative grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-3 sm:gap-x-4 sm:gap-y-6 lg:grid-cols-6 lg:gap-x-3.5">
              {/* Subtle horizontal process line connecting the 6 circles on desktop */}
              <div
                style={{ transitionDelay: isInView ? '200ms' : '0ms' }}
                className={`pointer-events-none absolute left-[8.33%] right-[8.33%] top-7 hidden h-px origin-left bg-[#E66C00]/30 transition-transform duration-800 ease-out motion-reduce:scale-x-100 lg:block ${
                  isInView ? 'scale-x-100' : 'scale-x-0'
                }`}
                aria-hidden="true"
              />

              {PRINCIPLES.map((item, idx) => (
                <div
                  key={item.title}
                  style={{ transitionDelay: isInView ? `${100 + idx * 75}ms` : '0ms' }}
                  className={`group relative flex flex-col items-center text-center transition-all duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
                    isInView ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
                  }`}
                >
                  {/* Subtle gold chevron between steps on desktop */}
                  {idx < PRINCIPLES.length - 1 && (
                    <span
                      className="pointer-events-none absolute -right-2.5 top-7 z-10 hidden -translate-y-1/2 bg-[#F7F3E9] px-1 text-xs font-bold text-[#E66C00] lg:block"
                      aria-hidden="true"
                    >
                      &rsaquo;
                    </span>
                  )}

                  {/* Circular Gold-Outlined Icon */}
                  <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-[#E66C00]/65 bg-white shadow-2xs transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-[#E66C00] group-hover:bg-[#FFF2E2] sm:h-14 sm:w-14">
                    {item.icon}
                  </div>

                  <h3 className="mt-2.5 flex min-h-[2.25rem] items-start justify-center text-[13px] font-bold leading-snug text-[#3E6F3A] sm:mt-3 sm:min-h-[2.75rem] sm:text-sm lg:min-h-[3.6rem]">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-xs leading-snug text-[#3E6F3A]/75 sm:mt-1.5 sm:text-[13px]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Bottom Highlight Banner (Pale Gold) */}
            <div className="mt-7 flex items-center justify-center gap-3 rounded-xl border border-[#E66C00]/35 bg-[#FFF2E2]/90 px-4 py-3 text-center">
              <svg
                className="h-4 w-4 shrink-0 text-[#3E6F3A]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 22c4-4 6-7.5 6-11.5A6 6 0 0 0 6 10.5C6 14.5 8 18 12 22Z" />
                <path d="M12 13V7" />
              </svg>
              <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#3E6F3A] sm:text-xs sm:tracking-[0.2em]">
                PRECISION NUTRITION. REAL IMPACT.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}