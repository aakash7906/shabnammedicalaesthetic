export type ServiceCategory =
  | 'Injectables'
  | 'Skin Rejuvenation'
  | 'Laser & Hair'
  | 'Diagnostics'

export interface TreatmentOption {
  id: string
  label: string
  duration: string
  description: string
}

export interface TreatmentFAQ {
  question: string
  answer: string
}

export interface Service {
  id: string
  slug: string
  name: string
  shortName: string
  category: ServiceCategory
  tagline: string
  description: string
  overview: string
  image: string
  duration: string
  downtime: string
  recommendedSessions: string
  resultsDuration: string
  featured: boolean
  benefits: string[]
  idealFor: string[]
  options: TreatmentOption[]
  preCare: string[]
  postCare: string[]
  faqs: TreatmentFAQ[]
}

export interface SkincareBrand {
  id: string
  name: string
  specialty: string
  description: string
  keyProducts: string[]
}

export interface Testimonial {
  id: string
  author: string
  treatment: string
  quote: string
  rating: number
}

export interface GalleryItem {
  id: string
  title: string
  category: ServiceCategory
  serviceSlug: string
  image: string
  summary: string
  sessions: string
  area: string
}

export interface BookingState {
  serviceSlug: string
  optionId: string
  consultationType: 'consultation' | 'direct'
  date: string
  timeSlot: string
  practitioner: string
  fullName: string
  phone: string
  email: string
  preferredLanguage: 'English' | 'Français'
  isNewClient: boolean
  notes: string
}
