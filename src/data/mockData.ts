/**
 * File: mockData.ts
 * Description: Mock data for marketplace preview and UI components
 * 🔹 ID: MOCK_DATA_REPLACE - Replace all mock data with real API calls
 */

import { Product, Testimonial, TeamMember, DashboardStats } from "@/types";

// 🔹 ID: PRODUCTS_MOCK_DATA - Replace with GET /api/products
export const mockProducts: Product[] = [
  {
    id: "1",
    name: "Fresh Tomatoes",
    category: "Vegetables",
    price: 2.5,
    vendorName: "Grace Moyo",
    image: "/placeholder.svg",
    description: "Locally grown organic tomatoes",
    location: "Harare"
  },
  {
    id: "2",
    name: "Handwoven Basket",
    category: "Crafts",
    price: 15.0,
    vendorName: "Tendai Ndlovu",
    image: "/placeholder.svg",
    description: "Traditional woven basket",
    location: "Bulawayo"
  },
  {
    id: "3",
    name: "Fresh Maize",
    category: "Grains",
    price: 3.0,
    vendorName: "John Chikwanha",
    image: "/placeholder.svg",
    description: "Freshly harvested maize",
    location: "Mutare"
  },
  {
    id: "4",
    name: "Pottery Set",
    category: "Crafts",
    price: 25.0,
    vendorName: "Maria Sibanda",
    image: "/placeholder.svg",
    description: "Handcrafted clay pottery",
    location: "Gweru"
  },
  {
    id: "5",
    name: "Organic Spinach",
    category: "Vegetables",
    price: 1.5,
    vendorName: "Peter Mutasa",
    image: "/placeholder.svg",
    description: "Fresh organic spinach",
    location: "Harare"
  },
  {
    id: "6",
    name: "Wooden Sculpture",
    category: "Crafts",
    price: 45.0,
    vendorName: "Sarah Nyathi",
    image: "/placeholder.svg",
    description: "Traditional wood carving",
    location: "Masvingo"
  }
];

// 🔹 ID: TESTIMONIALS_MOCK_DATA - Replace with GET /api/testimonials
export const mockTestimonials: Testimonial[] = [
  {
    id: "1",
    name: "Chipo Mangwende",
    role: "Urban Buyer",
    content: "Mavambo Market has transformed how I shop for fresh produce. Supporting local farmers while getting quality products delivered to my door!",
    rating: 5
  },
  {
    id: "2",
    name: "Tafadzwa Moyo",
    role: "Rural Vendor",
    content: "As a small-scale farmer, this platform has opened up new markets for my vegetables. I can now reach customers across the city.",
    rating: 5
  },
  {
    id: "3",
    name: "Rudo Ncube",
    role: "Artisan",
    content: "Finally, a platform that values our traditional crafts. My basket-weaving business has grown tremendously!",
    rating: 5
  }
];

// 🔹 ID: TEAM_MOCK_DATA - Replace with GET /api/team
export const mockTeam: TeamMember[] = [
  {
    id: "1",
    name: "Tanaka Mudzingwa",
    role: "Founder & CEO",
    bio: "Passionate about connecting rural communities with urban markets",
    image: "/placeholder.svg"
  },
  {
    id: "2",
    name: "Kudzai Chinamasa",
    role: "Head of Operations",
    bio: "Ensuring smooth logistics and vendor support",
    image: "/placeholder.svg"
  },
  {
    id: "3",
    name: "Nyasha Dube",
    role: "Community Manager",
    bio: "Building relationships with farmers and artisans",
    image: "/placeholder.svg"
  }
];

// 🔹 ID: DASHBOARD_STATS_MOCK - Replace with GET /api/admin/stats
export const mockDashboardStats: DashboardStats = {
  totalVendors: 247,
  totalProducts: 1834,
  totalOrders: 5621,
  revenue: 45230
};

// 🔹 ID: CATEGORIES_MOCK - Replace with GET /api/categories
export const mockCategories = [
  "All",
  "Vegetables",
  "Fruits",
  "Grains",
  "Crafts",
  "Dairy",
  "Poultry"
];
