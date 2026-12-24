import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

interface Ingredient {
  name: string
  benefit: string
  note: string
  image: string
}

const INGREDIENTS: Ingredient[] = [
  {
    name: 'Probiotics',
    benefit: 'Gut & Oral Health',
    note: 'Targeted, clinically characterized strains selected for survival and microbiome balance.',
    image: '/images/ing-probiotics.jpg',
  },
  {
    name: 'Prebiotic Fibers',
    benefit: 'Digestive Health',
    note: 'Gentle soluble fibers studied to nourish beneficial gut flora without harsh bloating.',
    image: '/images/ing-prebiotic-fibers.jpg',
  },
  {
    name: 'L-Theanine',
    benefit: 'Sleep & Calm',
    note: 'Pure amino acid standardized for alpha-wave relaxation and calm mental clarity.',
    image: '/images/ing-l-theanine.jpg',
  },
  {
    name: 'Lutein & Zeaxanthin',
    benefit: 'Eye Health',
    note: 'Macular carotenoids in clinically studied ratios to help filter high-energy blue light.',
    image: '/images/ing-lutein.jpg',
  },
  {
    name: 'Astaxanthin',
    benefit: 'Visual Performance',
    note: 'Potent natural carotenoid researched for eye accommodation and visual fatigue relief.',
    image: '/images/ing-astaxanthin.jpg',
  },
  {
    name: 'Maqui Berry',
    benefit: 'Eye & Antioxidant Support',
    note: 'Anthocyanin-rich Patagonian superfruit studied to support tear-film hydration.',
    image: '/images/ing-maqui-berry.jpg',
  },
  {
    name: 'Natural Botanicals',
    benefit: 'Targeted Benefits',
    note: 'Standardized plant extracts chosen for bioavailability and synergistic daily support.',
    image: '/images/ing-natural-botanicals.jpg',
  },
]

export function ClinicallyStudiedIngredients() {
  const wrapperRef = useRef<HTMLDivElement | null>(null)
  const sectionRef = useRef<HTMLElement | null>(null)
  const viewportRef = useRef<HTMLDivElement | null>(null)
  const trackRef = useRef<HTMLDivElement | null>(null)
  const [activeName, setActiveName] = useState<string>(INGREDIENTS[0].name)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const wrapper = wrapperRef.current
    const section = sectionRef.current
    const viewport = viewportRef.current
    const track = trackRef.current
    if (!wrapper || !section || !viewport || !track) return

    const mm = gsap.matchMedia()

    mm.add('(min-width: 1040px)', () => {
      const getScrollDistance = () => Math.max(0, track.scrollWidth - viewport.clientWidth)

      const syncWrapperHeight = () => {
        const dist = getScrollDistance()
        const sectionHeight = section.offsetHeight
        wrapper.style.height = dist > 0 ? `${sectionHeight + dist}px` : 'auto'
      }

      syncWrapperHeight()
      const resizeObserver = new ResizeObserver(() => {
        syncWrapperHeight()
        ScrollTrigger.refresh()
      })
      resizeObserver.observe(section)
      resizeObserver.observe(viewport)

      const ctx = gsap.context(() => {
        // 1. Progressive scroll-based reveal for header elements
        gsap.fromTo(
          '.csi-reveal',
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.09,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: wrapper,
              start: 'top 80%',
              once: true,
            },
          },
        )

        // 2. Smooth image reveal (scale 1.1 -> 1)
        gsap.fromTo(
          '.csi-card-img',
          { scale: 1.1 },
          {
            scale: 1,
            duration: 0.9,
            stagger: 0.07,
            ease: 'power3.inOut',
            scrollTrigger: {
              trigger: wrapper,
              start: 'top 75%',
              once: true,
            },
          },
        )

        // 3. Vertical-scroll-controlled horizontal card track (right -> left) without DOM reparenting
        gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: wrapper,
            start: 'top top+=72',
            end: 'bottom bottom',
            scrub: 1,
            invalidateOnRefresh: true,
          },
        })
      }, wrapperRef)

      return () => {
        resizeObserver.disconnect()
        wrapper.style.height = 'auto'
        ctx.revert()
      }
    })

    return () => mm.revert()
  }, [])

  return (
    <div ref={wrapperRef} className="relative w-full bg-[#3E6F3A]">
      <section
        ref={sectionRef}
        aria-labelledby="ingredients-heading"
        className="w-full overflow-hidden bg-[#3E6F3A] py-10 text-white sm:py-12 min-[1040px]:sticky min-[1040px]:top-[72px] min-[1040px]:flex min-[1040px]:min-h-[calc(100svh_-_72px)] min-[1040px]:flex-col min-[1040px]:justify-center"
      >
      {/* Seamless Top & Bottom Section Transitions */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-[#E3E4DC]/20 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#E3E4DC]/20 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div>
            <h2
              id="ingredients-heading"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              className="csi-reveal text-2xl font-semibold tracking-tight text-white sm:text-3xl"
            >
              Clinically Studied Ingredients
            </h2>
            <p className="csi-reveal mt-1.5 text-sm text-[#E8EFE8]/85">
              Ingredients with human clinical research. Real health benefits.
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center lg:gap-6">
            <p className="csi-reveal max-w-md text-xs leading-relaxed text-[#E8EFE8]/80 sm:text-[13px]">
              We use ingredients supported by published human clinical studies, preferably
              standardized or branded ingredients used in the research.
            </p>
          </div>
        </div>

        {/* Mobile & iPad Swipe Hint */}
        <p className="mt-5 text-[11px] font-medium text-[#E8EFE8]/75 min-[1040px]:hidden">
          Swipe to explore ingredients &rarr;
        </p>

        {/* Horizontal Scroll-Controlled Viewport (Desktop) / Touch-Swipeable Track (Mobile & iPad) */}
        <div
          ref={viewportRef}
          className="mt-2.5 overflow-x-auto pb-2 snap-x snap-mandatory min-[1040px]:mt-8 min-[1040px]:overflow-hidden min-[1040px]:pb-0"
        >
          <div ref={trackRef} className="flex w-max gap-4 will-change-transform md:gap-5">
            {INGREDIENTS.map((item) => {
              const isActive = item.name === activeName
              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => setActiveName(item.name)}
                  onMouseEnter={() => setActiveName(item.name)}
                  aria-pressed={isActive}
                  className={`group flex w-[260px] shrink-0 snap-start cursor-pointer flex-col justify-between rounded-2xl border bg-[#F7F3E9] p-4 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E66C00] sm:w-[290px] sm:p-5 md:w-[300px] lg:w-[320px] ${
                    isActive
                      ? 'border-[#E66C00] shadow-[0_18px_36px_rgba(0,0,0,0.24)] ring-1 ring-[#E66C00]/60'
                      : 'border-[#E66C00]/25 hover:-translate-y-1 hover:border-[#E66C00]/70 hover:shadow-lg'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-end gap-2">
                      <span className="rounded-full border border-[#3E6F3A]/15 bg-white px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#3E6F3A]">
                        {item.benefit}
                      </span>
                    </div>

                    <div className="mt-3.5 h-44 w-full overflow-hidden rounded-xl bg-white">
                      <img
                        src={item.image}
                        alt={`${item.name} (${item.benefit})`}
                        loading="lazy"
                        decoding="async"
                        className="csi-card-img h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    <h3
                      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                      className="mt-4 text-lg font-semibold leading-snug text-[#3E6F3A]"
                    >
                      {item.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#4E5E55]">
                      {item.note}
                    </p>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
    </div>
  )
}