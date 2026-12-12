export type PropertyStatus = 'available' | 'sold' | 'rented';
export type PricePeriod = 'sale' | 'month' | 'year';
export type InquiryStatus = 'new' | 'contacted' | 'follow_up' | 'closed';

export interface PropertyImage {
  id: string;
  property_id: string;
  image_url: string;
  alt_text: string | null;
  display_order: number;
}

export interface Property {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  property_type: string;
  price: number;
  price_period: PricePeriod;
  location: string;
  address: string | null;
  land_area: number | null;
  building_area: number | null;
  bedrooms: number | null;
  bathrooms: number | null;
  floors: number | null;
  facilities: string[];
  status: PropertyStatus;
  featured: boolean;
  is_published: boolean;
  is_demo: boolean;
  rating: number | null;
  created_at: string;
  updated_at: string;
  property_images?: PropertyImage[];
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  display_order: number;
}

export interface CategoryWithCount extends Category {
  count: number | null;
}

export interface InquiryInput {
  full_name: string;
  email: string;
  phone: string;
  property_id: string | null;
  message: string;
}

export type PropertySort = 'newest' | 'price_asc' | 'price_desc';

export interface PropertyFilters {
  q?: string;
  type?: string;
  status?: PropertyStatus | '';
  min?: number;
  max?: number;
  sort?: PropertySort;
  featured?: boolean;
  excludeId?: string;
}

export interface Paged<T> {
  items: T[];
  total: number;
}

export interface SocialLinks {
  instagram?: string;
  facebook?: string;
  twitter?: string;
  youtube?: string;
  tiktok?: string;
  linkedin?: string;
}

export interface SiteSettings {
  brand_name: string;
  logo_url: string | null;
  hero_headline: string;
  hero_subheadline: string;
  brand_description: string;
  whatsapp_number: string;
  contact_email: string;
  contact_phone: string;
  office_address: string;
  social_links: SocialLinks;
  footer_note: string;
}

export interface Inquiry {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  property_id: string | null;
  message: string;
  status: InquiryStatus;
  admin_notes: string | null;
  created_at: string;
  properties?: { title: string; slug: string } | null;
}

export interface AdminStats {
  totalProperties: number;
  activeListings: number;
  sold: number;
  rented: number;
  totalInquiries: number;
  newInquiries: number;
}

/** Data form properti di dashboard admin (tanpa kolom otomatis). */
export type PropertyInput = Omit<Property, 'id' | 'created_at' | 'updated_at' | 'property_images'>;
