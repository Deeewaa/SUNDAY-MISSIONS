export type GivingFrequency = 'once' | 'monthly';

export interface DonationFormData {
  amount: number;
  customAmount: string;
  frequency: GivingFrequency;
  designation: string;
  donorName: string;
  donorEmail: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  isAnonymous: boolean;
  coverFees: boolean;
  paymentMethod: 'card' | 'apple-pay' | 'ach';
  cardNumber?: string;
  cardExp?: string;
  cardCvc?: string;
  notes?: string;
}

export interface ImpactMetric {
  id: string;
  label: string;
  value: string;
  unit?: string;
  sublabel: string;
  narrative: string;
}

export interface Ministry {
  id: string;
  slug: string;
  title: string;
  category: 'Church Planting' | 'Youth Discipleship' | 'Clean Water' | 'Healthcare' | 'Disaster Relief' | 'Worship & Arts';
  location: string;
  country: string;
  region: string;
  budgetGoal: number;
  budgetRaised: number;
  communitiesReached: number;
  heroImage: string;
  summary: string;
  objective: string;
  fullDescription: string[];
  impactPoints: string[];
  fieldContact: string;
}

export interface Story {
  id: string;
  slug: string;
  title: string;
  eyebrow: string;
  author: string;
  role: string;
  location: string;
  date: string;
  readTime: string;
  heroImage: string;
  secondaryImage?: string;
  leadQuote: string;
  scriptureRef: string;
  body: string[];
  transformationSummary: {
    before: string;
    after: string;
    metric: string;
  };
  audioDispatchUrl?: string;
}

export interface EventItem {
  id: string;
  title: string;
  month: string;
  day: string;
  year: string;
  time: string;
  timezone: string;
  location: string;
  venue: string;
  type: 'Frontline Vision Night' | 'Church Commissioning' | 'DTS Graduation' | 'Prayer Summit' | 'Global Missions Webinar';
  description: string;
  speakers: string[];
  capacity: number;
  rsvpCount: number;
  image: string;
}

export interface Dispatch {
  id: string;
  issueNumber: string;
  title: string;
  date: string;
  location: string;
  author: string;
  excerpt: string;
  fullBody: string[];
  prayerRequests: string[];
  urgentNeed?: string;
  tags: string[];
}

export interface LeadershipMember {
  id: string;
  name: string;
  title: string;
  focus: string;
  tenure: string;
  image: string;
  bio: string;
  scripture: string;
}

