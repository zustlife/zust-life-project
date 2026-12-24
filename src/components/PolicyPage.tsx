import { EyebrowBadge } from './EyebrowBadge'

export type PolicyPageId =
  | 'faqs'
  | 'shipping-policy'
  | 'returns-policy'
  | 'privacy-policy'
  | 'terms-conditions'
  | 'disclaimer'

export interface PolicyPageProps {
  pageId: PolicyPageId
  onContactSupport?: () => void
  onBrowseProducts?: () => void
}

interface PolicyContent {
  eyebrow: string
  title: string
  subtitle: string
  sections: { heading: string; body: string }[]
}

const POLICY_CONTENT: Record<PolicyPageId, PolicyContent> = {
  faqs: {
    eyebrow: 'SUPPORT & FAQS',
    title: 'Frequently Asked Questions',
    subtitle: 'Clear answers about ZUSTLife formulations, daily routines, orders, and quality standards.',
    sections: [
      {
        heading: 'How should I take ZUSTLife daily sachets, lozenges, and oral strips?',
        body: 'Each ZUSTLife formulation is designed around a single daily serving. Take ABSORB® and GUT RELIEF® sachets mixed in water as directed on the pack, allow ORALBIOME® lozenges to dissolve slowly in the mouth, and place SLEEPCALM® or SCREEN EYE® oral strips directly on the tongue without water.',
      },
      {
        heading: 'Are ZUSTLife products FSSAI compliant and batch tested?',
        body: 'Yes. All ZUSTLife formulations are developed in alignment with FSSAI nutritional regulations and manufactured at GMP-certified facilities with batch-level quality, assay, and stability verification.',
      },
      {
        heading: 'Can I take multiple ZUSTLife formulations together?',
        body: 'Our products target distinct everyday needs—gut barrier, digestive comfort, oral microbiome, sleep, and digital eye comfort. If you are pregnant, nursing, or under medical care, please consult your healthcare professional before combining supplements.',
      },
    ],
  },
  'shipping-policy': {
    eyebrow: 'SHIPPING & DELIVERY',
    title: 'Shipping & Delivery Policy',
    subtitle: 'Fast, reliable dispatch across India with temperature-conscious protective packaging.',
    sections: [
      {
        heading: 'Processing & Dispatch',
        body: 'Orders placed before 2:00 PM IST on business days (Monday–Saturday) are typically processed and dispatched within 24–48 hours from our Hyderabad fulfilment hub.',
      },
      {
        heading: 'Delivery Timelines & Charges',
        body: 'Standard Delivery (3–5 business days) is complimentary on all orders across India. Express Priority Delivery (1–2 business days in metro cities) is available for ₹99 at checkout.',
      },
      {
        heading: 'Tracking Your Shipment',
        body: 'Once your order ships, you receive a tracking link via email/SMS, or you can check status anytime on our Track Order page.',
      },
    ],
  },
  'returns-policy': {
    eyebrow: 'RETURNS & REFUNDS',
    title: 'Returns, Refunds & Cancellation Policy',
    subtitle: 'Simple, transparent support if an item arrives damaged, incorrect, or unsealed.',
    sections: [
      {
        heading: 'Eligible Returns',
        body: 'For safety and hygiene reasons, unopened and sealed ZUSTLife packs may be returned within 7 days of delivery. If you receive a damaged, defective, or incorrect product, we will replace it or issue a full refund at no extra cost.',
      },
      {
        heading: 'Refund Processing',
        body: 'Approved refunds are credited back to your original payment method (UPI, card, or bank account) within 5–7 business days after inspection.',
      },
      {
        heading: 'Order Cancellations',
        body: 'Orders can be cancelled before dispatch by emailing info@zust-life.com with your Order ID.',
      },
    ],
  },
  'privacy-policy': {
    eyebrow: 'LEGAL & PRIVACY',
    title: 'Privacy Policy',
    subtitle: 'How ZUSTLife Wellness Pvt. Ltd. collects, uses, and protects your personal information.',
    sections: [
      {
        heading: 'Information We Collect',
        body: 'We collect only the contact, shipping, and order details necessary to fulfil your purchases, respond to inquiries, and provide requested clinical or corporate wellness documentation.',
      },
      {
        heading: 'How We Use & Protect Data',
        body: 'Your personal information is never sold or rented to third parties. Payment transactions are processed through encrypted, PCI-compliant payment partners.',
      },
      {
        heading: 'Your Rights',
        body: 'You may request access, correction, or deletion of your personal data at any time by writing to info@zust-life.com.',
      },
    ],
  },
  'terms-conditions': {
    eyebrow: 'TERMS OF SERVICE',
    title: 'Terms & Conditions',
    subtitle: 'Guidelines governing your use of the ZUSTLife website and product purchases.',
    sections: [
      {
        heading: 'Product Use & Regulatory Notice',
        body: 'All ZUSTLife products are FSSAI-compliant nutraceuticals intended for adult nutritional support within normal physiological function, unless otherwise advised by a qualified healthcare professional.',
      },
      {
        heading: 'Pricing & Orders',
        body: 'All prices listed are in Indian Rupees (INR) inclusive of applicable taxes. ZUSTLife reserves the right to verify order details prior to dispatch.',
      },
      {
        heading: 'Intellectual Property',
        body: 'All trademarks, formulations, brand assets, and clinical summaries displayed on this site belong to ZUSTLife Wellness Pvt. Ltd.',
      },
    ],
  },
  disclaimer: {
    eyebrow: 'MEDICAL DISCLAIMER',
    title: 'Health & Nutritional Disclaimer',
    subtitle: 'Important information regarding nutritional supplements and clinical evidence.',
    sections: [
      {
        heading: 'Not Intended to Diagnose or Treat Disease',
        body: 'ZUSTLife products are nutritional supplements and are not intended to diagnose, treat, cure, or prevent any disease. Statements refer to nutritional support within normal physiological function.',
      },
      {
        heading: 'Consult a Healthcare Professional',
        body: 'Always consult a qualified physician or registered dietitian before starting any new supplement, especially if you have a medical condition or take prescription medication.',
      },
    ],
  },
}

