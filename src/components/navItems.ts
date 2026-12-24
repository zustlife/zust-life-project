export interface NavItem {
  id: string
  label: string
  href: string
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '/' },
  { id: 'products', label: 'Products', href: '/products' },
  { id: 'our-science', label: 'Our Science', href: '/our-science' },
  { id: 'corporate-wellness', label: 'Corporate Wellness', href: '/corporate-wellness' },
  {
    id: 'healthcare-professionals',
    label: 'For Healthcare Professionals',
    href: '/healthcare-professionals',
  },
  { id: 'about-us', label: 'About Us', href: '/about-us' },
  { id: 'contact-us', label: 'Contact Us', href: '/contact-us' },
]
