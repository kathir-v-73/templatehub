export type CateringTemplateId =
  | 'catering-corporate'
  | 'catering-dashboard'
  | 'catering-editorial'
  | 'catering-visual'
  | 'catering-app-style';

export type CateringRole = 'customer' | 'admin' | 'kitchen' | 'service';

export type CateringStatus =
  | 'Enquiry'
  | 'Quoted'
  | 'Confirmed'
  | 'Preparing'
  | 'Delivered'
  | 'Completed'
  | 'Lost/Cancelled';

export type CateringPageId =
  | 'home'
  | 'planner'
  | 'menu'
  | 'quote'
  | 'booking'
  | 'special'
  | 'login'
  | 'customer'
  | 'admin'
  | 'kitchen'
  | 'service'
  | 'not-found';

export interface CateringDish {
  id: string;
  course: 'Welcome Drink' | 'Starters' | 'Mains' | 'Dessert';
  name: string;
  veg: boolean;
  image: string;
}

export interface CateringPackage {
  id: string;
  name: string;
  pricePerGuest: number;
  description: string;
  maxSwaps: number;
  dishIds: string[];
}

export interface CateringQuoteCalc {
  guests: number;
  ratePerGuest: number;
  plateTotal: number;
  counterFee: number;
  staffFee: number;
  grossSubtotal: number;
  discountAmt: number;
  discountedSubtotal: number;
  taxAmt: number;
  transportFee: number;
  grandTotal: number;
  advance30: number;
  balance70: number;
}

export interface CateringEventRecord {
  id: string;
  customerEmail: string;
  customerName: string;
  eventType: string;
  eventDate: string;
  eventTime: string;
  venue: string;
  dietMode: 'Pure Veg' | 'Veg + Non-Veg';
  guests: number;
  packageName: string;
  selectedDishes: string[];
  hasCounter: boolean;
  hasStaff: boolean;
  calc: CateringQuoteCalc;
  validUntil: string;
  receivedAmount: number;
  balanceAmount: number;
  status: CateringStatus;
  kitchenChecklist: { item: string; done: boolean }[];
  assignedServiceStaff: string;
  messages: string[];
  createdAt: string;
}

export interface CateringAccount {
  id: string;
  name: string;
  email: string;
  role: CateringRole;
  salt: string;
  passwordHash: string;
  active: boolean;
}

export interface CateringDatabase {
  packages: CateringPackage[];
  dishes: CateringDish[];
  events: CateringEventRecord[];
  unavailableDates: string[];
  dailyMaxEvents: number;
  tastingRequests: { id: string; customerName: string; date: string; guests: number; notes: string; status: string }[];
  accounts: CateringAccount[];
}

export interface CateringThemeConfig {
  id: CateringTemplateId;
  brandName: string;
  shortName: string;
  tagline: string;
  specialMode: 'royal-multi-day' | 'corporate-recurring' | 'birthday-themes' | 'home-meal-boxes' | 'flagship';
  specialNavLabel: string;
  specialTitle: string;
  theme: {
    bg: string;
    surface: string;
    surfaceAlt: string;
    text: string;
    muted: string;
    primary: string;
    accent: string;
    heroBg: string;
    border: string;
    headingFont: string;
    bodyFont: string;
  };
  images: string[];
}
