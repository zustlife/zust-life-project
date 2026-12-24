import type { ReactNode } from 'react'

interface EyebrowBadgeProps {
  children: ReactNode
  className?: string
  hero?: boolean
}

/**
 * Shared editorial eyebrow pill badge with warm gold gradient fill and deep forest-green text.
 */
export function EyebrowBadge({ children, className = '' }: EyebrowBadgeProps) {
  return (
    <span
      className={`inline-flex w-fit items-center gap-2 rounded-full border border-[#E66C00]/25 bg-[#FFF2E2] px-3.5 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#E66C00] shadow-xs ${className}`.trim()}
    >
      <svg
        className="h-3.5 w-3.5 shrink-0 text-[#3E6F3A]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
      </svg>
      <span>{children}</span>
    </span>
  )
}
