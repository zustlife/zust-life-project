import { useInView } from '../hooks/useInView'

export function CtaBanner() {
  const { ref: sectionRef, isInView } = useInView<HTMLElement>()

  return (
    <section
      ref={sectionRef}
      aria-label="Find Your ZUST"
      className="w-full overflow-hidden bg-[#F7F3E9] py-3 text-white sm:py-4"
    >
      <div className="relative w-full overflow-hidden bg-[#3E6F3A] py-6 sm:py-7">
        {/* Botanical Background Image */}
        <img
          src="/images/cta-botanical-bg.jpg"
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right"
        />
        {/* Subtle readability overlay on left/center */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#3E6F3A]/85 via-[#3E6F3A]/60 to-transparent"
          aria-hidden="true"
        />

        <div
          className={`relative z-10 mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-5 px-4 text-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none sm:px-6 lg:flex-row lg:justify-between lg:gap-8 lg:px-8 ${
            isInView ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
          }`}
        >
            {/* Brand Logo */}
            <div className="inline-flex shrink-0 items-center rounded-2xl bg-[#F7F3E9] px-4 py-2 shadow-sm">
              <img
                src="/logo/zustlife-logo.png?v=4"
                alt="ZUSTLife — Smarter Nutrition. Better Health."
                className="h-10 w-auto object-contain sm:h-12"
              />
            </div>

            {/* Tagline */}
            <h2
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              className="text-lg font-medium leading-snug tracking-tight text-white sm:text-xl lg:text-center"
            >
              Nutrition shouldn&apos;t be generic.
              <span className="block text-[#F3EFE6]">Neither are you.</span>
            </h2>

            {/* Gold CTA Button */}
            <a
              href="#products"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-[#E66C00]/35 bg-[#FFF2E2] px-7 py-3 text-xs font-bold tracking-wide text-[#3E6F3A] hover:bg-[#FFE4C4] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 sm:text-sm"
            >
              <span>Find Your ZUST</span>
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
  )
}
