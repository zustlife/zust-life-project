import { useEffect, useRef, useState } from 'react'
import { EyebrowBadge } from './EyebrowBadge'

interface ProductCard {
  id: string
  name: string
  format: string
  benefits: string[]
  summary: string
  image: string
  imageAlt: string
}

const PRODUCTS: ProductCard[] = [
  {
    id: 'absorb',
    name: 'ABSORB®',
    format: 'Sachet',
    benefits: [
      'Intestinal Barrier Support',
      'Mucosal Health',
      'Nutrient Absorption Support',
    ],
    summary:
      'Formulated in a convenient daily sachet to support intestinal barrier integrity and optimal nutrient uptake.',
    image: '/PRODUCTS/cards/absorb.png',
    imageAlt: 'ZUSTLife ABSORB® box and sachet with blueberries and orange slices',
  },
  {
    id: 'gut-relief',
    name: 'GUT RELIEF®',
    format: 'Sachet',
    benefits: [
      'Supports Regular Bowel Movement',
      'Helps Reduce Gas & Bloating',
      'Digestive Comfort',
    ],
    summary:
      'A gentle, evidence-led digestive blend designed for daily regularity and relief from occasional gas and bloating.',
    image: '/PRODUCTS/cards/gut-relief.png',
    imageAlt: 'ZUSTLife GUT RELIEF® box and sachet with mint and ginger root',
  },
  {
    id: 'oralbiome',
    name: 'ORALBIOME®',
    format: 'Lozenge',
    benefits: [
      'Oral Microbiome Restoration',
      'Teeth & Gum Support',
      'Fresh Breath',
      'Oral Health Balance',
    ],
    summary:
      'Slow-dissolving probiotic lozenges crafted for prolonged oral cavity contact to support teeth, gums, and fresh breath.',
    image: '/PRODUCTS/cards/oralbiome.png',
    imageAlt: 'ZUSTLife ORALBIOME® box and lozenges with fresh mint leaves',
  },
  {
    id: 'sleepcalm',
    name: 'SLEEPCALM®',
    format: 'Oral Strip',
    benefits: [
      'Sleep Maintenance',
      'Relaxation Support',
      'Calm Mind',
    ],
    summary:
      'Fast-dissolving, water-free oral strips formulated to promote relaxation and restful sleep quality.',
    image: '/PRODUCTS/cards/sleepcalm.png',
    imageAlt: 'ZUSTLife SLEEPCALM® box and purple oral strip with lavender',
  },
  {
    id: 'screen-eye',
    name: 'SCREEN EYE®',
    format: 'Oral Strip',
    benefits: [
      'Reduces Eye Fatigue',
      'Supports Tear Film',
      'Macular Health',
    ],
    summary:
      'Targeted carotenoids and botanicals in an on-the-go oral strip for screen-intensive days and visual comfort.',
    image: '/PRODUCTS/cards/screen-eye.png',
    imageAlt: 'ZUSTLife SCREEN EYE® box and green oral strip with bilberries',
  },
]

