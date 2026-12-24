import { type FormEvent, useState } from 'react'
import { EyebrowBadge } from './EyebrowBadge'

export interface TrackOrderPageProps {
  onBrowseProducts?: () => void
  onContactSupport?: () => void
}

const ORDER_STEPS = [
  { label: 'Order Placed', date: 'Confirmed', done: true },
  { label: 'Quality & Batch Verified', date: 'Passed QC', done: true },
  { label: 'Dispatched from Hyderabad', date: 'In Transit', done: true },
  { label: 'Delivered', date: 'Estimated 1–2 Days', done: false },
] as const

export function TrackOrderPage({ onBrowseProducts, onContactSupport }: TrackOrderPageProps) {
  const [orderId, setOrderId] = useState('')
  const [contact, setContact] = useState('')
  const [trackedOrderId, setTrackedOrderId] = useState<string | null>(null)

  const handleTrack = (event: FormEvent) => {
    event.preventDefault()
    if (!orderId.trim() || !contact.trim()) return
    setTrackedOrderId(orderId.trim().toUpperCase())
  }

  return (
    <section
      aria-labelledby="track-order-heading"
      className="w-full bg-[#F7F3E9] py-12 text-[#3E6F3A] sm:py-16"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <EyebrowBadge>ORDER TRACKING</EyebrowBadge>
          <h1
            id="track-order-heading"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            className="mt-3 text-3xl font-semibold tracking-tight text-[#3E6F3A] sm:text-4xl"
          >
            Track Your ZUSTLife Order
          </h1>
          <p className="mt-2 text-xs leading-relaxed text-[#5B6B73] sm:text-sm">
            Enter your Order ID and email address or mobile number to view your shipment status.
          </p>
        </div>

        <form
          onSubmit={handleTrack}
          className="mt-8 rounded-3xl border border-[#3E6F3A]/12 bg-white p-6 shadow-xs sm:p-8"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="track-id" className="block text-xs font-semibold text-[#3E6F3A]">
                Order ID *
              </label>
              <input
                id="track-id"
                type="text"
                required
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                placeholder="e.g. ZL-2026-8419"
                className="mt-1.5 w-full rounded-xl border border-[#3E6F3A]/15 bg-[#FBF9F4] px-3.5 py-2.5 text-sm text-[#3E6F3A] focus:border-[#3E6F3A] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="track-contact" className="block text-xs font-semibold text-[#3E6F3A]">
                Email or Phone *
              </label>
              <input
                id="track-contact"
                type="text"
                required
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 w-full rounded-xl border border-[#3E6F3A]/15 bg-[#FBF9F4] px-3.5 py-2.5 text-sm text-[#3E6F3A] focus:border-[#3E6F3A] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                setOrderId('ZL-2026-8419')
                setContact('info@zust-life.com')
                setTrackedOrderId('ZL-2026-8419')
              }}
              className="cursor-pointer text-xs font-semibold text-[#3E6F3A] underline-offset-4 hover:underline"
            >
              Try sample order (ZL-2026-8419)
            </button>

            <button
              type="submit"
              className="cursor-pointer rounded-full border border-[#E66C00]/35 bg-[#FFF2E2] px-7 py-2.5 text-xs font-semibold text-[#3E6F3A] transition-colors hover:bg-[#FFE4C4]"
            >
              Track Shipment &rarr;
            </button>
          </div>
        </form>

        {trackedOrderId && (
          <div className="mt-6 rounded-3xl border border-[#3E6F3A]/12 bg-white p-6 shadow-xs sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#3E6F3A]/10 pb-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#E66C00]">
                  Shipment Status
                </p>
                <h2 className="text-lg font-bold text-[#3E6F3A]">Order #{trackedOrderId}</h2>
              </div>
              <span className="rounded-full bg-[#EDF4EE] px-3.5 py-1 text-xs font-bold text-[#3E6F3A]">
                In Transit
              </span>
            </div>

            <ol className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-4">
              {ORDER_STEPS.map((step, idx) => (
                <li
                  key={step.label}
                  className={`rounded-2xl border p-4 ${
                    step.done
                      ? 'border-[#3E6F3A]/30 bg-[#EDF4EE]/65'
                      : 'border-[#3E6F3A]/10 bg-[#FBF9F4]'
                  }`}
                >
                  <span
                    className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold ${
                      step.done ? 'bg-[#3E6F3A] text-white' : 'bg-[#3E6F3A]/15 text-[#3E6F3A]'
                    }`}
                  >
                    {step.done ? '✓' : idx + 1}
                  </span>
                  <p className="mt-2.5 text-xs font-bold text-[#3E6F3A]">{step.label}</p>
                  <p className="mt-0.5 text-[11px] text-[#5B6B73]">{step.date}</p>
                </li>
              ))}
            </ol>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#3E6F3A]/10 pt-4 text-xs">
              <button
                type="button"
                onClick={onContactSupport}
                className="cursor-pointer font-semibold text-[#3E6F3A] hover:text-[#3E6F3A]"
              >
                Need help with this order? Contact Support &rarr;
              </button>
              <button
                type="button"
                onClick={onBrowseProducts}
                className="cursor-pointer font-semibold text-[#3E6F3A] hover:underline"
              >
                Browse Products
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}