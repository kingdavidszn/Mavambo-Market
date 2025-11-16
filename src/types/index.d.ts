/**
 * File: index.d.ts
 * Description: TypeScript type definitions for the Mavambo Market application
 * 🔹 Notes: These types will be extended as backend integration proceeds
 */

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  vendorName: string;
  image: string;
  description?: string;
  location?: string;
}

export interface Vendor {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  businessName: string;
  businessType: string;
  description?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar?: string;
  rating?: number;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface ContactForm {
  name: string;
  email: string;
  message: string;
}

export interface DashboardStats {
  totalVendors: number;
  totalProducts: number;
  totalOrders: number;
  revenue: number;
}
