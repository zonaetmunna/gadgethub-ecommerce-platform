# 🗄️ Database Documentation

Complete database schema and data management guide for GadgetHub.

## 📋 Table of Contents

- [Overview](#overview)
- [Database Schema](#database-schema)
- [Table Relationships](#table-relationships)
- [Data Models](#data-models)
- [Indexes and Performance](#indexes-and-performance)
- [Migrations](#migrations)
- [Seeding](#seeding)
- [Backup and Recovery](#backup-and-recovery)
- [Security](#security)
- [Best Practices](#best-practices)

## 🌐 Overview

GadgetHub uses PostgreSQL as the primary database with Prisma ORM for type-safe database operations.

### Technology Stack

- **Database**: PostgreSQL 14+
- **ORM**: Prisma
- **Connection Pooling**: Prisma connection pooling
- **Migrations**: Prisma migrate

### Database Configuration

```env
DATABASE_URL="postgresql://username:password@localhost:5432/gadget_store"
```

## 📊 Database Schema

### Core Tables Overview

```mermaid
erDiagram
    User ||--o{ Order : "places"
    User ||--o{ CartItem : "has"
    User ||--o{ Review : "writes"

    Category ||--o{ Product : "contains"
    Brand ||--o{ Product : "manufactures"

    Product ||--o{ ProductImage : "has"
    Product ||--o{ CartItem : "in"
    Product ||--o{ OrderItem : "ordered"
    Product ||--o{ Review : "receives"

    Order ||--o{ OrderItem : "contains"
```

## 🗂️ Data Models

### User Model

Stores user authentication and profile information.

```prisma
model User {
  id        String   @id @default(cuid())
  clerkId   String   @unique
  email     String   @unique
  firstName String?
  lastName  String?
  imageUrl  String?
  role      UserRole @default(USER)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  // Relations
  orders Order[]
  cart   CartItem[]
  reviews Review[]

  @@map("users")
}

enum UserRole {
  USER
  ADMIN
}
```

**Fields:**

- `id`: Primary key (cuid)
- `clerkId`: Unique identifier from Clerk authentication
- `email`: User's email address (unique)
- `firstName`, `lastName`: Optional profile information
- `imageUrl`: Profile picture URL
- `role`: User role (USER or ADMIN)
- `createdAt`, `updatedAt`: Timestamps

### Category Model

Product categorization system.

```prisma
model Category {
  id          String    @id @default(cuid())
  name        String    @unique
  slug        String    @unique
  description String?
  imageUrl    String?
  isActive    Boolean   @default(true)
  sortOrder   Int       @default(0)
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt

  // Relations
  products    Product[]

  @@map("categories")
}
```

**Fields:**

- `name`: Category display name (unique)
- `slug`: URL-friendly identifier (unique)
- `description`: Optional category description
- `imageUrl`: Category image
- `isActive`: Visibility flag
- `sortOrder`: Display order

### Brand Model

Product brand information.

```prisma
model Brand {
  id        String    @id @default(cuid())
  name      String    @unique
  slug      String    @unique
  logoUrl   String?
  isActive  Boolean   @default(true)
  sortOrder Int       @default(0)
  createdAt DateTime  @default(now())
  updatedAt DateTime  @updatedAt

  // Relations
  products  Product[]

  @@map("brands")
}
```

### Product Model

Core product information and inventory.

```prisma
model Product {
  id           String   @id @default(cuid())
  name         String
  slug         String   @unique
  description  String?
  price        Decimal  @db.Decimal(10, 2)
  comparePrice Decimal? @db.Decimal(10, 2)
  sku          String   @unique
  stock        Int      @default(0)
  isActive     Boolean  @default(true)
  isFeatured   Boolean  @default(false)
  weight       Decimal? @db.Decimal(8, 2)
  dimensions   String?
  warranty     String?
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt

  // Foreign Keys
  categoryId String
  brandId    String

  // Relations
  category   Category       @relation(fields: [categoryId], references: [id])
  brand      Brand          @relation(fields: [brandId], references: [id])
  images     ProductImage[]
  cartItems  CartItem[]
  orderItems OrderItem[]
  reviews    Review[]

  @@map("products")
}
```

**Fields:**

- `name`: Product display name
- `slug`: URL-friendly identifier (unique)
- `description`: Product description
- `price`: Current selling price (Decimal for precision)
- `comparePrice`: Optional original/compare price
- `sku`: Stock Keeping Unit (unique)
- `stock`: Available inventory count
- `isActive`: Product visibility
- `isFeatured`: Featured product flag
- `weight`: Product weight in kg
- `dimensions`: Physical dimensions
- `warranty`: Warranty information

### ProductImage Model

Product image gallery.

```prisma
model ProductImage {
  id        String  @id @default(cuid())
  url       String
  alt       String?
  isPrimary Boolean @default(false)
  sortOrder Int     @default(0)

  // Foreign Key
  productId String
  product   Product @relation(fields: [productId], references: [id], onDelete: Cascade)

  @@map("product_images")
}
```

### CartItem Model

Shopping cart items for authenticated users.

```prisma
model CartItem {
  id       String @id @default(cuid())
  quantity Int    @default(1)

  // Foreign Keys
  userId    String
  productId String

  // Relations
  user    User    @relation(fields: [userId], references: [id], onDelete: Cascade)
  product Product @relation(fields: [productId], references: [id], onDelete: Cascade)

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@unique([userId, productId])
  @@map("cart_items")
}
```

**Constraints:**

- Unique constraint on `userId` + `productId` (prevents duplicate cart items)
- Cascade delete when user or product is deleted

### Order Model

Customer orders and order management.

```prisma
model Order {
  id              String        @id @default(cuid())
  orderNumber     String        @unique
  status          OrderStatus   @default(PENDING)
  total           Decimal       @db.Decimal(10, 2)
  subtotal        Decimal       @db.Decimal(10, 2)
  tax             Decimal       @db.Decimal(10, 2)
  shipping        Decimal       @db.Decimal(10, 2)
  paymentStatus   PaymentStatus @default(PENDING)
  paymentMethod   String?
  trackingNumber  String?

  // Shipping Information
  shippingName    String
  shippingEmail   String
  shippingPhone   String?
  shippingAddress String
  shippingCity    String
  shippingState   String
  shippingZip     String
  shippingCountry String @default("US")

  // Foreign Key
  userId String
  user   User   @relation(fields: [userId], references: [id])

  // Relations
  items OrderItem[]

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@map("orders")
}

enum OrderStatus {
  PENDING
  CONFIRMED
  PROCESSING
  SHIPPED
  DELIVERED
  CANCELLED
  REFUNDED
}

enum PaymentStatus {
  PENDING
  PAID
  FAILED
  REFUNDED
}
```

### OrderItem Model

Individual items within an order.

```prisma
model OrderItem {
  id       String  @id @default(cuid())
  quantity Int
  price    Decimal @db.Decimal(10, 2)

  // Foreign Keys
  orderId   String
  productId String

  // Relations
  order   Order   @relation(fields: [orderId], references: [id], onDelete: Cascade)
  product Product @relation(fields: [productId], references: [id])

  @@map("order_items")
}
```

### Review Model

Product reviews and ratings.

```prisma
model Review {
  id      String @id @default(cuid())
  rating  Int    // 1-5 stars
  comment String

  // Foreign Keys
  userId    String
  productId String

  // Relations
  user    User    @relation(fields: [userId], references: [id], onDelete: Cascade)
  product Product @relation(fields: [productId], references: [id], onDelete: Cascade)

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@unique([userId, productId])
  @@map("reviews")
}
```

## 🔗 Table Relationships

### One-to-Many Relationships

- `User` → `Order` (User can have multiple orders)
- `User` → `CartItem` (User can have multiple cart items)
- `User` → `Review` (User can write multiple reviews)
- `Category` → `Product` (Category can have multiple products)
- `Brand` → `Product` (Brand can have multiple products)
- `Product` → `ProductImage` (Product can have multiple images)
- `Product` → `CartItem` (Product can be in multiple carts)
- `Product` → `OrderItem` (Product can be in multiple orders)
- `Product` → `Review` (Product can have multiple reviews)
- `Order` → `OrderItem` (Order can have multiple items)

### Unique Constraints

- `User.clerkId` - One user per Clerk account
- `User.email` - One account per email
- `Category.name` - Unique category names
- `Category.slug` - Unique category URLs
- `Brand.name` - Unique brand names
- `Brand.slug` - Unique brand URLs
- `Product.slug` - Unique product URLs
- `Product.sku` - Unique product SKUs
- `Order.orderNumber` - Unique order numbers
- `CartItem[userId, productId]` - One cart item per user per product
- `Review[userId, productId]` - One review per user per product

## 📈 Indexes and Performance

### Automatic Indexes

Prisma automatically creates indexes for:

- Primary keys (`@id`)
- Unique constraints (`@unique`)
- Foreign keys (`@relation`)

### Recommended Custom Indexes

```sql
-- Product search and filtering
CREATE INDEX idx_products_active_featured ON products(is_active, is_featured);
CREATE INDEX idx_products_category_active ON products(category_id, is_active);
CREATE INDEX idx_products_brand_active ON products(brand_id, is_active);
CREATE INDEX idx_products_price ON products(price);
CREATE INDEX idx_products_created_at ON products(created_at);

-- Order management
CREATE INDEX idx_orders_user_created ON orders(user_id, created_at);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_payment_status ON orders(payment_status);

-- Cart operations
CREATE INDEX idx_cart_items_user ON cart_items(user_id);

-- Review queries
CREATE INDEX idx_reviews_product ON reviews(product_id);
CREATE INDEX idx_reviews_rating ON reviews(rating);
```

### Query Optimization Tips

1. **Use `include` sparingly** - Only include related data you need
2. **Implement pagination** - Use `take` and `skip` for large datasets
3. **Filter at database level** - Use `where` clauses instead of JavaScript filtering
4. **Use `select` for specific fields** - Reduce data transfer
5. **Batch operations** - Use `createMany`, `updateMany` for bulk operations

## 🔄 Migrations

### Creating Migrations

```bash
# Create a new migration
npm run prisma:migrate

# Name your migration descriptively
npm run prisma:migrate -- --name add-product-warranty-field
```

### Migration Best Practices

1. **Always backup before production migrations**
2. **Test migrations on staging first**
3. **Make migrations backwards compatible when possible**
4. **Use transactions for multi-step migrations**
5. **Document breaking changes**

### Common Migration Patterns

```sql
-- Adding a nullable column (safe)
ALTER TABLE products ADD COLUMN warranty VARCHAR(255);

-- Adding a non-nullable column (requires default)
ALTER TABLE products ADD COLUMN warranty VARCHAR(255) NOT NULL DEFAULT '';

-- Renaming a column
ALTER TABLE products RENAME COLUMN old_name TO new_name;

-- Adding an index
CREATE INDEX idx_products_warranty ON products(warranty);
```

## 🌱 Seeding

### Seed File Structure

The seed file (`prisma/seed.ts`) populates the database with initial data.

```typescript
// Example seed data structure
async function main() {
  // 1. Create categories
  const categories = await createCategories();

  // 2. Create brands
  const brands = await createBrands();

  // 3. Create products
  const products = await createProducts(categories, brands);

  // 4. Create product images
  await createProductImages(products);

  // 5. Create admin user
  await createAdminUser();
}
```

### Running Seeds

```bash
# Run TypeScript seed file
npm run prisma:seed

# Run SQL seed file
npm run prisma:seed:sql
```

### Seed Data Guidelines

1. **Use realistic data** - Helps with testing and demos
2. **Include edge cases** - Products with no images, zero stock, etc.
3. **Create admin users** - For testing admin functionality
4. **Maintain referential integrity** - Ensure foreign keys are valid
5. **Make it repeatable** - Seeds should work on empty database

## 💾 Backup and Recovery

### Automated Backups

```bash
# Daily backup script
pg_dump $DATABASE_URL > backup-$(date +%Y%m%d).sql

# Backup with compression
pg_dump $DATABASE_URL | gzip > backup-$(date +%Y%m%d).sql.gz
```

### Recovery Process

```bash
# Restore from backup
psql $DATABASE_URL < backup-20240115.sql

# Restore compressed backup
gunzip -c backup-20240115.sql.gz | psql $DATABASE_URL
```

### Backup Strategy

1. **Daily automated backups**
2. **Pre-deployment backups**
3. **Monthly archive backups**
4. **Test restore procedures regularly**
5. **Store backups securely off-site**

## 🔒 Security

### Database Security Measures

1. **Connection Security**

   - Use SSL connections in production
   - Restrict database access by IP
   - Use strong passwords
   - Rotate credentials regularly

2. **Data Protection**

   - Encrypt sensitive data at rest
   - Use environment variables for secrets
   - Implement row-level security if needed
   - Regular security audits

3. **Access Control**
   - Principle of least privilege
   - Separate read/write users
   - Monitor database access logs
   - Use connection pooling

### Sensitive Data Handling

```typescript
// Example: Hash sensitive data before storing
const hashedData = await bcrypt.hash(sensitiveValue, 10);

// Use environment variables for secrets
const dbUrl = process.env.DATABASE_URL;
```

## 📝 Best Practices

### Data Modeling

1. **Normalize data appropriately** - Avoid redundancy but don't over-normalize
2. **Use appropriate data types** - `Decimal` for money, `DateTime` for timestamps
3. **Add constraints** - Use unique constraints and foreign keys
4. **Plan for scalability** - Consider partitioning for large tables
5. **Document relationships** - Clear foreign key relationships

### Performance

1. **Index frequently queried columns**
2. **Use pagination for large datasets**
3. **Avoid N+1 queries** - Use `include` or `select` appropriately
4. **Monitor query performance**
5. **Use database views for complex queries**

### Maintenance

1. **Regular VACUUM and ANALYZE**
2. **Monitor database size and growth**
3. **Keep statistics up to date**
4. **Regular backup testing**
5. **Update Prisma and PostgreSQL regularly**

### Development Workflow

```bash
# 1. Make schema changes in prisma/schema.prisma
# 2. Generate migration
npm run prisma:migrate

# 3. Generate Prisma client
npm run prisma:generate

# 4. Test changes locally
npm run dev

# 5. Deploy to staging
npm run prisma:migrate:deploy

# 6. Test on staging
# 7. Deploy to production
```

---

## 🔍 Troubleshooting

### Common Issues

**Migration Failures**

```bash
# Reset migrations (development only)
npm run prisma:migrate:reset

# Check migration status
npm run prisma:migrate:status
```

**Connection Issues**

```bash
# Test database connection
npm run prisma:studio

# Check connection string format
DATABASE_URL="postgresql://user:password@host:port/database"
```

**Performance Issues**

```sql
-- Check slow queries
SELECT query, calls, total_time, mean_time
FROM pg_stat_statements
ORDER BY mean_time DESC;

-- Check table sizes
SELECT
  schemaname,
  tablename,
  pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) as size
FROM pg_tables
ORDER BY pg_total_relation_size(schemaname||'.'||tablename) DESC;
```

---

**Database Version**: PostgreSQL 14+  
**Prisma Version**: Latest  
**Last Updated**: 2024-01-15  
**Maintainer**: Database Team