function ProductInfoCard({
  product,
  onLearnMore,
  onBuyNow,
  className = '',
}: {
  product: ProductCard
  onLearnMore: (product: ProductCard) => void
  onBuyNow: (product: ProductCard) => void
  className?: string
}) {
  return (
    <div
      className={`flex flex-col justify-between rounded-2xl border border-[#E8E2D9] bg-transparent p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#D8CFC2] ${className}`}
    >
      <div>
        <div className="flex items-center justify-between gap-1.5">
          <h3
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            className="whitespace-nowrap text-[15px] font-semibold tracking-tight text-[#3E6F3A] xl:text-[16.5px]"
          >
            {product.name}
          </h3>
          <span className="shrink-0 rounded-full border border-[#E66C00]/25 bg-[#FFF2E2] px-2 py-0.5 text-[9.5px] font-semibold uppercase tracking-wider text-[#E66C00]">
            {product.format}
          </span>
        </div>

        <ul className="mt-2 space-y-1">
          {product.benefits.map((benefit) => (
            <li
              key={benefit}
              className="flex items-start gap-1.5 text-[12px] leading-snug text-[#4A5249]"
            >
              <span
                className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#E66C00]"
                aria-hidden="true"
              />
              <span>{benefit}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#F0EAE1] pt-2.5">
        <button
          type="button"
          onClick={() => onLearnMore(product)}
          className="group/link inline-flex cursor-pointer items-center gap-1 whitespace-nowrap text-[11px] font-semibold text-[#3E6F3A] transition-colors hover:text-[#E66C00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3E6F3A]"
        >
          <span>Learn More</span>
          <span
            className="transition-transform duration-200 group-hover/link:translate-x-1"
            aria-hidden="true"
          >
            &rarr;
          </span>
        </button>

        <button
          type="button"
          onClick={() => onBuyNow(product)}
          className="inline-flex cursor-pointer items-center justify-center whitespace-nowrap rounded-full border border-[#E66C00]/35 bg-[#FFF2E2] px-3.5 py-1 text-[11px] font-semibold text-[#3E6F3A] transition-colors duration-200 hover:bg-[#FFE4C4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E66C00] focus-visible:ring-offset-2"
        >
          Buy Now
        </button>
      </div>
    </div>
  )
}

function ProductPhotoCard({
  product,
  className = '',
}: {
  product: ProductCard
  className?: string
}) {
  return (
    <div
      className={`group overflow-hidden rounded-2xl border border-[#E8E2D9] bg-white shadow-[0_6px_24px_rgba(43,38,32,0.04)] ${className}`}
    >
      <img
        src={product.image}
        alt={product.imageAlt}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
      />
    </div>
  )
}

export interface TargetedNutritionProps {
  onAddToCart?: (product: { id: string; name: string; format: string; image: string }) => void
}

export function TargetedNutrition({ onAddToCart }: TargetedNutritionProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [isInView, setIsInView] = useState(() => {
    if (typeof window === 'undefined') return true
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })
  const [absorb, gutRelief, oralbiome, sleepcalm, screenEye] = PRODUCTS
  const [selectedProduct, setSelectedProduct] = useState<ProductCard | null>(null)
  const [addedProduct, setAddedProduct] = useState<string | null>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = sectionRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!selectedProduct) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProduct(null)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedProduct])

  useEffect(() => {
    if (!addedProduct) return
    const timer = window.setTimeout(() => setAddedProduct(null), 3200)
    return () => window.clearTimeout(timer)
  }, [addedProduct])

  const handleBuyNow = (product: ProductCard) => {
    onAddToCart?.({
      id: product.id,
      name: product.name,
      format: product.format,
      image: product.image,
    })
    setAddedProduct(product.name)
    setSelectedProduct(null)
  }

  return (
    <section
      ref={sectionRef}
      id="products"
      aria-labelledby="targeted-nutrition-heading"
      className="flex w-full flex-col justify-center overflow-hidden bg-[#F7F3E9] py-10 text-[#2B2620] sm:py-12"
    >
      <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8">
        {/* Centered Editorial Header matching reference */}
        <div
          className={`mx-auto max-w-2xl text-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
            isInView ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
          }`}
        >
          <EyebrowBadge>Targeted Nutrition</EyebrowBadge>

          <h2
            id="targeted-nutrition-heading"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            className="mt-2.5 text-2xl font-semibold leading-[1.16] tracking-tight text-[#3E6F3A] sm:text-3xl lg:text-[2.25rem]"
          >
            Real Health Needs. Targeted Nutrition.
          </h2>

          <p className="mt-2 text-sm leading-relaxed text-[#4A5249]">
            Five focused solutions, scientifically formulated to support your everyday health and
            wellness needs.
          </p>
        </div>

        {/* Mobile Swipe Hint */}
        <p className="mt-5 text-center text-[11px] font-medium text-[#5B6B73] sm:hidden">
          Swipe to explore all 5 products &rarr;
        </p>

        {/* All 5 Products in One Frame (Horizontal on Mobile, Alternating Grid on Desktop) */}
        <div className="mt-2.5 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:mt-8 sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:grid-cols-5 lg:gap-4">
          {/* Column 1: Photo top (from up), Info bottom (from down) */}
          <div id={absorb.id} className="flex w-[78vw] max-w-[290px] shrink-0 snap-start scroll-mt-24 flex-col gap-4 sm:w-auto sm:max-w-none lg:h-[436px]">
            <div
              style={{ transitionDelay: isInView ? '60ms' : '0ms' }}
              className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none lg:h-[205px] lg:shrink-0 ${
                isInView ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'
              }`}
            >
              <ProductPhotoCard product={absorb} className="aspect-[4/3] w-full lg:aspect-auto lg:h-full" />
            </div>
            <div
              style={{ transitionDelay: isInView ? '120ms' : '0ms' }}
              className={`flex flex-1 flex-col transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
                isInView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
            >
              <ProductInfoCard
                product={absorb}
                onLearnMore={setSelectedProduct}
                onBuyNow={handleBuyNow}
                className="flex-1"
              />
            </div>
          </div>

          {/* Column 2: Info top (from up), Photo bottom (from down) */}
          <div
            id={gutRelief.id}
            className="flex w-[78vw] max-w-[290px] shrink-0 snap-start scroll-mt-24 flex-col-reverse gap-4 sm:w-auto sm:max-w-none lg:h-[436px] lg:flex-col"
          >
            <div
              style={{ transitionDelay: isInView ? '130ms' : '0ms' }}
              className={`flex flex-1 flex-col transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
                isInView ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'
              }`}
            >
              <ProductInfoCard
                product={gutRelief}
                onLearnMore={setSelectedProduct}
                onBuyNow={handleBuyNow}
                className="flex-1"
              />
            </div>
            <div
              style={{ transitionDelay: isInView ? '190ms' : '0ms' }}
              className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none lg:h-[205px] lg:shrink-0 ${
                isInView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
            >
              <ProductPhotoCard product={gutRelief} className="aspect-[4/3] w-full lg:aspect-auto lg:h-full" />
            </div>
          </div>

          {/* Column 3: Photo top (from up), Info bottom (from down) */}
          <div id={oralbiome.id} className="flex w-[78vw] max-w-[290px] shrink-0 snap-start scroll-mt-24 flex-col gap-4 sm:w-auto sm:max-w-none lg:h-[436px]">
            <div
              style={{ transitionDelay: isInView ? '200ms' : '0ms' }}
              className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none lg:h-[205px] lg:shrink-0 ${
                isInView ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'
              }`}
            >
              <ProductPhotoCard product={oralbiome} className="aspect-[4/3] w-full lg:aspect-auto lg:h-full" />
            </div>
            <div
              style={{ transitionDelay: isInView ? '260ms' : '0ms' }}
              className={`flex flex-1 flex-col transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
                isInView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
            >
              <ProductInfoCard
                product={oralbiome}
                onLearnMore={setSelectedProduct}
                onBuyNow={handleBuyNow}
                className="flex-1"
              />
            </div>
          </div>

          {/* Column 4: Info top (from up), Photo bottom (from down) */}
          <div
            id={sleepcalm.id}
            className="flex w-[78vw] max-w-[290px] shrink-0 snap-start scroll-mt-24 flex-col-reverse gap-4 sm:w-auto sm:max-w-none lg:h-[436px] lg:flex-col"
          >
            <div
              style={{ transitionDelay: isInView ? '270ms' : '0ms' }}
              className={`flex flex-1 flex-col transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
                isInView ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'
              }`}
            >
              <ProductInfoCard
                product={sleepcalm}
                onLearnMore={setSelectedProduct}
                onBuyNow={handleBuyNow}
                className="flex-1"
              />
            </div>
            <div
              style={{ transitionDelay: isInView ? '330ms' : '0ms' }}
              className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none lg:h-[205px] lg:shrink-0 ${
                isInView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
            >
              <ProductPhotoCard product={sleepcalm} className="aspect-[4/3] w-full lg:aspect-auto lg:h-full" />
            </div>
          </div>

          {/* Column 5: Photo top (from up), Info bottom (from down) */}
          <div
            id={screenEye.id}
            className="flex w-[78vw] max-w-[290px] shrink-0 snap-start scroll-mt-24 flex-col gap-4 sm:col-span-2 sm:mx-auto sm:w-full sm:max-w-[calc(50%-0.5rem)] lg:col-span-1 lg:mx-0 lg:max-w-none lg:min-h-[436px]"
          >
            <div
              style={{ transitionDelay: isInView ? '340ms' : '0ms' }}
              className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none lg:h-[205px] lg:shrink-0 ${
                isInView ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'
              }`}
            >
              <ProductPhotoCard product={screenEye} className="aspect-[4/3] w-full lg:aspect-auto lg:h-full" />
            </div>
            <div
              style={{ transitionDelay: isInView ? '400ms' : '0ms' }}
              className={`flex flex-1 flex-col transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
                isInView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
            >
              <ProductInfoCard
                product={screenEye}
                onLearnMore={setSelectedProduct}
                onBuyNow={handleBuyNow}
                className="flex-1"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Quick-View Product Modal */}
      {selectedProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[2px]"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-3xl border border-[#E8E2D9] bg-[#F7F3E9] p-4 text-[#2B2620] shadow-2xl sm:p-5"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProduct(null)}
              aria-label="Close product details"
              className="absolute right-3.5 top-3.5 z-10 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#E8E2D9] bg-white text-sm font-bold text-[#2B2620] shadow-xs transition-colors hover:bg-[#EFE8DA]"
            >
              &times;
            </button>

            <div className="overflow-hidden rounded-2xl border border-[#E8E2D9] bg-white">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.imageAlt}
                className="h-52 w-full object-cover object-center sm:h-60"
              />
            </div>

            <div className="mt-3.5 flex items-center justify-between gap-2">
              <h3
                id="product-modal-title"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                className="text-xl font-semibold text-[#3E6F3A] sm:text-2xl"
              >
                {selectedProduct.name}
              </h3>
              <span className="rounded-full border border-[#E66C00]/25 bg-[#FFF2E2] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#E66C00]">
                {selectedProduct.format}
              </span>
            </div>

            <p className="mt-1.5 text-xs leading-relaxed text-[#6E655D] sm:text-[13px]">
              {selectedProduct.summary}
            </p>

            <ul className="mt-3 space-y-1">
              {selectedProduct.benefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-center gap-2 text-xs font-medium text-[#2B2620]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E66C00]" aria-hidden="true" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex items-center justify-end gap-3 border-t border-[#E8E2D9] pt-3">
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                className="cursor-pointer rounded-full border border-[#D8CFC2] px-5 py-2 text-xs font-semibold text-[#2B2620] transition-colors hover:bg-[#EFE8DA]"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => handleBuyNow(selectedProduct)}
                className="cursor-pointer rounded-full border border-[#E66C00]/35 bg-[#FFF2E2] px-6 py-2 text-xs font-semibold text-[#3E6F3A] transition-colors hover:bg-[#FFE4C4]"
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Quick-Buy Confirmation Toast */}
      {addedProduct && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-full border border-[#E66C00]/50 bg-[#3E6F3A] px-5 py-3 text-xs font-semibold text-white shadow-lg"
        >
          <span className="h-2 w-2 rounded-full bg-[#E66C00]" aria-hidden="true" />
          <span>{addedProduct} selected — ready for checkout</span>
        </div>
      )}
    </section>
  )
}