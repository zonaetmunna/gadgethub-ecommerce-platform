# 🛠️ Development Guide

This guide covers development workflows, best practices, and technical implementation details for the GadgetHub project.

## 📋 Table of Contents

- [Development Environment](#development-environment)
- [Project Architecture](#project-architecture)
- [Development Workflow](#development-workflow)
- [Code Standards](#code-standards)
- [Testing Strategy](#testing-strategy)
- [Database Development](#database-development)
- [API Development](#api-development)
- [Component Development](#component-development)
- [State Management](#state-management)
- [Error Handling](#error-handling)
- [Performance Guidelines](#performance-guidelines)
- [Security Considerations](#security-considerations)

## 🏗️ Development Environment

### Required Tools

```bash
# Node.js (v18+)
node --version

# Package manager
npm --version
# or
pnpm --version

# Database
psql --version

# Git
git --version
```

### IDE Setup

**Recommended: Visual Studio Code**

Essential extensions:

- TypeScript Hero
- Prisma
- Tailwind CSS IntelliSense
- ES7+ React/Redux/React-Native snippets
- Auto Rename Tag
- Bracket Pair Colorizer
- GitLens

**Settings Configuration:**

```json
{
  "typescript.preferences.includePackageJsonAutoImports": "on",
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.organizeImports": true
  },
  "files.associations": {
    "*.css": "tailwindcss"
  }
}
```

### Environment Variables

Create `.env.local` from `.env.example`:

```env
# Database
DATABASE_URL="postgresql://postgres:password@localhost:5432/gadget_store"

# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="pk_test_..."
CLERK_SECRET_KEY="sk_test_..."
NEXT_PUBLIC_CLERK_SIGN_IN_URL="/sign-in"
NEXT_PUBLIC_CLERK_SIGN_UP_URL="/sign-up"
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL="/"
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL="/"

# Development
NODE_ENV="development"
NEXT_PUBLIC_APP_URL="http://localhost:3000"

# Optional: Analytics, etc.
# GOOGLE_ANALYTICS_ID=""
# STRIPE_PUBLIC_KEY=""
# STRIPE_SECRET_KEY=""
```

## 🏛️ Project Architecture

### App Router Structure (Next.js 14)

```
src/app/
├── (auth)/                   # Route groups
│   ├── sign-in/
│   └── sign-up/
├── admin/                    # Admin dashboard
│   ├── layout.tsx           # Admin layout
│   ├── page.tsx             # Dashboard overview
│   ├── products/            # Product management
│   ├── categories/          # Category management
│   ├── brands/              # Brand management
│   ├── orders/              # Order management
│   └── users/               # User management
├── api/                     # API routes
│   ├── products/
│   ├── categories/
│   ├── brands/
│   ├── cart/
│   ├── orders/
│   └── admin/
├── products/                # Product pages
│   ├── [slug]/              # Dynamic product pages
│   └── page.tsx             # Product listing
├── categories/              # Category pages
├── brands/                  # Brand pages
├── cart/                    # Shopping cart
├── checkout/                # Checkout process
├── order-success/           # Order confirmation
├── globals.css              # Global styles
├── layout.tsx               # Root layout
└── page.tsx                 # Homepage
```

### Component Architecture

```
src/components/
├── ui/                      # Base UI components (Radix UI based)
│   ├── button.tsx
│   ├── input.tsx
│   ├── dialog.tsx
│   └── ...
├── layout/                  # Layout components
│   ├── navbar.tsx
│   ├── footer.tsx
│   └── sidebar.tsx
├── products/                # Product-related components
│   ├── product-card.tsx
│   ├── product-grid.tsx
│   ├── product-details.tsx
│   └── product-filters.tsx
├── cart/                    # Cart components
│   ├── cart-sheet.tsx
│   ├── cart-item.tsx
│   └── cart-summary.tsx
├── admin/                   # Admin components
│   ├── admin-sidebar.tsx
│   ├── admin-header.tsx
│   └── data-tables/
├── home/                    # Homepage components
│   ├── hero-section.tsx
│   ├── featured-products.tsx
│   └── category-showcase.tsx
└── providers/               # Context providers
    ├── theme-provider.tsx
    └── query-provider.tsx
```

## 🔄 Development Workflow

### Daily Workflow

1. **Start Development**

```bash
# Pull latest changes
git pull origin main

# Install dependencies (if package.json changed)
npm install

# Start development server
npm run dev

# In another terminal, start Prisma Studio (optional)
npm run db:studio
```

2. **Feature Development**

```bash
# Create feature branch
git checkout -b feature/product-reviews

# Make changes
# ... code, test, commit ...

# Push and create PR
git push origin feature/product-reviews
```

3. **Database Changes**

```bash
# Make schema changes in prisma/schema.prisma
# Generate migration
npm run prisma:migrate

# Update types
npm run prisma:generate
```

### Branching Strategy

- `main` - Production-ready code
- `develop` - Integration branch
- `feature/*` - Feature development
- `hotfix/*` - Critical fixes
- `release/*` - Release preparation

### Commit Convention

```
feat: add product review system
fix: resolve cart total calculation
docs: update API documentation
style: format product card component
refactor: optimize database queries
test: add unit tests for cart store
chore: update dependencies
```

## 📏 Code Standards

### TypeScript Guidelines

```typescript
// ✅ Good: Proper typing
interface ProductProps {
  product: ProductWithDetails;
  variant?: "card" | "list";
  onAddToCart?: (productId: string) => void;
}

// ✅ Good: Generic types
interface ApiResponse<T> {
  data: T;
  success: boolean;
  error?: string;
}

// ❌ Bad: Any types
function processData(data: any): any {
  return data;
}
```

### Component Standards

```typescript
// ✅ Good: Functional component with proper props
interface ProductCardProps {
  product: ProductWithDetails;
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  const { addItem } = useCartStore();

  const handleAddToCart = useCallback(() => {
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      imageUrl: product.images[0]?.url || "",
    });
  }, [product, addItem]);

  return (
    <div className={cn("product-card", className)}>
      {/* Component content */}
    </div>
  );
}
```

### File Organization Rules

1. **Maximum 300 lines per file**
2. **Single responsibility principle**
3. **Consistent naming conventions**
4. **Proper imports organization**

```typescript
// 1. React imports
import React, { useState, useCallback } from "react";
import { NextPage } from "next";

// 2. Third-party imports
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";

// 3. Internal imports (absolute paths)
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/lib/store/cart-store";
import { ProductWithDetails } from "@/lib/types";

// 4. Relative imports
import "./component.css";
```

## 🧪 Testing Strategy

### Testing Pyramid

1. **Unit Tests (70%)**

   - Utility functions
   - Custom hooks
   - Pure components

2. **Integration Tests (20%)**

   - API routes
   - Database operations
   - Component interactions

3. **E2E Tests (10%)**
   - Critical user flows
   - Payment process
   - Admin operations

### Test Examples

```typescript
// Unit test example
describe("formatPrice utility", () => {
  it("should format price correctly", () => {
    expect(formatPrice(29.99)).toBe("$29.99");
    expect(formatPrice(100)).toBe("$100.00");
  });
});

// Component test example
describe("ProductCard", () => {
  it("should render product information", () => {
    const mockProduct = createMockProduct();
    render(<ProductCard product={mockProduct} />);

    expect(screen.getByText(mockProduct.name)).toBeInTheDocument();
    expect(screen.getByText(`$${mockProduct.price}`)).toBeInTheDocument();
  });
});

// API test example
describe("/api/products", () => {
  it("should return products list", async () => {
    const response = await GET(
      new Request("http://localhost:3000/api/products")
    );
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.products).toBeDefined();
  });
});
```

## 🗄️ Database Development

### Schema Design Principles

1. **Normalization**: Avoid data duplication
2. **Indexing**: Index frequently queried fields
3. **Constraints**: Use database constraints for data integrity
4. **Naming**: Use clear, consistent naming

### Migration Workflow

```bash
# 1. Modify schema
# Edit prisma/schema.prisma

# 2. Create migration
npm run prisma:migrate

# 3. Generate client
npm run prisma:generate

# 4. Test in development
npm run dev

# 5. Update seed data if needed
npm run prisma:seed
```

### Query Optimization

```typescript
// ✅ Good: Efficient query with includes
const products = await prisma.product.findMany({
  where: { isActive: true },
  include: {
    category: true,
    brand: true,
    images: true,
    _count: {
      select: { reviews: true },
    },
  },
  take: 20,
  skip: (page - 1) * 20,
});

// ❌ Bad: N+1 query problem
const products = await prisma.product.findMany();
for (const product of products) {
  const category = await prisma.category.findUnique({
    where: { id: product.categoryId },
  });
}
```

## 🔌 API Development

### API Route Structure

```typescript
// src/app/api/products/route.ts
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");

    const products = await prisma.product.findMany({
      where: { isActive: true },
      include: {
        category: true,
        brand: true,
        images: true,
      },
      take: limit,
      skip: (page - 1) * limit,
    });

    return NextResponse.json({
      products,
      pagination: {
        page,
        limit,
        total: await prisma.product.count({ where: { isActive: true } }),
      },
    });
  } catch (error) {
    console.error("Error fetching products:", error);
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}
```

### Error Handling

```typescript
// Standardized error responses
class ApiError extends Error {
  constructor(message: string, public statusCode: number = 500) {
    super(message);
    this.name = "ApiError";
  }
}

function handleApiError(error: unknown) {
  if (error instanceof ApiError) {
    return NextResponse.json(
      { error: error.message },
      { status: error.statusCode }
    );
  }

  console.error("Unexpected API error:", error);
  return NextResponse.json({ error: "Internal server error" }, { status: 500 });
}
```

## 🎨 Component Development

### Component Guidelines

1. **Single Responsibility**: Each component should have one clear purpose
2. **Composition over Inheritance**: Use composition patterns
3. **Props Interface**: Always define TypeScript interfaces for props
4. **Default Props**: Use default parameters instead of defaultProps

### Component Template

```typescript
import React from "react";
import { cn } from "@/lib/utils";

interface ComponentNameProps {
  required: string;
  optional?: string;
  className?: string;
  children?: React.ReactNode;
}

export function ComponentName({
  required,
  optional = "default",
  className,
  children,
}: ComponentNameProps) {
  return <div className={cn("base-styles", className)}>{children}</div>;
}

ComponentName.displayName = "ComponentName";
```

## 🏪 State Management

### Zustand Stores

```typescript
// Store template
interface StoreState {
  // State
  items: Item[];
  isLoading: boolean;

  // Actions
  setItems: (items: Item[]) => void;
  addItem: (item: Item) => void;
  removeItem: (id: string) => void;
  clearItems: () => void;
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      // Initial state
      items: [],
      isLoading: false,

      // Actions
      setItems: (items) => set({ items }),
      addItem: (item) =>
        set((state) => ({
          items: [...state.items, item],
        })),
      removeItem: (id) =>
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
        })),
      clearItems: () => set({ items: [] }),
    }),
    {
      name: "store-name",
    }
  )
);
```

### React Query Patterns

```typescript
// Query hooks
export function useProducts(params: ProductParams) {
  return useQuery({
    queryKey: ["products", params],
    queryFn: () => fetchProducts(params),
    staleTime: 5 * 60 * 1000, // 5 minutes
    cacheTime: 10 * 60 * 1000, // 10 minutes
  });
}

// Mutation hooks
export function useCreateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
    onError: (error) => {
      console.error("Failed to create product:", error);
    },
  });
}
```

## ⚡ Performance Guidelines

### Code Splitting

```typescript
// Lazy load components
const AdminDashboard = lazy(() => import('@/components/admin/dashboard'))
const ProductDetails = lazy(() => import('@/components/products/product-details'))

// Use Suspense
<Suspense fallback={<LoadingSpinner />}>
  <AdminDashboard />
</Suspense>
```

### Image Optimization

```typescript
import Image from "next/image";

// Always use Next.js Image component
<Image
  src={product.imageUrl}
  alt={product.name}
  width={400}
  height={400}
  className="object-cover"
  priority={index < 4} // Priority for above-the-fold images
/>;
```

### Database Optimization

- Use database indexes for frequently queried fields
- Implement pagination for large datasets
- Use connection pooling
- Cache frequently accessed data

## 🔒 Security Considerations

### Authentication & Authorization

```typescript
// Protect API routes
export async function POST(request: NextRequest) {
  const { userId } = auth();

  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Additional role-based checks
  const user = await prisma.user.findUnique({
    where: { clerkId: userId },
  });

  if (user?.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  // Continue with protected logic
}
```

### Input Validation

```typescript
import { z } from "zod";

const createProductSchema = z.object({
  name: z.string().min(1).max(255),
  price: z.number().positive(),
  description: z.string().max(1000),
  categoryId: z.string().uuid(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validatedData = createProductSchema.parse(body);

    // Use validatedData
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid input", details: error.errors },
        { status: 400 }
      );
    }
  }
}
```

### Environment Security

- Never commit sensitive environment variables
- Use different keys for different environments
- Rotate API keys regularly
- Implement rate limiting for public APIs

---

This development guide should be updated as the project evolves. Always refer to the latest version in the repository.
