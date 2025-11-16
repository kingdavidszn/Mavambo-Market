# Mavambo Market - Multi-Page Marketplace Website

## 📖 Project Overview

**Mavambo Market** is a hyperlocal marketplace platform connecting rural farmers and artisans in Zimbabwe with urban buyers. The platform aims to bridge economic gaps, empower communities, and provide access to fresh local produce and authentic handcrafted goods.

### Purpose
- Enable rural vendors to reach urban markets without middlemen
- Provide urban consumers with access to quality local products
- Create sustainable economic opportunities for rural communities
- Preserve traditional craftsmanship while embracing digital commerce

---

## 🛠️ Technology Stack

### Frontend
- **React 18** - Modern UI library
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations
- **React Router v6** - Client-side routing
- **React Hook Form + Zod** - Form validation
- **Shadcn/ui** - Beautiful component library
- **Lucide React** - Icon system

### Development Tools
- **ESLint** - Code linting
- **TypeScript** - Static type checking
- **Prettier** (recommended) - Code formatting

---

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm installed
- Git (for version control)

### Installation

```bash
# Clone the repository
git clone <YOUR_GIT_URL>
cd mavambo-market

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:8080`

### Build for Production

```bash
npm run build
npm run preview
```

---

## 📁 Project Structure

```
mavambo-market/
├── src/
│   ├── assets/              # Static assets (images, etc.)
│   ├── components/          # Reusable UI components
│   │   ├── ui/             # Shadcn UI components
│   │   ├── Navbar.tsx      # Main navigation
│   │   ├── Footer.tsx      # Site footer
│   │   └── ProductCard.tsx # Product display card
│   ├── pages/              # Route pages
│   │   ├── Home.tsx        # Landing page
│   │   ├── About.tsx       # About page
│   │   ├── Marketplace.tsx # Product marketplace
│   │   ├── VendorSignup.tsx # Vendor registration
│   │   ├── Contact.tsx     # Contact form
│   │   └── Dashboard.tsx   # Admin dashboard
│   ├── data/               # Mock data
│   │   └── mockData.ts     # Product/vendor/testimonial data
│   ├── types/              # TypeScript definitions
│   │   └── index.d.ts      # Type interfaces
│   ├── hooks/              # Custom React hooks
│   ├── lib/                # Utility functions
│   ├── App.tsx             # Main app component with routing
│   ├── main.tsx            # Entry point
│   └── index.css           # Global styles + design tokens
├── public/                  # Public static files
├── index.html              # HTML entry point
├── tailwind.config.ts      # Tailwind configuration
├── vite.config.ts          # Vite configuration
└── README.md               # This file
```

---

## 🔗 Backend Integration Points

This frontend is designed for easy backend integration. All areas requiring backend connections are marked with `// 🔹 ID:` comments.

### Integration Reference Table

| ID | File | Description | Expected Backend Endpoint | Method |
|----|------|-------------|--------------------------|---------|
| **MOCK_DATA_REPLACE** | `data/mockData.ts` | Replace all mock data sources | Various | GET |
| **PRODUCTS_MOCK_DATA** | `data/mockData.ts` | Product listings | `/api/products` | GET |
| **TESTIMONIALS_MOCK_DATA** | `data/mockData.ts` | Customer testimonials | `/api/testimonials` | GET |
| **TEAM_MOCK_DATA** | `data/mockData.ts` | Team member profiles | `/api/team` | GET |
| **DASHBOARD_STATS_MOCK** | `data/mockData.ts` | Dashboard statistics | `/api/admin/stats` | GET |
| **CATEGORIES_MOCK** | `data/mockData.ts` | Product categories | `/api/categories` | GET |
| **CART_BUTTON** | `components/Navbar.tsx` | Shopping cart state | `/api/cart` | GET |
| **SOCIAL_LINKS** | `components/Footer.tsx` | Update social media URLs | N/A | - |
| **ADD_TO_CART_HANDLER** | `components/ProductCard.tsx` | Add product to cart | `/api/cart/add` | POST |
| **TESTIMONIALS_FETCH** | `pages/Home.tsx` | Load testimonials | `/api/testimonials` | GET |
| **STATS_FETCH** | `pages/About.tsx` | Load impact statistics | `/api/stats` | GET |
| **TEAM_FETCH** | `pages/About.tsx` | Load team members | `/api/team` | GET |
| **PRODUCT_FETCH_HOOK** | `pages/Marketplace.tsx` | Load products | `/api/products` | GET |
| **CATEGORY_FILTER** | `pages/Marketplace.tsx` | Dynamic category list | `/api/categories` | GET |
| **PAGINATION_HANDLER** | `pages/Marketplace.tsx` | Paginated product loading | `/api/products?page=X&limit=Y` | GET |
| **VALIDATION_SCHEMA** | `pages/VendorSignup.tsx` | Ensure matching validation | N/A | - |
| **FORM_SUBMIT_ENDPOINT** | `pages/VendorSignup.tsx` | Register new vendor | `/api/vendors/register` | POST |
| **CONTACT_VALIDATION_SCHEMA** | `pages/Contact.tsx` | Contact form validation | N/A | - |
| **CONTACT_FORM_POST** | `pages/Contact.tsx` | Submit contact message | `/api/contact` | POST |
| **MAP_INTEGRATION** | `pages/Contact.tsx` | Add interactive map | N/A | - |
| **DASHBOARD_STATS_FETCH** | `pages/Dashboard.tsx` | Admin dashboard stats | `/api/admin/stats` | GET |
| **RECENT_ACTIVITY_FETCH** | `pages/Dashboard.tsx` | Recent platform activity | `/api/admin/activity` | GET |
| **TOP_VENDORS_FETCH** | `pages/Dashboard.tsx` | Top performing vendors | `/api/admin/top-vendors` | GET |