export function PolicyPage({ pageId, onContactSupport, onBrowseProducts }: PolicyPageProps) {
  const content = POLICY_CONTENT[pageId]

  return (
    <section className="w-full bg-[#F7F3E9] py-12 text-[#3E6F3A] sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <EyebrowBadge>{content.eyebrow}</EyebrowBadge>
          <h1
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            className="mt-3 text-3xl font-semibold tracking-tight text-[#3E6F3A] sm:text-4xl"
          >
            {content.title}
          </h1>
          <p className="mt-2 text-xs leading-relaxed text-[#5B6B73] sm:text-sm">
            {content.subtitle}
          </p>
        </div>

        <div className="mt-8 space-y-4">
          {content.sections.map((section) => (
            <article
              key={section.heading}
              className="rounded-2xl border border-[#3E6F3A]/10 bg-white p-6 shadow-2xs sm:p-7"
            >
              <h2 className="text-base font-bold text-[#3E6F3A]">{section.heading}</h2>
              <p className="mt-2 text-xs leading-relaxed text-[#4A5249] sm:text-sm">
                {section.body}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onContactSupport}
            className="cursor-pointer rounded-full border border-[#E66C00]/35 bg-[#FFF2E2] px-6 py-2.5 text-xs font-semibold text-[#3E6F3A] transition-colors hover:bg-[#FFE4C4]"
          >
            Contact Support
          </button>
          <button
            type="button"
            onClick={onBrowseProducts}
            className="cursor-pointer rounded-full border border-[#3E6F3A]/20 bg-white px-6 py-2.5 text-xs font-semibold text-[#3E6F3A] transition-colors hover:bg-[#EFEAE0]"
          >
            Browse Products
          </button>
        </div>
      </div>
    </section>
  )
}