# 🛍️ GadgetHub - Premium Mobile Accessories Store

A modern, full-stack e-commerce platform built with Next.js 14, TypeScript, and Prisma. Specializing in premium mobile accessories including headphones, chargers, cables, LED lights, and mini printers.

![Version](https://img.shields.io/badge/version-1.0.1-blue.svg)
![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Prisma](https://img.shields.io/badge/Prisma-Latest-2D3748)

## 🚀 Recent Fixes & Improvements

### ✅ Fixed Issues (v1.0.1)

**Cart Synchronization**

- ✅ Fixed cart empty error by implementing proper sync between client and server
- ✅ Enhanced Zustand cart store with server synchronization
- ✅ Added automatic cart sync for authenticated users
- ✅ Improved cart state management and error handling

**Database Schema**

- ✅ Fixed Order model schema to match API expectations
- ✅ Added proper billing address fields
- ✅ Updated field naming consistency across the application

**Payment Processing**

- ✅ Fixed create-payment-intent API to handle updated schema
- ✅ Improved error handling and validation
- ✅ Enhanced checkout flow with proper form validation

**Admin Management**

- ✅ Enhanced admin setup script with better error handling
- ✅ Improved admin access control and security
- ✅ Added comprehensive admin setup instructions

**Related Products**

- ✅ Enhanced related products component with better error handling
- ✅ Added product count display and improved caching

## 📋 Quick Setup

### Prerequisites

- Node.js 18+
- PostgreSQL database
- Clerk account for authentication
- Stripe account for payments (optional)

### Installation

1. **Clone and install**

```bash
git clone <repository-url>
cd gadget-store
npm install
```

2. **Environment Setup**

```bash
cp .env.example .env.local
```

Configure your `.env.local`:

```env
DATABASE_URL="postgresql://username:password@localhost:5432/gadget_store"
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="pk_test_..."
CLERK_SECRET_KEY="sk_test_..."
STRIPE_SECRET_KEY="sk_test_..." # Optional
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

3. **Database Setup**

```bash
npm run prisma:migrate
npm run prisma:seed
```

4. **Start Development**

```bash
npm run dev
```

### 🛡️ Admin Setup

To set up admin access:

1. Sign up/Sign in to your application
2. Get your Clerk User ID from [Clerk Dashboard](https://dashboard.clerk.dev/)
3. Run the admin setup:

```bash
ADMIN_CLERK_ID=user_2ABC123DEF456 npm run setup:admin
```

## 🔧 Architecture & Features

### Cart System

- **Client-side**: Zustand store for immediate UI updates
- **Server-side**: Database persistence for authenticated users
- **Synchronization**: Automatic sync when users sign in/out
- **Offline support**: Cart persists in localStorage

### Payment Processing

- **Stripe Integration**: Secure checkout with Stripe
- **Order Management**: Complete order lifecycle tracking
- **Address Handling**: Separate shipping and billing addresses

### Admin Dashboard

- **Product Management**: Full CRUD operations
- **Order Tracking**: Real-time order status updates
- **User Management**: Role-based access control
- **Analytics**: Sales and performance metrics

## 🧪 Testing & Debugging

The application includes test utilities for debugging:

```typescript
import {
  testCartSync,
  testAdminAccess,
  debugCartState,
} from "@/lib/test-utils";

// Test cart synchronization
await testCartSync();

// Test admin access
await testAdminAccess();

// Debug cart state
debugCartState();
```

## 🐛 Troubleshooting

### Cart Issues

- **Empty cart error**: Ensure user is signed in and cart sync is enabled
- **Items not persisting**: Check localStorage and database connection
- **Sync failures**: Verify API endpoints are accessible

### Admin Access

- **Access denied**: Verify user has ADMIN role in database
- **Setup failed**: Check Clerk User ID format and database connection

### Payment Issues

- **Stripe errors**: Verify STRIPE_SECRET_KEY in environment
- **Order creation**: Check database schema and required fields

## 📚 API Documentation

### Cart Endpoints

- `GET /api/cart` - Get user's cart items
- `POST /api/cart` - Add item to cart
- `PUT /api/cart` - Update item quantity
- `DELETE /api/cart` - Remove item or clear cart

### Admin Endpoints

- `GET /api/admin/dashboard` - Dashboard statistics
- `GET /api/admin/products` - Product management
- `GET /api/admin/orders` - Order management
- `GET /api/admin/users` - User management

## 🔐 Security Features

- **Authentication**: Clerk-based user management
- **Authorization**: Role-based access control
- **Data Validation**: Input validation and sanitization
- **API Protection**: Authenticated routes and admin checks
- **Payment Security**: Stripe-handled payment processing

## 🚀 Deployment

1. **Build the application**

```bash
npm run build
```

2. **Set production environment variables**
3. **Deploy to your preferred platform** (Vercel, Netlify, etc.)
4. **Run database migrations in production**

## 📝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙋‍♂️ Support

For support and questions:

- Create an issue in the repository
- Check the troubleshooting section above
- Review the API documentation

---

**Made with ❤️ by the GadgetHub Team**
