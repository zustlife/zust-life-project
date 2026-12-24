import { EyebrowBadge } from './EyebrowBadge'

export interface HeroEditorialProps {
  onNavigateToSection?: (sectionId: string) => void
}

export function HeroEditorial({ onNavigateToSection }: HeroEditorialProps) {
  return (
    <section
      aria-labelledby="hero-editorial-heading"
      className="relative flex min-h-[460px] w-full flex-1 flex-col justify-center overflow-hidden bg-[#F7F3E9] text-[#3E6F3A] sm:min-h-[480px] md:min-h-[500px] lg:min-h-[560px] min-[1040px]:h-[calc(100svh_-_72px)] min-[1040px]:min-h-[600px]"
    >
      <style>{`
        @keyframes zustHomeHeroUp {
          from {
            opacity: 0;
            transform: translate3d(0, 18px, 0);
          }
          to {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }
        @keyframes zustHomeHeroPortrait {
          from {
            opacity: 0;
            transform: scale(1.03);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        @keyframes zustHomeHeroBreath {
          0%, 100% {
            transform: scale(1) translate3d(0, 0, 0);
          }
          50% {
            transform: scale(1.035) translate3d(-0.6%, -0.4%, 0);
          }
        }
        .zust-home-ease {
          animation-timing-function: cubic-bezier(0.22, 1, 0.36, 1);
          animation-fill-mode: both;
        }
        .zust-home-portrait {
          animation:
            zustHomeHeroPortrait 900ms cubic-bezier(0.22, 1, 0.36, 1) 120ms both,
            zustHomeHeroBreath 18s ease-in-out 1020ms infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .zust-home-ease,
          .zust-home-portrait {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>
      {/* Warm sunlit linen & subtle olive-edge ambient glow on left side */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_28%_22%,rgba(255,252,240,0.92),transparent_55%),radial-gradient(circle_at_0%_55%,rgba(120,134,98,0.14),transparent_24%)]"
        aria-hidden="true"
      />

      {/* Desktop & iPad Pro 13 Full-Width Background with Seamless Multi-Stop Cream Transition */}
      <div
        className="pointer-events-none absolute inset-0 hidden bg-gradient-to-b from-[#3E6F3A] via-[#3E6F3A] to-[#3E6F3A] lg:block"
        aria-hidden="true"
      >
        <img
          src="/images/image%20copy.png"
          alt=""
          loading="lazy"
          decoding="async"
          className="zust-home-portrait absolute bottom-0 right-0 h-[96%] w-[60%] translate-x-6 object-cover object-[center_12%] min-[1040px]:w-[70%] xl:translate-x-10 [mask-image:linear-gradient(to_bottom,transparent_0%,black_6%,black_100%)]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#F7F3E9_0%,#F7F3E9_32%,rgba(247,243,233,0.92)_40%,rgba(247,243,233,0.65)_48%,rgba(247,243,233,0.28)_56%,rgba(247,243,233,0)_66%)]" />
      </div>

      {/* Main Container */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-center px-4 pb-8 pt-4 sm:px-6 sm:pb-10 sm:pt-6 md:px-8 lg:pb-16 lg:pt-4">
        <div className="mx-auto w-full max-w-xl md:max-w-2xl lg:mx-0 lg:max-w-lg min-[1040px]:max-w-xl">
          <div
            className="zust-home-ease"
            style={{ animation: 'zustHomeHeroUp 550ms cubic-bezier(0.22, 1, 0.36, 1) 60ms both' }}
          >
            <EyebrowBadge>SCIENCE-BACKED NUTRITION. A BETTER YOU.</EyebrowBadge>
          </div>

          <h1
            id="hero-editorial-heading"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            className="mt-3.5 text-3xl font-semibold leading-[1.08] tracking-tight text-[#3E6F3A] sm:text-4xl lg:text-[3.25rem]"
          >
            <span
              className="zust-home-ease block"
              style={{ animation: 'zustHomeHeroUp 650ms cubic-bezier(0.22, 1, 0.36, 1) 160ms both' }}
            >
              Smarter Nutrition.
            </span>
            <span
              className="zust-home-ease block text-[#3E6F3A]"
              style={{ animation: 'zustHomeHeroUp 650ms cubic-bezier(0.22, 1, 0.36, 1) 290ms both' }}
            >
              Better Health.
            </span>
            <span
              className="zust-home-ease block"
              style={{ animation: 'zustHomeHeroUp 650ms cubic-bezier(0.22, 1, 0.36, 1) 420ms both' }}
            >
              Every Day.
            </span>
          </h1>

          <p
            className="zust-home-ease mt-3.5 max-w-[520px] text-sm leading-relaxed text-[#4A5249] sm:text-[15px]"
            style={{ animation: 'zustHomeHeroUp 600ms cubic-bezier(0.22, 1, 0.36, 1) 560ms both' }}
          >
            Clinically studied ingredients. Precision formulations. Purpose-designed delivery
            formats to support your everyday health needs.
          </p>

          <div
            className="zust-home-ease mt-6 flex flex-col items-stretch gap-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5"
            style={{ animation: 'zustHomeHeroUp 600ms cubic-bezier(0.22, 1, 0.36, 1) 700ms both' }}
          >
            <a
              href="/products"
              onClick={(event) => {
                if (onNavigateToSection) {
                  event.preventDefault()
                  onNavigateToSection('products')
                }
              }}
              className="group inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-full border border-[#E66C00]/35 bg-[#FFF2E2] px-7 py-3.5 text-xs font-semibold tracking-wide text-[#3E6F3A] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFE4C4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E66C00] sm:text-[13px]"
            >
              <span>Explore Products</span>
              <span
                className="transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              >
                &rarr;
              </span>
            </a>

            <a
              href="/our-science"
              onClick={(event) => {
                if (onNavigateToSection) {
                  event.preventDefault()
                  onNavigateToSection('our-science')
                }
              }}
              className="group inline-flex min-h-[44px] items-center justify-center gap-3 rounded-full border border-[#3E6F3A]/25 bg-white/75 px-4 py-2 text-left transition-all hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3E6F3A] sm:justify-start sm:border-transparent sm:bg-transparent sm:p-0 sm:hover:bg-transparent sm:hover:opacity-85"
            >
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#3E6F3A]/30 bg-white text-[#3E6F3A] shadow-xs transition-transform duration-200 group-hover:scale-105 sm:h-11 sm:w-11">
                <svg className="ml-0.5 h-3.5 w-3.5 fill-current" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M4.5 3.2a.75.75 0 0 1 1.13-.65l7.25 4.3a.75.75 0 0 1 0 1.3l-7.25 4.3A.75.75 0 0 1 4.5 11.8V3.2Z" />
                </svg>
              </span>
              <span className="flex flex-col">
                <span className="text-xs font-bold text-[#3E6F3A]">Our Science</span>
                <span className="text-[11px] text-[#555C52]">See our evidence-led approach</span>
              </span>
            </a>
          </div>

          {/* Separate Mobile/Tablet Stacked Image */}
          <div className="mt-5 overflow-hidden rounded-2xl border border-[#3E6F3A]/10 bg-[#3E6F3A] shadow-md sm:mt-7 lg:hidden">
            <img
              src="/images/image%20copy.png"
              alt="Smiling woman holding a golden supplement capsule and a glass of water"
              loading="lazy"
              decoding="async"
              className="h-52 w-full object-cover object-[68%_15%] sm:h-64 md:h-72"
            />
          </div>

          {/* Three Minimal Line-Icon Pillars with More Breathing Room */}
          <div
            className="zust-home-ease mx-auto mt-5 grid max-w-lg grid-cols-3 divide-x divide-[#3E6F3A]/15 sm:mt-7 lg:mx-0"
            style={{ animation: 'zustHomeHeroUp 600ms cubic-bezier(0.22, 1, 0.36, 1) 840ms both' }}
          >
            <div className="flex flex-col items-center pr-2.5 text-center sm:pr-7">
              <svg
                className="h-5 w-5 text-[#3E6F3A]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M9 3h6" />
                <path d="M10 3v6.2l-4.6 7.8A2 2 0 0 0 7.1 20h9.8a2 2 0 0 0 1.7-3L14 9.2V3" />
                <path d="M8.5 14h7" />
              </svg>
              <span className="mt-2.5 text-[10.5px] font-medium leading-tight text-[#4A5249] sm:text-[11px]">
                Clinically
                <span className="block">Studied</span>
              </span>
            </div>

            <div className="flex flex-col items-center px-2.5 text-center sm:px-7">
              <svg
                className="h-5 w-5 text-[#3E6F3A]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />
                <circle cx="12" cy="12" r="4.5" />
                <circle cx="12" cy="12" r="1.5" fill="currentColor" />
              </svg>
              <span className="mt-2.5 text-[10.5px] font-medium leading-tight text-[#4A5249] sm:text-[11px]">
                Precision
                <span className="block">Formulas</span>
              </span>
            </div>

            <div className="flex flex-col items-center pl-2.5 text-center sm:pl-7">
              <svg
                className="h-5 w-5 text-[#3E6F3A]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10Z" />
              </svg>
              <span className="mt-2.5 text-[10.5px] font-medium leading-tight text-[#4A5249] sm:text-[11px]">
                A Healthier
                <span className="block">Better You</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}