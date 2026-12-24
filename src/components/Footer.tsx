import { useEffect, useState, type FormEvent } from 'react'
import { submitToWeb3Forms } from '../utils/web3forms'

const SUPPORT_INFO: Record<string, { title: string; body: string }> = {
  faqs: {
    title: 'Frequently Asked Questions',
    body: 'ZUSTLife formulations are developed using clinically studied ingredients in purpose-designed formats (sachets, lozenges, and oral strips). For product-specific guidance, consult your healthcare practitioner or email info@zust-life.com.',
  },
  shipping: {
    title: 'Shipping & Delivery',
    body: 'Orders across India typically dispatch within 1–2 business days and arrive within 3–6 business days depending on your PIN code.',
  },
  returns: {
    title: 'Returns & Refunds',
    body: 'Unopened, sealed packs may be returned within 14 days of delivery if damaged or incorrect. Contact info@zust-life.com with your order ID for prompt assistance.',
  },
  privacy: {
    title: 'Privacy Policy',
    body: 'ZUSTLife respects your privacy. Contact details shared via newsletter sign-up or enquiry emails are used strictly for ZUSTLife product and wellness updates and are never sold to third parties.',
  },
  terms: {
    title: 'Terms & Conditions',
    body: 'All ZUSTLife products are FSSAI-licensed nutraceuticals intended for adult nutritional support unless otherwise directed by a healthcare professional.',
  },
  disclaimer: {
    title: 'Disclaimer',
    body: 'ZUSTLife products are nutritional supplements and are not intended to diagnose, treat, cure, or prevent any disease. Please consult a qualified healthcare professional before starting any new regimen.',
  },
}

