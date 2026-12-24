import { useEffect, useState, type FormEvent } from 'react'
import { submitToWeb3Forms } from '../utils/web3forms'

export interface EnquiryModalProps {
  isOpen: boolean
  eyebrow: string
  title: string
  description: string
  organizationLabel: string
  organizationPlaceholder: string
  optionLabel: string
  options: readonly string[]
  submitLabel: string
  onClose: () => void
}

export function EnquiryModal({
  isOpen,
  eyebrow,
  title,
  description,
  organizationLabel,
  organizationPlaceholder,
  optionLabel,
  options,
  submitLabel,
  onClose,
}: EnquiryModalProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [organization, setOrganization] = useState('')
  const [selectedOption, setSelectedOption] = useState(options[0] ?? '')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (!name.trim() || !email.trim() || isSubmitting) return

    setIsSubmitting(true)
    setSubmitError(null)

    const result = await submitToWeb3Forms(`New Zustlife ${eyebrow} Enquiry from ${name.trim()}`, {
      enquiry_type: eyebrow,
      name: name.trim(),
      email: email.trim(),
      [organizationLabel.replace(/\s+/g, '_').toLowerCase()]: organization.trim() || 'Not provided',
      [optionLabel.replace(/\s+/g, '_').toLowerCase()]: selectedOption,
    })

    setIsSubmitting(false)

    if (!result.ok) {
      setSubmitError(result.error ?? 'Unable to send right now.')
      return
    }

    setSubmitted(true)
  }

  const handleResetAndClose = () => {
    setSubmitted(false)
    setSubmitError(null)
    setName('')
    setEmail('')
    setOrganization('')
    setSelectedOption(options[0] ?? '')
    onClose()
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-heading"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
      onClick={handleResetAndClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-[#3E6F3A]/15 bg-[#F7F3E9] p-6 text-[#3E6F3A] shadow-2xl sm:p-7"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="text-[10.5px] font-bold uppercase tracking-[0.22em] text-[#E66C00]">
              {eyebrow}
            </span>
            <h2
              id="enquiry-modal-heading"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              className="mt-1 text-2xl font-bold text-[#3E6F3A]"
            >
              {title}
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close modal"
            onClick={handleResetAndClose}
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#3E6F3A]/15 text-base font-bold text-[#3E6F3A] hover:bg-[#3E6F3A] hover:text-white"
          >
            &times;
          </button>
        </div>

        {submitted ? (
          <div className="mt-5 rounded-xl border border-[#3E6F3A]/12 bg-white p-6 text-center">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#3E6F3A] text-lg font-bold text-[#E66C00]">
              &#10003;
            </span>
            <h3
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              className="mt-3 text-lg font-bold text-[#3E6F3A]"
            >
              Enquiry Submitted
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#4A5249] sm:text-sm">
              Thank you, {name}. Our team will follow up at <strong className="text-[#3E6F3A]">{email}</strong> within 1 business day.
            </p>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="mt-4 inline-flex cursor-pointer items-center justify-center rounded-full border border-[#E66C00]/35 bg-[#FFF2E2] px-5 py-2 text-xs font-semibold text-[#3E6F3A] hover:bg-[#FFE4C4]"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
            <p className="text-xs leading-relaxed text-[#4A5249]">{description}</p>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="enquiry-name" className="block text-[11px] font-bold text-[#3E6F3A]">
                  Full Name *
                </label>
                <input
                  id="enquiry-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Dr. / Name"
                  className="mt-1 w-full rounded-lg border border-[#3E6F3A]/20 bg-white px-3.5 py-2 text-xs text-[#3E6F3A] focus:border-[#3E6F3A] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="enquiry-email" className="block text-[11px] font-bold text-[#3E6F3A]">
                  Work Email *
                </label>
                <input
                  id="enquiry-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="mt-1 w-full rounded-lg border border-[#3E6F3A]/20 bg-white px-3.5 py-2 text-xs text-[#3E6F3A] focus:border-[#3E6F3A] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="enquiry-org" className="block text-[11px] font-bold text-[#3E6F3A]">
                  {organizationLabel}
                </label>
                <input
                  id="enquiry-org"
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder={organizationPlaceholder}
                  className="mt-1 w-full rounded-lg border border-[#3E6F3A]/20 bg-white px-3.5 py-2 text-xs text-[#3E6F3A] focus:border-[#3E6F3A] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="enquiry-option" className="block text-[11px] font-bold text-[#3E6F3A]">
                  {optionLabel}
                </label>
                <select
                  id="enquiry-option"
                  value={selectedOption}
                  onChange={(e) => setSelectedOption(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#3E6F3A]/20 bg-white px-3 py-2 text-xs text-[#3E6F3A] focus:border-[#3E6F3A] focus:outline-none"
                >
                  {options.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={handleResetAndClose}
                className="cursor-pointer rounded-full border border-[#3E6F3A]/20 px-4 py-2 text-xs font-semibold text-[#3E6F3A] hover:bg-black/5"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="cursor-pointer rounded-full border border-[#E66C00]/35 bg-[#FFF2E2] px-5 py-2 text-xs font-semibold text-[#3E6F3A] shadow-xs transition-colors hover:bg-[#FFE4C4] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? 'Sending...' : submitLabel}
              </button>
            </div>

            {submitError && (
              <p className="text-xs font-medium text-[#B42318]">{submitError}</p>
            )}
          </form>
        )}
      </div>
    </div>
  )
}