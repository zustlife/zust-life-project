import { type FormEvent, useEffect, useRef, useState } from 'react'
import { submitToWeb3Forms } from '../utils/web3forms'

export interface ContactUsPageProps {
  onNavigateToSection?: (sectionId: string) => void
}

export function ContactUsPage({ onNavigateToSection }: ContactUsPageProps) {
  const rootRef = useRef<HTMLDivElement | null>(null)
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const targets = Array.from(root.querySelectorAll<HTMLElement>('[data-cw-reveal]'))
    if (targets.length === 0) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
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
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' },
    )

    targets.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (!name.trim() || !phone.trim() || !email.trim() || !message.trim() || isSubmitting) return

    setIsSubmitting(true)
    setSubmitError(null)

    const result = await submitToWeb3Forms(`New Zustlife Contact Enquiry from ${name.trim()}`, {
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      message: message.trim(),
    })

    setIsSubmitting(false)

    if (!result.ok) {
      setSubmitError(result.error ?? 'Unable to send right now.')
      return
    }

    setSubmitted(true)
    setEmail('')
    setName('')
    setPhone('')
    setMessage('')
  }

  return (
    <div ref={rootRef} className="flex flex-col bg-[#FAF9F5] text-[#3E6F3A]">
      {/* 1. Full-Width Botanical Hero Banner with Organic White Wave Edge */}
      <section
        aria-labelledby="contact-hero-heading"
        className="relative flex min-h-[260px] w-full flex-col justify-center overflow-hidden bg-[#3E6F3A] pb-12 pt-8 text-white sm:min-h-[280px] sm:pb-14 sm:pt-10 md:min-h-[300px] min-[1040px]:min-h-[320px] min-[1040px]:pb-16 min-[1040px]:pt-12"
      >
        <img
          src="/images/cta-botanical-bg.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-40"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[#3E6F3A]/75"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-[1160px] px-4 text-center sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl">
            <span className="animate-fade-up inline-flex items-center rounded-full border border-white/45 px-4 py-1 text-[11px] font-medium tracking-wide text-white/95">
              Connect With ZUSTLife
            </span>
            <h1
              id="contact-hero-heading"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              className="animate-fade-up-delay-1 mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.85rem]"
            >
              Contact Us
            </h1>
            <p className="animate-fade-up-delay-2 mx-auto mt-2.5 max-w-lg text-xs leading-relaxed text-white/85 sm:text-sm">
              Have a question about our clinically studied formulations, corporate wellness
              programs, or practitioner monographs? Our team is here to help.
            </p>
          </div>
        </div>

        {/* Organic Wavy Bottom Edge */}
        <svg
          className="pointer-events-none absolute -bottom-px left-0 right-0 h-8 w-full text-[#FAF9F5] sm:h-10"
          viewBox="0 0 1440 50"
          fill="currentColor"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0,28 C120,44 210,10 340,26 C470,42 580,12 720,28 C860,44 980,14 1120,26 C1260,38 1350,14 1440,24 L1440,50 L0,50 Z" />
        </svg>
      </section>

      {/* 2. Three Contact Highlight Cards */}
      <section className="w-full bg-[#FAF9F5] pb-8 pt-10 sm:pb-10 sm:pt-12">
        <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-7 md:grid-cols-3 md:gap-6">
            {/* Card 1: Phone / Care Desk (Cream Dashed) */}
            <div
              data-cw-reveal=""
              className="relative flex h-full flex-col justify-between rounded-2xl border border-dashed border-[#3E6F3A]/40 bg-[#EFEAD8]/85 px-6 pb-6 pt-9 shadow-2xs transition-transform duration-300 hover:-translate-y-1"
            >
              <span
                className="absolute -top-5 left-6 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#3E6F3A] text-white shadow-sm"
                aria-hidden="true"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z" />
                </svg>
              </span>

              <div>
                <h2 className="text-base font-bold text-[#3E6F3A] sm:text-lg">
                  Product &amp; Care Desk
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[#5B6B73]">
                  Guidance on daily sachet, lozenge, and oral strip routines as well as order
                  assistance.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigateToSection?.('products')}
                className="mt-5 inline-flex cursor-pointer items-center gap-1.5 self-start text-xs font-bold text-[#3E6F3A] transition-colors hover:text-[#3E6F3A]"
              >
                <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#3E6F3A] text-[10px] text-white">
                  &rarr;
                </span>
                <span>Explore Products</span>
              </button>
            </div>

            {/* Card 2: Featured Center Dark Forest Green Card (Email) */}
            <div
              data-cw-reveal=""
              style={{ transitionDelay: '80ms' }}
              className="relative flex h-full flex-col justify-between rounded-2xl bg-[#3E6F3A] px-6 pb-6 pt-9 text-white shadow-md transition-transform duration-300 hover:-translate-y-1"
            >
              <span
                className="absolute -top-5 left-6 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#E66C00] text-white shadow-sm"
                aria-hidden="true"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </span>

              <div>
                <h2 className="text-base font-bold text-white sm:text-lg">info@zust-life.com</h2>
                <p className="mt-2 text-xs leading-relaxed text-white/85">
                  Reach our nutrition specialists, corporate wellness team, or medical affairs desk
                  anytime.
                </p>
              </div>
              <a
                href="mailto:info@zust-life.com"
                className="mt-5 inline-flex items-center gap-1.5 self-start text-xs font-bold text-white transition-colors hover:text-[#E66C00]"
              >
                <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-white text-[10px] text-[#3E6F3A]">
                  &rarr;
                </span>
                <span>Email Us</span>
              </a>
            </div>

            {/* Card 3: Location (Cream Dashed) */}
            <div
              data-cw-reveal=""
              style={{ transitionDelay: '160ms' }}
              className="relative flex h-full flex-col justify-between rounded-2xl border border-dashed border-[#3E6F3A]/40 bg-[#EFEAD8]/85 px-6 pb-6 pt-9 shadow-2xs transition-transform duration-300 hover:-translate-y-1"
            >
              <span
                className="absolute -top-5 left-6 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#3E6F3A] text-white shadow-sm"
                aria-hidden="true"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </span>

              <div>
                <h2 className="text-base font-bold text-[#3E6F3A] sm:text-lg">Hyderabad, India</h2>
                <p className="mt-2 text-xs leading-relaxed text-[#5B6B73]">
                  ZUSTLife Wellness Pvt. Ltd. — Serving customers, workplaces, and clinicians across
                  India.
                </p>
              </div>
              <a
                href="#contact-location-map"
                className="mt-5 inline-flex items-center gap-1.5 self-start text-xs font-bold text-[#3E6F3A] transition-colors hover:text-[#3E6F3A]"
              >
                <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#3E6F3A] text-[10px] text-white">
                  &rarr;
                </span>
                <span>View Location</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Working Time + Location Map (Left) & Get In Touch Form Card (Right) */}
      <section className="w-full bg-[#FAF9F5] pb-14 pt-6 sm:pb-16 sm:pt-8">
        <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            {/* Left Column: Working Time + Map */}
            <div data-cw-reveal="left" className="lg:col-span-6">
              <h2
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                className="text-xl font-bold text-[#3E6F3A] sm:text-2xl"
              >
                Our Working Time
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#5B6B73]">
                Our customer care, corporate wellness, and clinical documentation teams are available
                during the following hours.
              </p>

              <ul className="mt-4 space-y-2 text-xs font-medium text-[#3E6F3A]">
                <li className="flex items-center gap-2.5">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#3E6F3A] text-[10px] text-white">
                    &#9719;
                  </span>
                  <span>Monday – Friday : 9:30 AM – 6:30 PM IST</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#3E6F3A] text-[10px] text-white">
                    &#9719;
                  </span>
                  <span>Saturday : 10:00 AM – 4:00 PM IST</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#3E6F3A]/20 text-[10px] font-bold text-[#3E6F3A]">
                    &times;
                  </span>
                  <span>Sunday (Closed)</span>
                </li>
              </ul>

              <h3
                id="contact-location-map"
                className="mt-7 text-sm font-bold text-[#3E6F3A]"
              >
                Location :
              </h3>
              <div className="mt-2.5 h-[240px] w-full overflow-hidden rounded-xl border border-[#3E6F3A]/15 bg-[#EAE7DF] shadow-2xs sm:h-[270px] lg:h-[290px]">
                <iframe
                  title="ZUSTLife Hyderabad Location Map"
                  src="https://maps.google.com/maps?q=17.42,78.45&z=12&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                />
              </div>
            </div>

            {/* Right Column: Get In Touch Form */}
            <div data-cw-reveal="right" className="lg:col-span-6">
              <span className="inline-flex items-center rounded-full border border-[#3E6F3A]/45 px-3.5 py-1 text-[11px] font-medium text-[#3E6F3A]">
                Contact Us
              </span>
              <h2
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                className="mt-2.5 text-2xl font-bold tracking-tight text-[#3E6F3A] sm:text-[1.9rem]"
              >
                Get In Touch !
              </h2>

              <div className="mt-5 rounded-2xl border border-[#3E6F3A]/8 bg-white p-6 shadow-[0_14px_40px_rgba(18,63,48,0.08)] sm:p-8">
                {submitted ? (
                  <div className="rounded-xl border border-[#3E6F3A]/25 bg-[#EDF4EE] p-5 text-[#3E6F3A]">
                    <p className="text-sm font-bold text-[#3E6F3A]">
                      Thank you for getting in touch!
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#4A5249]">
                      We&apos;ve received your message and a ZUSTLife team member will reply within
                      one business day.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-4 inline-flex cursor-pointer items-center rounded-full border border-[#E66C00]/35 bg-[#FFF2E2] px-5 py-2 text-xs font-bold text-[#3E6F3A] transition-colors hover:bg-[#FFE4C4]"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-bold text-[#3E6F3A]"
                        >
                          Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Name"
                          className="mt-1.5 w-full rounded-xl border border-dashed border-[#3E6F3A]/35 bg-[#EFEAD8]/75 px-4 py-2.5 text-xs text-[#3E6F3A] placeholder:text-[#5B6B73]/65 focus:border-[#3E6F3A] focus:bg-white focus:outline-none sm:text-sm"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-xs font-bold text-[#3E6F3A]"
                        >
                          Phone
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="Phone"
                          className="mt-1.5 w-full rounded-xl border border-dashed border-[#3E6F3A]/35 bg-[#EFEAD8]/75 px-4 py-2.5 text-xs text-[#3E6F3A] placeholder:text-[#5B6B73]/65 focus:border-[#3E6F3A] focus:bg-white focus:outline-none sm:text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-bold text-[#3E6F3A]"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email"
                        className="mt-1.5 w-full rounded-xl border border-dashed border-[#3E6F3A]/35 bg-[#EFEAD8]/75 px-4 py-2.5 text-xs text-[#3E6F3A] placeholder:text-[#5B6B73]/65 focus:border-[#3E6F3A] focus:bg-white focus:outline-none sm:text-sm"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-bold text-[#3E6F3A]"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        required
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Message"
                        className="mt-1.5 w-full resize-y rounded-xl border border-dashed border-[#3E6F3A]/35 bg-[#EFEAD8]/75 px-4 py-2.5 text-xs text-[#3E6F3A] placeholder:text-[#5B6B73]/65 focus:border-[#3E6F3A] focus:bg-white focus:outline-none sm:text-sm"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-full border border-[#E66C00]/35 bg-[#FFF2E2] px-7 py-2.5 text-xs font-bold text-[#3E6F3A] shadow-xs transition-colors hover:bg-[#FFE4C4] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                    >
                      {isSubmitting ? 'Sending...' : 'Submit Message'}
                    </button>

                    {submitError && (
                      <p className="text-xs font-medium text-[#B42318]">
                        {submitError}{' '}
                        <a
                          href={`mailto:pavan@zust-life.com?subject=${encodeURIComponent(`ZUSTLife Contact Enquiry from ${name.trim()}`)}&body=${encodeURIComponent(`Name: ${name.trim()}\nPhone: ${phone.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`)}`}
                          className="font-bold underline"
                        >
                          Open Email App
                        </a>
                      </p>
                    )}
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}