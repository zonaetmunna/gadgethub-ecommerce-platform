# 🛍️ GadgetHub - Premium Mobile Accessories Store

A modern, full-stack e-commerce platform built with Next.js 14, TypeScript, and Prisma. Specializing in premium mobile accessories including headphones, chargers, cables, LED lights, and mini printers.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Prisma](https://img.shields.io/badge/Prisma-Latest-2D3748)

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Database Schema](#database-schema)
- [API Documentation](#api-documentation)
- [Development Guidelines](#development-guidelines)
- [Deployment](#deployment)
- [Contributing](#contributing)

## ✨ Features

### 🛒 **E-commerce Core**

- Product catalog with categories and brands
- Advanced search and filtering
- Shopping cart with persistent state
- Secure checkout process
- Order management system
- User reviews and ratings

### 👤 **User Management**

- Clerk authentication integration
- Role-based access control (Admin/User)
- User profiles and order history
- Newsletter subscription

### 🎛️ **Admin Dashboard**

- Product management (CRUD operations)
- Category and brand management
- Order tracking and status updates
- User management
- Analytics dashboard (planned)

### 🎨 **UI/UX**

- Responsive dark theme design
- Modern component library (Radix UI)
- Smooth animations (Framer Motion)
- Mobile-optimized interface
- Accessibility compliant

## 🛠️ Tech Stack

### **Frontend**

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI, Custom components
- **Animations**: Framer Motion
- **State Management**: Zustand (client), React Query (server)

### **Backend**

- **Runtime**: Node.js
- **API**: Next.js API Routes
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: Clerk

### **Development Tools**

- **Package Manager**: npm/pnpm
- **Linting**: ESLint
- **Type Checking**: TypeScript
- **Database Management**: Prisma Studio

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database
- npm or pnpm

### Installation

1. **Clone the repository**

```bash
git clone <repository-url>
cd gadget-store
```

2. **Install dependencies**

```bash
npm install
# or
pnpm install
```

3. **Environment Setup**

```bash
cp .env.example .env.local
```

Configure your environment variables:

```env
DATABASE_URL="postgresql://username:password@localhost:5432/gadget_store"
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="pk_test_..."
CLERK_SECRET_KEY="sk_test_..."
NEXT_PUBLIC_CLERK_SIGN_IN_URL="/sign-in"
NEXT_PUBLIC_CLERK_SIGN_UP_URL="/sign-up"
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL="/"
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL="/"
```

4. **Database Setup**

```bash
# Generate Prisma client
npm run prisma:generate

# Run migrations
npm run prisma:migrate

# Seed the database
npm run prisma:seed
```

5. **Start the development server**

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see the application.

## 📁 Project Structure

```
gadget-store/
├── docs/                     # Documentation
├── prisma/                   # Database schema and migrations
│   ├── schema.prisma
│   ├── seed.ts
│   └── migrations/
├── public/                   # Static assets
├── scripts/                  # Database and utility scripts
├── src/
│   ├── app/                  # Next.js 14 App Router
│   │   ├── api/             # API routes
│   │   ├── admin/           # Admin dashboard
│   │   ├── products/        # Product pages
│   │   ├── cart/            # Shopping cart
│   │   ├── checkout/        # Checkout process
│   │   └── layout.tsx       # Root layout
│   ├── components/          # Reusable components
│   │   ├── ui/              # Base UI components
│   │   ├── layout/          # Layout components
│   │   ├── products/        # Product-related components
│   │   ├── cart/            # Cart components
│   │   ├── admin/           # Admin components
│   │   └── home/            # Homepage components
│   ├── lib/                 # Utilities and configurations
│   │   ├── store/           # Zustand stores
│   │   ├── prisma.ts        # Prisma client
│   │   ├── types.ts         # TypeScript types
│   │   └── utils.ts         # Utility functions
│   └── styles/              # Global styles
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.js
```

## 🗄️ Database Schema

The application uses PostgreSQL with Prisma ORM. Key models include:

- **User**: Authentication and profile data
- **Product**: Product information and inventory
- **Category**: Product categorization
- **Brand**: Product brands
- **Order**: Customer orders
- **CartItem**: Shopping cart items
- **Review**: Product reviews and ratings

See [Database Documentation](./DATABASE.md) for detailed schema information.

## 📚 API Documentation

The application provides RESTful API endpoints:

- **Products**: `/api/products` - Product CRUD operations
- **Categories**: `/api/categories` - Category management
- **Brands**: `/api/brands` - Brand management
- **Cart**: `/api/cart` - Shopping cart operations
- **Orders**: `/api/orders` - Order management
- **Reviews**: `/api/reviews` - Product reviews

See [API Documentation](./API.md) for detailed endpoint information.

## 🧪 Development Guidelines

### Code Standards

- Follow TypeScript strict mode
- Use functional components with hooks
- Implement proper error handling
- Write comprehensive tests (TDD approach)
- Maintain detailed documentation
- Follow 300-line file limit rule

### Testing Strategy

- Unit tests for utilities and hooks
- Integration tests for API routes
- E2E tests for critical user flows
- Component testing with React Testing Library

### Git Workflow

- Feature branches from `main`
- Descriptive commit messages
- Pull request reviews required
- Automated CI/CD pipeline

## 🚀 Deployment

### Production Build

```bash
npm run build
npm start
```

### Environment Variables

Ensure all production environment variables are configured:

- Database URL
- Clerk authentication keys
- Any third-party API keys

### Database Migration

```bash
npm run prisma:migrate:deploy
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Write/update tests
5. Update documentation
6. Submit a pull request

## 📄 License

This project is proprietary software. All rights reserved.

## 📞 Support

For support and questions:

- Documentation: `/docs`
- Issues: GitHub Issues
- Email: support@gadgethub.com

---

**Built with ❤️ by the GadgetHub Team**
