import { useEffect, useState, type FormEvent } from 'react'
import { submitToWeb3Forms } from '../utils/web3forms'

export interface CartItem {
  id: string
  name: string
  format: string
  image: string
  quantity: number
}

interface CartDrawerProps {
  isOpen: boolean
  items: CartItem[]
  onClose: () => void
  onUpdateQuantity: (id: string, delta: number) => void
  onRemoveItem: (id: string) => void
  onClearCart: () => void
  onBrowseProducts: () => void
  onProceedToCheckout?: () => void
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onBrowseProducts,
  onProceedToCheckout,
}: CartDrawerProps) {
  const [customerEmail, setCustomerEmail] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [orderSubmitted, setOrderSubmitted] = useState(false)

  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0)

  const handleCheckout = async (event: FormEvent) => {
    event.preventDefault()
    if (!customerEmail.trim() || items.length === 0 || isSubmitting) return

    setIsSubmitting(true)
    setSubmitError(null)

    const itemsSummary = items
      .map((item) => `${item.name} (${item.format}) x${item.quantity}`)
      .join(', ')

    const result = await submitToWeb3Forms(
      `New Zustlife Quick Order Enquiry from ${customerEmail.trim()}`,
      {
        email: customerEmail.trim(),
        total_items: totalCount,
        items: itemsSummary,
        form: 'Cart Quick Order Enquiry',
      },
    )

    setIsSubmitting(false)

    if (!result.ok) {
      setSubmitError(result.error ?? 'Unable to send right now.')
      return
    }

    setOrderSubmitted(true)
    onClearCart()
    setCustomerEmail('')
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-heading"
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-[#F7F3E9] text-[#3E6F3A] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#3E6F3A]/12 px-6 py-4">
          <div>
            <h2
              id="cart-drawer-heading"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              className="text-xl font-bold text-[#3E6F3A]"
            >
              Your ZUST Bag
            </h2>
            <p className="text-xs text-[#5B6B73]">
              {totalCount === 0
                ? 'No items selected yet'
                : `${totalCount} ${totalCount === 1 ? 'pack' : 'packs'} selected`}
            </p>
          </div>
          <button
            type="button"
            aria-label="Close bag"
            onClick={onClose}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#3E6F3A]/15 text-base font-bold text-[#3E6F3A] transition-colors hover:bg-[#3E6F3A] hover:text-white"
          >
            &times;
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {orderSubmitted ? (
            <div className="rounded-2xl border border-[#3E6F3A]/12 bg-white p-6 text-center shadow-2xs">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#3E6F3A] text-lg font-bold text-[#E66C00]">
                &#10003;
              </span>
              <h3
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                className="mt-3 text-lg font-bold text-[#3E6F3A]"
              >
                Order Request Received
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#4A5249]">
                Thank you for choosing ZUSTLife. Our team will reach out shortly with order
                confirmation and dispatch details.
              </p>
              <button
                type="button"
                onClick={() => {
                  setOrderSubmitted(false)
                  onClose()
                }}
                className="mt-4 inline-flex cursor-pointer items-center justify-center rounded-full border border-[#E66C00]/35 bg-[#FFF2E2] px-5 py-2 text-xs font-semibold text-[#3E6F3A] hover:bg-[#FFE4C4]"
              >
                Continue Exploring
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <p className="text-sm font-semibold text-[#3E6F3A]">Your ZUST bag is empty.</p>
              <p className="mt-1 max-w-xs text-xs text-[#5B6B73]">
                Explore our five science-led formulations tailored for gut, oral, sleep, and eye
                health.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose()
                  onBrowseProducts()
                }}
                className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E66C00]/35 bg-[#FFF2E2] px-5 py-2.5 text-xs font-semibold text-[#3E6F3A] hover:bg-[#FFE4C4]"
              >
                <span>Browse Products</span>
                <span aria-hidden="true">&rarr;</span>
              </button>
            </div>
          ) : (
            <ul className="space-y-3.5">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center gap-3.5 rounded-2xl border border-[#3E6F3A]/10 bg-white p-3.5 shadow-2xs"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-16 w-16 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#E66C00]">
                      {item.format}
                    </span>
                    <h3 className="truncate text-sm font-bold text-[#3E6F3A]">{item.name}</h3>
                    <div className="mt-2 flex items-center gap-2">
                      <button
                        type="button"
                        aria-label={`Decrease ${item.name} quantity`}
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-[#3E6F3A]/20 text-xs font-bold text-[#3E6F3A] hover:bg-[#3E6F3A] hover:text-white"
                      >
                        -
                      </button>
                      <span className="min-w-[1.25rem] text-center text-xs font-bold text-[#3E6F3A]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        aria-label={`Increase ${item.name} quantity`}
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-[#3E6F3A]/20 text-xs font-bold text-[#3E6F3A] hover:bg-[#3E6F3A] hover:text-white"
                      >
                        +
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        className="ml-auto cursor-pointer text-[11px] font-medium text-[#5B6B73] underline-offset-2 hover:text-[#3E6F3A] hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Checkout Actions */}
        {items.length > 0 && !orderSubmitted && (
          <div className="border-t border-[#3E6F3A]/12 bg-white px-6 py-4">
            {onProceedToCheckout && (
              <button
                type="button"
                onClick={() => {
                  onClose()
                  onProceedToCheckout()
                }}
                className="mb-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#E66C00]/35 bg-[#FFF2E2] px-5 py-2.5 text-xs font-bold text-[#3E6F3A] shadow-xs transition-colors hover:bg-[#FFE4C4]"
              >
                <span>Proceed to Full Checkout</span>
                <span aria-hidden="true">&rarr;</span>
              </button>
            )}
            <form onSubmit={handleCheckout}>
              <label htmlFor="cart-checkout-email" className="block text-[11px] font-bold uppercase tracking-wider text-[#E66C00]">
                Quick Order Enquiry
              </label>
              <div className="mt-2 flex gap-2">
                <input
                  id="cart-checkout-email"
                  type="email"
                  required
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="Enter your email for checkout"
                  className="min-w-0 flex-1 rounded-full border border-[#3E6F3A]/20 bg-[#F7F3E9] px-4 py-2 text-xs text-[#3E6F3A] placeholder:text-[#5B6B73] focus:border-[#3E6F3A] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="shrink-0 cursor-pointer rounded-full border border-[#E66C00]/35 bg-[#FFF2E2] px-5 py-2 text-xs font-bold text-[#3E6F3A] shadow-xs transition-colors hover:bg-[#FFE4C4] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? 'Sending...' : 'Checkout'}
                </button>
              </div>
              {submitError && (
                <p className="mt-1.5 text-[11px] font-medium text-[#B42318]">{submitError}</p>
              )}
            </form>
          </div>
        )}
      </div>
    </div>
  )
}