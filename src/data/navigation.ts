export interface NavLink {
  href: string;
  label: string;
}

export const NAV_LINKS: NavLink[] = [
  { href: '/services', label: 'Services' },
  { href: '/case-studies', label: 'Case Studies' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export const SERVICE_LINKS: NavLink[] = [
  { href: '/services#messaging', label: 'Enterprise Messaging' },
  { href: '/services#api-gateways', label: 'API Gateways' },
  { href: '/services#llm-systems', label: 'Private LLM & AI' },
  { href: '/services#managed-it', label: 'Managed IT & Cloud' },
];
