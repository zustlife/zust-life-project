import { useInView } from '../hooks/useInView'

interface LifestyleItem {
  title: string
  image: string
  alt: string
  objectPosition?: string
}

const LIFESTYLE_ITEMS: LifestyleItem[] = [
  {
    title: 'Work Better',
    image: '/images/image%20copy%2024.png',
    alt: 'Work Better — Sustained focus and daily energy with ZUSTLife',
    objectPosition: 'object-[50%_25%]',
  },
  {
    title: 'Feel Lighter',
    image: '/images/image%20copy%2023.png',
    alt: 'Feel Lighter — Digestive comfort and balance with ZUSTLife',
    objectPosition: 'object-[50%_24%]',
  },
  {
    title: 'Sleep Deeper',
    image: '/images/life-sleep-deeper.jpg',
    alt: 'Sleep Deeper — Restful nights and calm mind with ZUSTLife',
    objectPosition: 'object-[50%_22%]',
  },
  {
    title: 'See Clearly',
    image: '/images/life-see-clearly.jpg',
    alt: 'See Clearly — Digital eye and macular support with ZUSTLife',
    objectPosition: 'object-[50%_25%]',
  },
  {
    title: 'Live Healthier',
    image: '/images/life-live-healthier.jpg',
    alt: 'Live Healthier — Daily cellular and immune care with ZUSTLife',
    objectPosition: 'object-[50%_72%]',
  },
  {
    title: 'Smile Brighter',
    image: '/images/life-smile-brighter.jpg',
    alt: 'Smile Brighter — Oral microbiome and fresh balance with ZUSTLife',
    objectPosition: 'object-[50%_30%]',
  },
]

export function EverydayLife() {
  const { ref: sectionRef, isInView } = useInView<HTMLElement>()

  return (
    <section
      ref={sectionRef}
      aria-labelledby="everyday-life-heading"
      className="w-full overflow-hidden bg-[#F7F3E9] py-10 text-[#3E6F3A] sm:py-12"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div
          className={`flex flex-col justify-between gap-4 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none sm:flex-row sm:items-end ${
            isInView ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
          }`}
        >
          <div className="max-w-2xl">
            <h2
              id="everyday-life-heading"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              className="text-2xl font-semibold leading-[1.16] tracking-tight text-[#3E6F3A] sm:text-3xl lg:text-[2.25rem]"
            >
              Designed for Your Everyday Life
            </h2>
            <p className="mt-1.5 text-sm text-[#4A5249]">
              Targeted nutrition for work, home and everything in between.
            </p>
          </div>

          <a
            href="#products"
            className="group inline-flex shrink-0 items-center gap-2 self-start text-xs font-semibold text-[#3E6F3A] transition-colors hover:text-[#E66C00] sm:self-end"
          >
            <span>Explore Solutions</span>
            <span
              className="transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            >
              &rarr;
            </span>
          </a>
        </div>

        <p className="mt-4 text-[11px] font-medium text-[#5B6B73] sm:hidden">
          Swipe to explore &rarr;
        </p>

        <div className="mt-2.5 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:mt-8 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:pb-0 lg:grid-cols-3">
          {LIFESTYLE_ITEMS.map((item, idx) => (
            <article
              key={item.title}
              style={{ transitionDelay: isInView ? `${80 + idx * 75}ms` : '0ms' }}
              className={`group relative flex aspect-[4/3] w-[78vw] max-w-[300px] shrink-0 snap-start items-end overflow-hidden rounded-2xl border border-[#3E6F3A]/10 bg-[#3E6F3A] shadow-sm transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-lg motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none sm:w-auto sm:max-w-none ${
                isInView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
              }`}
            >
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                className={`absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04] ${
                  item.objectPosition ?? 'object-center'
                }`}
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3E6F3A]/90 via-[#3E6F3A]/25 to-transparent"
                aria-hidden="true"
              />
              <div className="relative z-10 w-full p-5">
                <h3
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  className="text-xl font-semibold tracking-tight text-white sm:text-[1.35rem]"
                >
                  {item.title}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}