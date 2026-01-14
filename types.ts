export enum Category {
  EMPLOYMENT = 'Employment',
  HEALTH = 'Health & Wellness',
  EDUCATION = 'Education',
  BENEFITS = 'Benefits',
  SPOUSE_SUPPORT = 'Spouse Support',
  FINANCIAL = 'Financial',
  TRANSITION = 'Transition',
  ENTREPRENEURSHIP = 'Entrepreneurship',
  DEALS = 'Deals & Discounts',
  MILITARY_KIDS = 'Military Kids'
}

export enum Audience {
  VETERAN = 'Veteran / Service Member',
  SPOUSE = 'Military Spouse',
  BOTH = 'Veterans & Spouses',
  ALL_FAMILY = 'Veterans, Spouses & Kids'
}

export interface Resource {
  id: string;
  name: string;
  description: string;
  url: string;
  category: Category;
  audience: Audience;
  featured?: boolean;
  tags: string[];
}

export interface Message {
  role: 'user' | 'model';
  text: string;
  sources?: { title: string; uri: string }[];
}