import raw from "./pricing.json";

export interface PatientStory {
  name: string;
  location: string;
  issue: string;
  result: string;
  story: string;
}

export interface CostRow {
  item: string;
  us: string;
  uk: string;
  de: string;
  hk: string;
  cn: string;
}

export interface SpeedRow {
  item: string;
  us: string;
  uk: string;
  de: string;
  hk: string;
  cn: string;
}

export interface Hospital {
  name: string;
  short: string;
  desc: string;
  highlight: string;
}

export interface ServiceItem {
  id: string;
  name: string;
  detail: string;
  price: string;
  usdValue: number;
}

export interface ServiceCategory {
  name: string;
  items: ServiceItem[];
}

export interface ItineraryDay {
  label: string;
  desc: string;
  cost: string;
}

export interface Itinerary {
  title: string;
  subtitle: string;
  days: ItineraryDay[];
  total: string;
  totalNote: string;
  usdTotal: number;
}

export interface FAQ {
  q: string;
  a: string;
}

export const patientStories = raw.patientStories as PatientStory[];
export const costRows = raw.costRows as CostRow[];
export const speedRows = raw.speedRows as SpeedRow[];
export const hospitals = raw.hospitals as Hospital[];
export const serviceCategories = raw.serviceCategories as ServiceCategory[];
export const itineraries = raw.itineraries as Itinerary[];
export const faqs = raw.faqs as FAQ[];
