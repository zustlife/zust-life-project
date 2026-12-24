import { type FormEvent, useState } from 'react'
import type { CartItem } from './CartDrawer'
import { EyebrowBadge } from './EyebrowBadge'
import { submitToWeb3Forms } from '../utils/web3forms'

export interface CheckoutPageProps {
  items: CartItem[]
  onUpdateQuantity: (id: string, delta: number) => void
  onRemoveItem: (id: string) => void
  onClearCart: () => void
  onBrowseProducts: () => void
  onTrackOrder: () => void
}

const PRODUCT_PRICES: Record<string, number> = {
  absorb: 1499,
  'gut-relief': 1299,
  oralbiome: 1199,
  sleepcalm: 999,
  'screen-eye': 1399,
}

function getUnitPrice(id: string): number {
  return PRODUCT_PRICES[id] ?? 1299
}

export function CheckoutPage({
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onBrowseProducts,
  onTrackOrder,
}: CheckoutPageProps) {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [city, setCity] = useState('')
  const [stateName, setStateName] = useState('')
  const [pinCode, setPinCode] = useState('')
  const [deliveryMethod, setDeliveryMethod] = useState<'standard' | 'express'>('standard')
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'netbanking' | 'cod'>('upi')
  const [promoCode, setPromoCode] = useState('')
  const [promoApplied, setPromoApplied] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderId: string
    name: string
    email: string
    city: string
    total: number
    itemCount: number
  } | null>(null)

  const subtotal = items.reduce((sum, item) => sum + getUnitPrice(item.id) * item.quantity, 0)
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0
  const shippingFee = items.length === 0 ? 0 : deliveryMethod === 'express' ? 99 : 0
  const total = Math.max(0, subtotal - discount + shippingFee)

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'ZUST10') {
      setPromoApplied(true)
    }
  }

  const handlePlaceOrder = async (event: FormEvent) => {
    event.preventDefault()
    if (items.length === 0 || !fullName.trim() || !email.trim() || !address.trim() || isSubmitting) {
      return
    }

    setIsSubmitting(true)
    setSubmitError(null)

    const orderNumber = `ZL-2026-${Math.floor(1000 + Math.random() * 9000)}`
    const count = items.reduce((sum, item) => sum + item.quantity, 0)
    const itemsSummary = items
      .map((item) => `${item.name} (${item.format}) x${item.quantity}`)
      .join(', ')

    const result = await submitToWeb3Forms(
      `New Zustlife Order ${orderNumber} from ${fullName.trim()}`,
      {
        order_id: orderNumber,
        name: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        address: address.trim(),
        city: city.trim() || 'India',
        state: stateName.trim(),
        pin_code: pinCode.trim(),
        delivery_method: deliveryMethod,
        payment_method: paymentMethod,
        items: itemsSummary,
        total_inr: total,
      },
    )

    setIsSubmitting(false)

    if (!result.ok) {
      setSubmitError(result.error ?? 'Unable to place order right now.')
      return
    }

    setConfirmedOrder({
      orderId: orderNumber,
      name: fullName.trim(),
      email: email.trim(),
      city: city.trim() || 'India',
      total,
      itemCount: count,
    })
    onClearCart()
  }

  if (confirmedOrder) {
    return (
      <section className="w-full bg-[#F7F3E9] py-14 text-[#3E6F3A] sm:py-20">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <div className="rounded-3xl border border-[#3E6F3A]/12 bg-white p-8 text-center shadow-sm sm:p-10">
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#3E6F3A] text-2xl font-bold text-white shadow-sm">
              &#10003;
            </span>
            <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.2em] text-[#E66C00]">
              Order Confirmed
            </p>
            <h1
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              className="mt-2 text-2xl font-semibold text-[#3E6F3A] sm:text-3xl"
            >
              Thank You, {confirmedOrder.name}!
            </h1>
            <p className="mt-2 text-xs leading-relaxed text-[#5B6B73] sm:text-sm">
              Your ZUSTLife order <span className="font-bold text-[#3E6F3A]">{confirmedOrder.orderId}</span>{' '}
              for {confirmedOrder.itemCount} {confirmedOrder.itemCount === 1 ? 'pack' : 'packs'} (
              <span className="font-semibold text-[#3E6F3A]">
                &#8377;{confirmedOrder.total.toLocaleString('en-IN')}
              </span>
              ) has been placed. Confirmation details have been sent to{' '}
              <span className="font-medium text-[#3E6F3A]">{confirmedOrder.email}</span>.
            </p>

            <div className="mt-6 rounded-2xl border border-[#3E6F3A]/10 bg-[#F7F3E9] p-4 text-left text-xs text-[#4A5249]">
              <p>
                <span className="font-semibold text-[#3E6F3A]">Dispatch Location:</span>{' '}
                {confirmedOrder.city}
              </p>
              <p className="mt-1">
                <span className="font-semibold text-[#3E6F3A]">Estimated Delivery:</span>{' '}
                {deliveryMethod === 'express' ? '1–2 Business Days' : '3–5 Business Days'}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={onTrackOrder}
                className="cursor-pointer rounded-full border border-[#E66C00]/35 bg-[#FFF2E2] px-6 py-2.5 text-xs font-semibold text-[#3E6F3A] transition-colors hover:bg-[#FFE4C4]"
              >
                Track Order
              </button>
              <button
                type="button"
                onClick={onBrowseProducts}
                className="cursor-pointer rounded-full border border-[#3E6F3A]/20 bg-white px-6 py-2.5 text-xs font-semibold text-[#3E6F3A] transition-colors hover:bg-[#F7F3E9]"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section
      aria-labelledby="checkout-heading"
      className="w-full bg-[#F7F3E9] py-10 text-[#3E6F3A] sm:py-14"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <EyebrowBadge>SECURE CHECKOUT</EyebrowBadge>
          <h1
            id="checkout-heading"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            className="mt-2.5 text-3xl font-semibold tracking-tight text-[#3E6F3A] sm:text-4xl"
          >
            Complete Your Order
          </h1>
          <p className="mt-1.5 text-xs text-[#5B6B73] sm:text-sm">
            Review your selected ZUSTLife formulations, enter delivery details, and choose your
            payment method.
          </p>
        </div>

        {items.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-[#3E6F3A]/12 bg-white p-10 text-center shadow-2xs">
            <p className="text-base font-semibold text-[#3E6F3A]">Your ZUST bag is empty.</p>
            <p className="mt-1.5 text-xs text-[#5B6B73] sm:text-sm">
              Add one of our targeted nutrition products to proceed to checkout.
            </p>
            <button
              type="button"
              onClick={onBrowseProducts}
              className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E66C00]/35 bg-[#FFF2E2] px-6 py-2.5 text-xs font-semibold text-[#3E6F3A] transition-colors hover:bg-[#FFE4C4]"
            >
              <span>Browse Products</span>
              <span aria-hidden="true">&rarr;</span>
            </button>
          </div>
        ) : (
          <form
            onSubmit={handlePlaceOrder}
            className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start"
          >
            {/* Left 7 Columns: Shipping, Delivery & Payment */}
            <div className="space-y-6 lg:col-span-7">
              <div className="rounded-3xl border border-[#3E6F3A]/10 bg-white p-6 shadow-2xs sm:p-8">
                <h2 className="text-base font-bold text-[#3E6F3A]">1. Shipping Information</h2>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="chk-name" className="block text-xs font-semibold text-[#3E6F3A]">
                      Full Name *
                    </label>
                    <input
                      id="chk-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      className="mt-1 w-full rounded-xl border border-[#3E6F3A]/15 bg-[#FBF9F4] px-3.5 py-2.5 text-sm focus:border-[#3E6F3A] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="chk-email" className="block text-xs font-semibold text-[#3E6F3A]">
                      Email Address *
                    </label>
                    <input
                      id="chk-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1 w-full rounded-xl border border-[#3E6F3A]/15 bg-[#FBF9F4] px-3.5 py-2.5 text-sm focus:border-[#3E6F3A] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="chk-phone" className="block text-xs font-semibold text-[#3E6F3A]">
                      Mobile Number *
                    </label>
                    <input
                      id="chk-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="mt-1 w-full rounded-xl border border-[#3E6F3A]/15 bg-[#FBF9F4] px-3.5 py-2.5 text-sm focus:border-[#3E6F3A] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="chk-pin" className="block text-xs font-semibold text-[#3E6F3A]">
                      PIN Code *
                    </label>
                    <input
                      id="chk-pin"
                      type="text"
                      required
                      value={pinCode}
                      onChange={(e) => setPinCode(e.target.value)}
                      placeholder="500081"
                      className="mt-1 w-full rounded-xl border border-[#3E6F3A]/15 bg-[#FBF9F4] px-3.5 py-2.5 text-sm focus:border-[#3E6F3A] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="chk-address" className="block text-xs font-semibold text-[#3E6F3A]">
                      Street Address *
                    </label>
                    <input
                      id="chk-address"
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="House / Flat No., Building, Street"
                      className="mt-1 w-full rounded-xl border border-[#3E6F3A]/15 bg-[#FBF9F4] px-3.5 py-2.5 text-sm focus:border-[#3E6F3A] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="chk-city" className="block text-xs font-semibold text-[#3E6F3A]">
                      City *
                    </label>
                    <input
                      id="chk-city"
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Hyderabad"
                      className="mt-1 w-full rounded-xl border border-[#3E6F3A]/15 bg-[#FBF9F4] px-3.5 py-2.5 text-sm focus:border-[#3E6F3A] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="chk-state" className="block text-xs font-semibold text-[#3E6F3A]">
                      State *
                    </label>
                    <input
                      id="chk-state"
                      type="text"
                      required
                      value={stateName}
                      onChange={(e) => setStateName(e.target.value)}
                      placeholder="Telangana"
                      className="mt-1 w-full rounded-xl border border-[#3E6F3A]/15 bg-[#FBF9F4] px-3.5 py-2.5 text-sm focus:border-[#3E6F3A] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-[#3E6F3A]/10 bg-white p-6 shadow-2xs sm:p-8">
                <h2 className="text-base font-bold text-[#3E6F3A]">2. Delivery Method</h2>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('standard')}
                    className={`cursor-pointer rounded-2xl border p-4 text-left transition-colors ${
                      deliveryMethod === 'standard'
                        ? 'border-[#3E6F3A] bg-[#EDF4EE]'
                        : 'border-[#3E6F3A]/12 bg-[#FBF9F4]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-bold text-[#3E6F3A]">
                      <span>Standard Delivery</span>
                      <span className="text-[#3E6F3A]">FREE</span>
                    </div>
                    <p className="mt-1 text-[11px] text-[#5B6B73]">3–5 Business Days across India</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('express')}
                    className={`cursor-pointer rounded-2xl border p-4 text-left transition-colors ${
                      deliveryMethod === 'express'
                        ? 'border-[#3E6F3A] bg-[#EDF4EE]'
                        : 'border-[#3E6F3A]/12 bg-[#FBF9F4]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-bold text-[#3E6F3A]">
                      <span>Express Delivery</span>
                      <span>&#8377;99</span>
                    </div>
                    <p className="mt-1 text-[11px] text-[#5B6B73]">1–2 Business Days Priority</p>
                  </button>
                </div>
              </div>

              <div className="rounded-3xl border border-[#3E6F3A]/10 bg-white p-6 shadow-2xs sm:p-8">
                <h2 className="text-base font-bold text-[#3E6F3A]">3. Payment Method</h2>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    { id: 'upi', label: 'UPI / QR' },
                    { id: 'card', label: 'Credit / Debit' },
                    { id: 'netbanking', label: 'NetBanking' },
                    { id: 'cod', label: 'Cash on Delivery' },
                  ].map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setPaymentMethod(option.id as typeof paymentMethod)}
                      className={`cursor-pointer rounded-xl border px-3 py-3 text-xs font-semibold transition-colors ${
                        paymentMethod === option.id
                          ? 'border-[#3E6F3A] bg-[#3E6F3A] text-white'
                          : 'border-[#3E6F3A]/15 bg-[#FBF9F4] text-[#3E6F3A] hover:bg-[#EFEAE0]'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right 5 Columns: Order Summary */}
            <div className="lg:col-span-5">
              <div className="sticky top-24 rounded-3xl border border-[#3E6F3A]/12 bg-white p-6 shadow-sm sm:p-8">
                <h2 className="text-base font-bold text-[#3E6F3A]">Order Summary</h2>

                <ul className="mt-4 divide-y divide-[#3E6F3A]/10">
                  {items.map((item) => (
                    <li key={item.id} className="flex items-center gap-3.5 py-3.5">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-14 w-14 shrink-0 rounded-xl object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold text-[#3E6F3A]">{item.name}</p>
                        <p className="text-[11px] text-[#5B6B73]">
                          {item.format} &middot; &#8377;{getUnitPrice(item.id).toLocaleString('en-IN')}
                        </p>
                        <div className="mt-1.5 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            className="inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-full border border-[#3E6F3A]/20 text-xs font-bold hover:bg-[#3E6F3A] hover:text-white"
                          >
                            -
                          </button>
                          <span className="text-xs font-bold">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            className="inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-full border border-[#3E6F3A]/20 text-xs font-bold hover:bg-[#3E6F3A] hover:text-white"
                          >
                            +
                          </button>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.id)}
                            className="ml-auto cursor-pointer text-[11px] text-[#5B6B73] hover:text-[#3E6F3A] hover:underline"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-[#3E6F3A]">
                        &#8377;{(getUnitPrice(item.id) * item.quantity).toLocaleString('en-IN')}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Promo Code */}
                <div className="mt-4 flex gap-2 border-t border-[#3E6F3A]/10 pt-4">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Promo code (try ZUST10)"
                    className="min-w-0 flex-1 rounded-full border border-[#3E6F3A]/15 bg-[#FBF9F4] px-4 py-2 text-xs text-[#3E6F3A] focus:border-[#3E6F3A] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleApplyPromo}
                    className="cursor-pointer rounded-full border border-[#3E6F3A]/20 px-4 py-2 text-xs font-semibold text-[#3E6F3A] hover:bg-[#F7F3E9]"
                  >
                    {promoApplied ? 'Applied' : 'Apply'}
                  </button>
                </div>

                {/* Totals */}
                <dl className="mt-4 space-y-2 border-t border-[#3E6F3A]/10 pt-4 text-xs">
                  <div className="flex justify-between text-[#5B6B73]">
                    <dt>Subtotal</dt>
                    <dd className="font-semibold text-[#3E6F3A]">
                      &#8377;{subtotal.toLocaleString('en-IN')}
                    </dd>
                  </div>
                  {promoApplied && (
                    <div className="flex justify-between text-[#3E6F3A]">
                      <dt>Promo Discount (10%)</dt>
                      <dd className="font-semibold">-&#8377;{discount.toLocaleString('en-IN')}</dd>
                    </div>
                  )}
                  <div className="flex justify-between text-[#5B6B73]">
                    <dt>Shipping</dt>
                    <dd className="font-semibold text-[#3E6F3A]">
                      {shippingFee === 0 ? 'FREE' : `₹${shippingFee}`}
                    </dd>
                  </div>
                  <div className="flex justify-between border-t border-[#3E6F3A]/10 pt-2.5 text-sm font-bold text-[#3E6F3A]">
                    <dt>Total (Incl. GST)</dt>
                    <dd>&#8377;{total.toLocaleString('en-IN')}</dd>
                  </div>
                </dl>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#E66C00]/35 bg-[#FFF2E2] px-6 py-3.5 text-sm font-semibold text-[#3E6F3A] shadow-sm transition-all hover:bg-[#FFE4C4] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <span>{isSubmitting ? 'Placing Order...' : 'Place Order'}</span>
                  <span aria-hidden="true">&rarr;</span>
                </button>
                {submitError && (
                  <p className="mt-2 text-xs font-medium text-[#B42318]">{submitError}</p>
                )}
              </div>
            </div>
          </form>
        )}
      </div>
    </section>
  )
}