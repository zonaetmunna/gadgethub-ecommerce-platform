# 🔌 API Documentation

Complete reference for the GadgetHub REST API endpoints.

## 📋 Table of Contents

- [Overview](#overview)
- [Authentication](#authentication)
- [Error Handling](#error-handling)
- [Products API](#products-api)
- [Categories API](#categories-api)
- [Brands API](#brands-api)
- [Cart API](#cart-api)
- [Orders API](#orders-api)
- [Reviews API](#reviews-api)
- [Admin API](#admin-api)
- [Rate Limiting](#rate-limiting)
- [Examples](#examples)

## 🌐 Overview

The GadgetHub API is a RESTful service that provides access to all platform functionality. All API endpoints are relative to the base URL: `https://your-domain.com/api`

### Base URL

```
https://gadget-store.com/api
```

### Content Type

All requests should include the `Content-Type: application/json` header when sending JSON data.

### Response Format

All responses are returned in JSON format with consistent structure:

```json
{
  "success": true,
  "data": {},
  "error": null,
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 100,
    "pages": 5
  }
}
```

## 🔐 Authentication

The API uses Clerk for authentication. Include the authentication token in the Authorization header:

```
Authorization: Bearer <token>
```

### Public Endpoints

- GET `/api/products`
- GET `/api/categories`
- GET `/api/brands`
- GET `/api/products/[slug]`

### Protected Endpoints

- All Cart operations
- Order management
- Review submission
- Admin operations

## ❌ Error Handling

### Error Response Format

```json
{
  "success": false,
  "error": "Error message",
  "code": "ERROR_CODE",
  "details": {}
}
```

### HTTP Status Codes

| Code | Description           |
| ---- | --------------------- |
| 200  | Success               |
| 201  | Created               |
| 400  | Bad Request           |
| 401  | Unauthorized          |
| 403  | Forbidden             |
| 404  | Not Found             |
| 422  | Validation Error      |
| 500  | Internal Server Error |

### Common Error Codes

| Code               | Description              |
| ------------------ | ------------------------ |
| `UNAUTHORIZED`     | Authentication required  |
| `FORBIDDEN`        | Insufficient permissions |
| `VALIDATION_ERROR` | Invalid input data       |
| `NOT_FOUND`        | Resource not found       |
| `DUPLICATE_ENTRY`  | Resource already exists  |

---

## 🛍️ Products API

### GET `/api/products`

Retrieve a paginated list of products with optional filtering.

#### Query Parameters

| Parameter  | Type    | Description                                                        | Default  |
| ---------- | ------- | ------------------------------------------------------------------ | -------- |
| `page`     | number  | Page number                                                        | 1        |
| `limit`    | number  | Items per page                                                     | 20       |
| `category` | string  | Category slug                                                      | -        |
| `brand`    | string  | Brand slug                                                         | -        |
| `search`   | string  | Search query                                                       | -        |
| `sort`     | string  | Sort order (`newest`, `price-asc`, `price-desc`, `name`, `rating`) | `newest` |
| `featured` | boolean | Featured products only                                             | false    |
| `minPrice` | number  | Minimum price                                                      | -        |
| `maxPrice` | number  | Maximum price                                                      | -        |

#### Response

```json
{
  "success": true,
  "data": {
    "products": [
      {
        "id": "clx123abc",
        "name": "Wireless Bluetooth Headphones",
        "slug": "wireless-bluetooth-headphones",
        "description": "Premium wireless headphones...",
        "price": 199.99,
        "comparePrice": 249.99,
        "sku": "WBH-001",
        "stock": 50,
        "isActive": true,
        "isFeatured": true,
        "weight": 0.35,
        "dimensions": "20 x 18 x 8 cm",
        "warranty": "2 years",
        "createdAt": "2024-01-15T10:00:00Z",
        "updatedAt": "2024-01-15T10:00:00Z",
        "category": {
          "id": "cat1",
          "name": "Headphones",
          "slug": "headphones"
        },
        "brand": {
          "id": "brand1",
          "name": "TechPro",
          "slug": "techpro"
        },
        "images": [
          {
            "id": "img1",
            "url": "/products/headphones-1.jpg",
            "alt": "Wireless Headphones",
            "isPrimary": true
          }
        ],
        "reviews": [],
        "_count": {
          "reviews": 24
        }
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 150,
      "pages": 8
    }
  }
}
```

### GET `/api/products/[slug]`

Get detailed information about a specific product.

#### Response

```json
{
  "success": true,
  "data": {
    "id": "clx123abc",
    "name": "Wireless Bluetooth Headphones",
    "slug": "wireless-bluetooth-headphones",
    "description": "Premium wireless headphones with active noise cancellation...",
    "price": 199.99,
    "comparePrice": 249.99,
    "sku": "WBH-001",
    "stock": 50,
    "isActive": true,
    "isFeatured": true,
    "weight": 0.35,
    "dimensions": "20 x 18 x 8 cm",
    "warranty": "2 years manufacturer warranty",
    "category": {
      "id": "cat1",
      "name": "Headphones",
      "slug": "headphones"
    },
    "brand": {
      "id": "brand1",
      "name": "TechPro",
      "slug": "techpro"
    },
    "images": [
      {
        "id": "img1",
        "url": "/products/headphones-1.jpg",
        "alt": "Wireless Headphones - Main View",
        "isPrimary": true,
        "sortOrder": 1
      }
    ],
    "reviews": [
      {
        "id": "rev1",
        "rating": 5,
        "comment": "Excellent sound quality!",
        "user": {
          "firstName": "John",
          "lastName": "D."
        },
        "createdAt": "2024-01-10T15:30:00Z"
      }
    ],
    "_count": {
      "reviews": 24
    }
  }
}
```

---

## 📂 Categories API

### GET `/api/categories`

Retrieve all product categories.

#### Response

```json
{
  "success": true,
  "data": [
    {
      "id": "cat1",
      "name": "Headphones",
      "slug": "headphones",
      "description": "Premium audio devices for the best listening experience",
      "imageUrl": "/categories/headphones.jpg",
      "isActive": true,
      "sortOrder": 1,
      "_count": {
        "products": 42
      }
    }
  ]
}
```

---

## 🏢 Brands API

### GET `/api/brands`

Retrieve all product brands.

#### Response

```json
{
  "success": true,
  "data": [
    {
      "id": "brand1",
      "name": "TechPro",
      "slug": "techpro",
      "logoUrl": "/brands/techpro-logo.png",
      "isActive": true,
      "sortOrder": 1,
      "_count": {
        "products": 28
      }
    }
  ]
}
```

---

## 🛒 Cart API

All cart endpoints require authentication.

### GET `/api/cart`

Get current user's cart items.

#### Response

```json
{
  "success": true,
  "data": {
    "items": [
      {
        "id": "cart1",
        "quantity": 2,
        "product": {
          "id": "prod1",
          "name": "Wireless Headphones",
          "price": 199.99,
          "images": [
            {
              "url": "/products/headphones-1.jpg",
              "alt": "Wireless Headphones"
            }
          ]
        },
        "createdAt": "2024-01-15T10:00:00Z"
      }
    ],
    "summary": {
      "totalItems": 2,
      "subtotal": 399.98,
      "tax": 32.0,
      "shipping": 0.0,
      "total": 431.98
    }
  }
}
```

### POST `/api/cart`

Add item to cart.

#### Request Body

```json
{
  "productId": "prod1",
  "quantity": 1
}
```

#### Response

```json
{
  "success": true,
  "message": "Item added to cart"
}
```

### PUT `/api/cart`

Update cart item quantity.

#### Request Body

```json
{
  "productId": "prod1",
  "quantity": 3
}
```

### DELETE `/api/cart`

Remove item from cart.

#### Request Body

```json
{
  "productId": "prod1"
}
```

---

## 📦 Orders API

All order endpoints require authentication.

### GET `/api/orders`

Get user's order history.

#### Response

```json
{
  "success": true,
  "data": [
    {
      "id": "order1",
      "orderNumber": "GH-2024-001",
      "status": "DELIVERED",
      "total": 431.98,
      "subtotal": 399.98,
      "tax": 32.0,
      "shipping": 0.0,
      "paymentStatus": "PAID",
      "paymentMethod": "card",
      "trackingNumber": "TRK123456",
      "shippingAddress": {
        "name": "John Doe",
        "address": "123 Main St",
        "city": "New York",
        "state": "NY",
        "zip": "10001",
        "country": "US"
      },
      "items": [
        {
          "id": "item1",
          "quantity": 2,
          "price": 199.99,
          "product": {
            "name": "Wireless Headphones",
            "images": [
              {
                "url": "/products/headphones-1.jpg"
              }
            ]
          }
        }
      ],
      "createdAt": "2024-01-10T14:30:00Z"
    }
  ]
}
```

### POST `/api/orders`

Create a new order from cart items.

#### Request Body

```json
{
  "shippingAddress": {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "address": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zip": "10001",
    "country": "US"
  },
  "paymentMethod": "card",
  "paymentToken": "tok_visa_1234"
}
```

---

## ⭐ Reviews API

### GET `/api/reviews?productId=prod1`

Get reviews for a specific product.

#### Response

```json
{
  "success": true,
  "data": [
    {
      "id": "rev1",
      "rating": 5,
      "comment": "Excellent product quality!",
      "user": {
        "firstName": "John",
        "lastName": "D."
      },
      "createdAt": "2024-01-10T15:30:00Z"
    }
  ]
}
```

### POST `/api/reviews`

Submit a product review (requires authentication).

#### Request Body

```json
{
  "productId": "prod1",
  "rating": 5,
  "comment": "Great product, highly recommend!"
}
```

---

## 🔧 Admin API

All admin endpoints require authentication and admin role.

### GET `/api/admin/dashboard`

Get admin dashboard statistics.

#### Response

```json
{
  "success": true,
  "data": {
    "stats": {
      "totalOrders": 1250,
      "totalRevenue": 125000.0,
      "totalProducts": 156,
      "totalUsers": 2340
    },
    "recentOrders": [],
    "popularProducts": [],
    "salesChart": []
  }
}
```

### Product Management

#### POST `/api/admin/products`

Create a new product.

#### PUT `/api/admin/products/[id]`

Update an existing product.

#### DELETE `/api/admin/products/[id]`

Delete a product.

### Category Management

#### POST `/api/admin/categories`

Create a new category.

#### PUT `/api/admin/categories/[id]`

Update a category.

#### DELETE `/api/admin/categories/[id]`

Delete a category.

### Order Management

#### PUT `/api/admin/orders/[id]`

Update order status.

```json
{
  "status": "SHIPPED",
  "trackingNumber": "TRK123456"
}
```

---

## ⚡ Rate Limiting

API endpoints have rate limiting to prevent abuse:

| Endpoint Type           | Limit        | Window    |
| ----------------------- | ------------ | --------- |
| Public endpoints        | 100 req/min  | Per IP    |
| Authenticated endpoints | 300 req/min  | Per user  |
| Admin endpoints         | 1000 req/min | Per admin |

### Rate Limit Headers

```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1640995200
```

---

## 💡 Examples

### JavaScript/TypeScript

```typescript
// Fetch products
const response = await fetch("/api/products?category=headphones&page=1");
const data = await response.json();

// Add to cart (authenticated)
const addToCart = async (productId: string, quantity: number) => {
  const response = await fetch("/api/cart", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ productId, quantity }),
  });
  return response.json();
};

// Create order
const createOrder = async (orderData: OrderData) => {
  const response = await fetch("/api/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(orderData),
  });
  return response.json();
};
```

### cURL Examples

```bash
# Get products
curl -X GET "https://api.gadgethub.com/api/products?category=headphones&limit=10"

# Add to cart
curl -X POST "https://api.gadgethub.com/api/cart" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"productId": "prod1", "quantity": 1}'

# Create order
curl -X POST "https://api.gadgethub.com/api/orders" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "shippingAddress": {
      "name": "John Doe",
      "email": "john@example.com",
      "address": "123 Main St",
      "city": "New York",
      "state": "NY",
      "zip": "10001"
    }
  }'
```

---

## 🔄 Webhooks

GadgetHub supports webhooks for real-time notifications:

### Available Events

- `order.created`
- `order.updated`
- `payment.succeeded`
- `payment.failed`
- `product.out_of_stock`

### Webhook Payload

```json
{
  "event": "order.created",
  "data": {
    "orderId": "order1",
    "orderNumber": "GH-2024-001",
    "total": 199.99,
    "customer": {
      "email": "customer@example.com"
    }
  },
  "timestamp": "2024-01-15T10:00:00Z"
}
```

---

## 📚 SDKs and Libraries

### Official SDKs

- **JavaScript/TypeScript**: `@gadgethub/sdk`
- **Python**: `gadgethub-python`
- **PHP**: `gadgethub/php-sdk`

### Community Libraries

- **React Hooks**: `use-gadgethub`
- **Vue Composables**: `vue-gadgethub`

---

**API Version**: v1.0.0  
**Last Updated**: 2024-01-15  
**Support**: api-support@gadgethub.com