export function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const [activeInfoKey, setActiveInfoKey] = useState<string | null>(null)

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  useEffect(() => {
    if (!activeInfoKey) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveInfoKey(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeInfoKey])

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!email.trim() || isSubmitting) return

    setIsSubmitting(true)
    setSubmitError(null)

    const result = await submitToWeb3Forms(`New Zustlife Newsletter Subscription: ${email.trim()}`, {
      email: email.trim(),
      form: 'Footer Newsletter',
    })

    setIsSubmitting(false)

    if (!result.ok) {
      setSubmitError(result.error ?? 'Unable to subscribe right now.')
      return
    }

    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer className="w-full border-t border-[#3E6F3A]/10 bg-[#F7F3E9] pt-8 text-[#3E6F3A]">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-x-6 gap-y-7 pb-7 lg:grid-cols-12 lg:gap-6">
          {/* Brand Info */}
          <div className="col-span-2 lg:col-span-3">
            <img
              src="/logo/zustlife-logo.png?v=4"
              alt="ZUSTLife — Smarter Nutrition. Better Health."
              className="h-14 w-auto object-contain sm:h-16"
            />
            <p className="mt-2.5 max-w-sm text-xs leading-relaxed text-[#5B6B73]">
              Targeted nutritional solutions using clinically studied ingredients, precision
              formulations and purpose-designed formats for modern lifestyles.
            </p>

            <div className="mt-3.5 flex items-center gap-2.5">
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="ZUSTLife on LinkedIn"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#3E6F3A]/15 text-[#3E6F3A] transition-colors hover:border-[#3E6F3A] hover:bg-[#3E6F3A] hover:text-white"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="ZUSTLife on Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#3E6F3A]/15 text-[#3E6F3A] transition-colors hover:border-[#3E6F3A] hover:bg-[#3E6F3A] hover:text-white"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37Z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://www.youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="ZUSTLife on YouTube"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#3E6F3A]/15 text-[#3E6F3A] transition-colors hover:border-[#3E6F3A] hover:bg-[#3E6F3A] hover:text-white"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Products */}
          <div className="col-span-1 lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#3E6F3A]">Products</h3>
            <ul className="mt-2.5 space-y-2 text-xs text-[#5B6B73]">
              <li>
                <a href="#absorb" className="inline-block py-0.5 transition-colors hover:text-[#3E6F3A]">
                  ABSORB&reg;
                </a>
              </li>
              <li>
                <a href="#gut-relief" className="inline-block py-0.5 transition-colors hover:text-[#3E6F3A]">
                  GUT RELIEF&reg;
                </a>
              </li>
              <li>
                <a href="#oralbiome" className="inline-block py-0.5 transition-colors hover:text-[#3E6F3A]">
                  ORALBIOME&reg;
                </a>
              </li>
              <li>
                <a href="#sleepcalm" className="inline-block py-0.5 transition-colors hover:text-[#3E6F3A]">
                  SLEEPCALM&reg;
                </a>
              </li>
              <li>
                <a href="#screen-eye" className="inline-block py-0.5 transition-colors hover:text-[#3E6F3A]">
                  SCREEN EYE&reg;
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="col-span-1 lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#3E6F3A]">Company</h3>
            <ul className="mt-2.5 space-y-2 text-xs text-[#5B6B73]">
              <li>
                <a href="#our-science" className="inline-block py-0.5 transition-colors hover:text-[#3E6F3A]">
                  Our Science
                </a>
              </li>
              <li>
                <a href="#corporate-wellness" className="inline-block py-0.5 transition-colors hover:text-[#3E6F3A]">
                  Corporate Wellness
                </a>
              </li>
              <li>
                <a href="#healthcare-professionals" className="inline-block py-0.5 transition-colors hover:text-[#3E6F3A]">
                  For Healthcare Professionals
                </a>
              </li>
              <li>
                <a href="#about-us" className="inline-block py-0.5 transition-colors hover:text-[#3E6F3A]">
                  About Us
                </a>
              </li>
              <li>
                <a href="#contact-us" className="inline-block py-0.5 transition-colors hover:text-[#3E6F3A]">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="col-span-2 lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#3E6F3A]">Support</h3>
            <ul className="mt-2.5 grid grid-cols-2 gap-x-6 gap-y-2 text-xs text-[#5B6B73] lg:block lg:space-y-2">
              <li>
                <a href="#track-order" className="inline-block py-0.5 transition-colors hover:text-[#3E6F3A]">
                  Track Order
                </a>
              </li>
              <li>
                <a href="#faqs" className="inline-block py-0.5 transition-colors hover:text-[#3E6F3A]">
                  FAQs
                </a>
              </li>
              <li>
                <a href="#shipping-policy" className="inline-block py-0.5 transition-colors hover:text-[#3E6F3A]">
                  Shipping &amp; Delivery
                </a>
              </li>
              <li>
                <a href="#returns-policy" className="inline-block py-0.5 transition-colors hover:text-[#3E6F3A]">
                  Returns &amp; Refunds
                </a>
              </li>
              <li>
                <a href="#privacy-policy" className="inline-block py-0.5 transition-colors hover:text-[#3E6F3A]">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#terms-conditions" className="inline-block py-0.5 transition-colors hover:text-[#3E6F3A]">
                  Terms &amp; Conditions
                </a>
              </li>
              <li>
                <a href="#disclaimer" className="inline-block py-0.5 transition-colors hover:text-[#3E6F3A]">
                  Disclaimer
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter & FSSAI */}
          <div className="col-span-2 lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#3E6F3A]">
              Newsletter
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#5B6B73]">
              Get updates on new products, research and wellness insights.
            </p>

            <form onSubmit={handleSubmit} className="mt-2.5 flex flex-col gap-2 sm:flex-row">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (subscribed) setSubscribed(false)
                }}
                placeholder="Your email address"
                aria-label="Email address for newsletter"
                className="min-h-[42px] min-w-0 flex-1 rounded-full border border-[#3E6F3A]/20 bg-white px-4 py-2 text-xs text-[#3E6F3A] placeholder:text-[#5B6B73]/75 focus:border-[#3E6F3A] focus:outline-none"
              />
              <button
                type="submit"
                disabled={isSubmitting}
                className="min-h-[42px] shrink-0 cursor-pointer rounded-full border border-[#E66C00]/35 bg-[#FFF2E2] px-5 py-2 text-xs font-semibold text-[#3E6F3A] transition-colors duration-200 hover:bg-[#FFE4C4] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? 'Sending...' : subscribed ? 'Subscribed!' : 'Subscribe'}
              </button>
            </form>
            {submitError && (
              <p className="mt-1.5 text-[11px] font-medium text-[#B42318]">{submitError}</p>
            )}

            <div className="mt-3.5 inline-flex items-center gap-2 rounded-xl border border-[#3E6F3A]/15 bg-[#F8F8F3] px-3 py-1.5">
              <span className="text-xs font-extrabold tracking-tight text-[#3E6F3A]">fssai</span>
              <span className="text-[10px] leading-tight text-[#3E6F3A]/70">
                FSSAI Licensed Nutraceuticals
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="flex flex-col items-center justify-between gap-1.5 border-t border-[#3E6F3A]/10 py-4 text-center text-[11px] text-[#3E6F3A]/65 sm:flex-row sm:text-left">
          <p>&copy; 2026 ZUSTLife Nutraceuticals Pvt. Ltd. All rights reserved.</p>
          <p className="font-medium text-[#3E6F3A]">Smarter Nutrition. Better Health.</p>
        </div>
      </div>

      {activeInfoKey && SUPPORT_INFO[activeInfoKey] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="footer-info-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setActiveInfoKey(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-[#3E6F3A]/15 bg-[#F7F3E9] p-6 text-[#3E6F3A] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h4
                id="footer-info-title"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                className="text-xl font-bold text-[#3E6F3A]"
              >
                {SUPPORT_INFO[activeInfoKey].title}
              </h4>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setActiveInfoKey(null)}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#3E6F3A]/15 text-sm font-bold text-[#3E6F3A] hover:bg-[#3E6F3A] hover:text-white"
              >
                &times;
              </button>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#4A5249] sm:text-sm">
              {SUPPORT_INFO[activeInfoKey].body}
            </p>
          </div>
        </div>
      )}
    </footer>
  )
}