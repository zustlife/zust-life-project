import { useInView } from '../hooks/useInView'
import { EyebrowBadge } from './EyebrowBadge'

interface BannerSectionProps {
  id: string
  eyebrow: string
  accentTitle: string
  mainTitle: string
  description: string
  ctaLabel: string
  ctaHref: string
  image: string
  imageAlt: string
  imagePosition?: string
  reverse?: boolean
}

function EditorialPromoBanner({
  id,
  eyebrow,
  accentTitle,
  mainTitle,
  description,
  ctaLabel,
  ctaHref,
  image,
  imageAlt,
  imagePosition = 'object-center',
  reverse = false,
}: BannerSectionProps) {
  const { ref: sectionRef, isInView } = useInView<HTMLElement>()

  return (
    <section
      ref={sectionRef}
      id={id}
      aria-labelledby={`${id}-heading`}
      className="w-full overflow-hidden bg-[#F7F3E9] py-3 text-white sm:py-4"
    >
      <div className="relative w-full overflow-hidden bg-[#3E6F3A]">
        {/* Background Photo */}
        <div
          className={`relative h-56 w-full transition-all duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:scale-100 motion-reduce:opacity-100 motion-reduce:transition-none sm:h-64 lg:absolute lg:inset-y-0 lg:h-full lg:w-[74%] ${
            reverse ? 'lg:left-0' : 'lg:right-0'
          } ${isInView ? 'scale-100 opacity-100' : 'scale-[1.03] opacity-0'}`}
        >
          <img
            src={image}
            alt={imageAlt}
            loading="lazy"
            decoding="async"
            className={`h-full w-full object-cover ${imagePosition}`}
          />
          {/* Minimal edge fade into dark forest green so the photo stays bright and wide */}
          <div
            className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3E6F3A] via-[#3E6F3A]/35 to-transparent ${
              reverse
                ? 'lg:bg-gradient-to-l lg:from-[#3E6F3A] lg:via-[#3E6F3A]/75 lg:via-[14%] lg:to-transparent lg:to-[28%]'
                : 'lg:bg-gradient-to-r lg:from-[#3E6F3A] lg:via-[#3E6F3A]/75 lg:via-[14%] lg:to-transparent lg:to-[28%]'
            }`}
            aria-hidden="true"
          />
        </div>

        {/* Dark Forest Green Content Panel */}
        <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div
            style={{ transitionDelay: isInView ? '120ms' : '0ms' }}
            className={`flex flex-col items-start justify-center py-8 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none sm:py-10 lg:w-[38%] lg:py-12 ${
              reverse ? 'lg:ml-auto lg:pl-10' : 'lg:pr-8'
            } ${isInView ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'}`}
          >
            <EyebrowBadge hero>{eyebrow}</EyebrowBadge>

            <h2
              id={`${id}-heading`}
              className="mt-2 text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl lg:text-[2.15rem]"
            >
              <span
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                className="block italic font-semibold text-[#E66C00]"
              >
                {accentTitle}
              </span>
              <span className="mt-0.5 block text-white">{mainTitle}</span>
            </h2>

            <p className="mt-3 max-w-md text-xs leading-relaxed text-white/80 sm:text-sm">
              {description}
            </p>

            <a
              href={ctaHref}
              className="group mt-5 inline-flex items-center gap-2 rounded-full border border-[#E66C00]/35 bg-[#FFF2E2] px-5 py-2.5 text-xs font-bold text-[#3E6F3A] shadow-sm transition-all duration-200 hover:bg-[#FFE4C4] sm:text-[13px]"
            >
              <span>{ctaLabel}</span>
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
    </section>
  )
}

export function AudienceSolutions() {
  return (
    <>
      <EditorialPromoBanner
        id="corporate-wellness"
        eyebrow="Corporate Wellness"
        accentTitle="Healthier People."
        mainTitle="Better Workdays."
        description="Targeted nutritional programs for organisations with screen-intensive and high-performance workforces."
        ctaLabel="Explore Corporate Wellness"
        ctaHref="#corporate-wellness"
        image="/images/corporate-wellness.jpg"
        imageAlt="Corporate wellness and workplace vitality"
        imagePosition="object-[65%_30%]"
      />

      <EditorialPromoBanner
        id="healthcare-professionals"
        eyebrow="For Healthcare Professionals"
        accentTitle="Evidence-led nutrition"
        mainTitle="for better patient support."
        description="Access clinical information, product monographs, literature and request samples."
        ctaLabel="For Healthcare Professionals"
        ctaHref="#healthcare-professionals"
        image="/images/image%20copy%2026.png"
        imageAlt="Clinical nutraceutical formulations for healthcare professionals"
        imagePosition="object-[50%_20%]"
        reverse
      />
    </>
  )
}
