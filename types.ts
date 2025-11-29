
export interface PricingPlan {
  title: string;
  price: string;
  credits: number;
  minutes: number;
  features: string[];
  isPopular?: boolean;
  buttonVariant: 'primary' | 'outline';
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  image: string;
  quote: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface Stat {
  value: string;
  label: string;
}

// Ensure this matches usage in App.tsx
export type ViewState = 'LANDING' | 'LOGIN' | 'DASHBOARD' | 'BLOG' | 'ABOUT';