### How to Integrate

1. **Locate the ID**: Search for `// 🔹 ID: ENDPOINT_NAME` in the codebase
2. **Review the context**: Read the surrounding code and comments
3. **Replace mock logic**: Substitute placeholder data with actual API calls
4. **Update types**: Ensure TypeScript interfaces match backend response schemas
5. **Test**: Verify data flows correctly from backend to UI

### Example Integration

**Before (Mock Data):**
```typescript
// 🔹 ID: PRODUCT_FETCH_HOOK - Replace with GET /api/products
const products = mockProducts;
```

**After (API Integration):**
```typescript
// Fetch real products from backend
const { data: products, isLoading, error } = useQuery('products', async () => {
  const response = await fetch(`${API_BASE_URL}/api/products`);
  if (!response.ok) throw new Error('Failed to fetch products');
  return response.json();
});
```

---

## 🎨 Design System

### Color Palette (African-Inspired Earth Tones)

All colors are defined in `src/index.css` using HSL values and Tailwind semantic tokens:

- **Primary** (Terracotta): `hsl(15, 65%, 50%)` - Warm, earthy clay color
- **Secondary** (Rich Green): `hsl(145, 50%, 45%)` - Growth, agriculture
- **Accent** (Warm Gold): `hsl(38, 90%, 55%)` - Harvest, prosperity
- **Background**: `hsl(30, 25%, 97%)` - Warm off-white
- **Foreground**: `hsl(25, 35%, 20%)` - Dark brown text

### Using the Design System

**✅ CORRECT - Use semantic tokens:**
```tsx
<Button variant="primary">Click Me</Button>
<div className="bg-background text-foreground">Content</div>
```

**❌ WRONG - Don't use arbitrary colors:**
```tsx
<Button className="bg-red-500">Click Me</Button>
<div className="bg-white text-black">Content</div>
```

### Component Variants

The design system includes pre-built variants for common use cases. Check `src/components/ui/button.tsx` and other component files for available variants.

---

## 🧪 Development Guidelines

### Code Style
- Use TypeScript for all new files
- Follow existing file naming conventions (PascalCase for components)
- Add descriptive comments for complex logic
- Use `// 🔹 ID:` markers for backend integration points

### Component Guidelines
- Keep components small and focused (single responsibility)
- Use Shadcn/ui components as base building blocks
- Leverage design system tokens (avoid inline colors/styles)
- Make components responsive by default

### State Management
- Use React Query for server state
- Use React Hook Form for form state
- Consider Context API or Zustand for complex global state

### Validation
- Use Zod schemas for form validation
- Keep validation logic in sync with backend
- Provide clear, user-friendly error messages

---

## 📦 Deployment

### Environment Variables

Create a `.env` file in the project root:

```env
VITE_API_BASE_URL=https://api.mavambomarket.co.zw
VITE_ENVIRONMENT=production
```

### Build Process

```bash
# Production build
npm run build

# Preview production build locally
npm run preview
```

### Deployment Platforms

This project can be deployed to:
- **Vercel** (recommended)
- **Netlify**
- **AWS S3 + CloudFront**
- Any static hosting service

---

## 🤝 Collaboration Workflow

### For Frontend Developers
1. Create feature branches from `main`
2. Follow the existing component structure
3. Add comments explaining your code
4. Test responsiveness on mobile/tablet/desktop
5. Submit pull requests with clear descriptions

### For Backend Developers
1. Review the **Backend Integration Points** table above
2. Search for `// 🔹 ID:` markers in the codebase
3. Implement corresponding API endpoints
4. Ensure response schemas match TypeScript interfaces in `src/types/`
5. Test integration with frontend locally before deployment
6. Update `.env.example` with any new environment variables

### Git Commit Guidelines

Use [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add vendor filtering to marketplace
fix: correct form validation on contact page
docs: update API integration instructions
style: improve mobile navigation layout
refactor: extract product card to reusable component
```

---

## 📄 License

This project is proprietary to Mavambo Market. All rights reserved.

---

## 📞 Support

For questions or issues:
- **Email**: dev@mavambomarket.co.zw
- **Project Manager**: [Name]
- **Tech Lead**: [Name]

---

## 🎯 Next Steps

### Immediate Tasks
1. ✅ Frontend structure complete
2. ⏳ Connect to backend APIs (see integration table)
3. ⏳ Add real product images and content
4. ⏳ Implement user authentication
5. ⏳ Add payment gateway integration
6. ⏳ Set up CI/CD pipeline
7. ⏳ Implement analytics tracking

### Future Enhancements
- Real-time chat between buyers and vendors
- Advanced search with filters (price range, location radius)
- Vendor dashboard for managing products
- Order tracking system
- Mobile app (React Native)
- Multi-language support (Shona, Ndebele, English)

---

**Built with ❤️ for Zimbabwe's rural communities**
