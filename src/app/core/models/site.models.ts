export interface NavDropdownItem {
  label: string;
  route: string;
  description?: string;
  icon?: string;
}

export interface NavItem {
  label: string;
  route?: string;
  children?: NavDropdownItem[];
}

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  shortDesc: string;
  icon: string;
  category: string;
  tagline: string;
  heroImage: string;
  overview: string;
  highlights: string[];
  features: { title: string; description: string; icon: string }[];
  benefits: string[];
  deliverables: string[];
  faqs: { question: string; answer: string }[];
  relatedSlugs: string[];
  seoTitle: string;
  seoDescription: string;
}

export interface ProductItem {
  slug: string;
  title: string;
  shortDesc: string;
  icon: string;
  image: string;
  categoryLabel: string;
  tagline: string;
  overview: string;
  capabilities: { title: string; description: string; icon: string }[];
  benefits: string[];
  deploymentOptions: string[];
  relatedSlugs: string[];
  seoTitle: string;
  seoDescription: string;
}

export interface IndustryItem {
  slug: string;
  name: string;
  icon: string;
  image: string;
  shortDesc: string;
  overview: string;
  challenges: string[];
  solutions: string[];
  recommendedServices: string[];
  seoTitle: string;
  seoDescription: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  image: string;
  heroImage?: string;
  excerpt: string;
  content: string[];
  tags: string[];
}

export interface PartnerItem {
  slug: string;
  name: string;
  tier: string;
  category: string;
  tagline: string;
  shortDesc: string;
  overview: string;
  image: string;
  website?: string;
  highlights: string[];
  accent?: string;
}

export interface HeroSlideItem {
  id: string;
  eyebrow: string;
  title: string;
  titleHighlight: string;
  description: string;
  primaryCtaText: string;
  primaryCtaHref: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
  image: string;
  mobileImage?: string;
  enabled: boolean;
  order: number;
}

export interface HeroSliderConfig {
  autoplayEnabled: boolean;
  autoplayDurationSec: number;
  slides: HeroSlideItem[];
}

export interface ContactInfo {
  companyName: string;
  tagline: string;
  foundedYear: number;
  phone: string;
  phoneHref: string;
  whatsappNumber: string;
  whatsappHref: string;
  salesEmail: string;
  infoEmail: string;
  address: string;
  workingHours: string;
  crmUrl?: string;
  supportUrl?: string;
  socials: { name: string; url: string; icon: string }[];
}

export interface BranchLocation {
  id: string;
  name: string;
  isHeadquarters?: boolean;
  address: string;
  city: string;
  state: string;
  country: string;
  phone: string;
  email: string;
  workingHours: string;
  mapEmbedUrl: string;
  lat?: number;
  lng?: number;
  order: number;
  enabled: boolean;
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  designation: string;
  company: string;
  rating: number;
  quote: string;
  avatar?: string;
  industry?: string;
  order: number;
  enabled: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  designation: string;
  bio: string;
  photo: string;
  linkedin?: string;
  facebook?: string;
  youtube?: string;
  instagram?: string;
  email?: string;
  order: number;
  enabled: boolean;
}

export interface JobPosting {
  id: string;
  title: string;
  department: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Contract';
  experience: string;
  overview: string;
  requirements: string[];
  responsibilities: string[];
  status: 'open' | 'closed';
  order: number;
  created_at?: string;
}


