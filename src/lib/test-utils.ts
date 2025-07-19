/* eslint-disable @typescript-eslint/no-explicit-any */
// Test utilities for cart synchronization and admin functionality

export const testCartSync = async () => {
  console.log("🧪 Testing cart synchronization...")
  
  try {
    // Test cart API endpoint
    const response = await fetch("/api/cart")
    
    if (response.status === 401) {
      console.log("✅ Cart API correctly requires authentication")
      return true
    }
    
    if (response.ok) {
      const data = await response.json()
      console.log("✅ Cart API accessible, items count:", data.length)
      return true
    }
    
    console.error("❌ Cart API test failed:", response.status)
    return false
  } catch (error) {
    console.error("❌ Cart API test error:", error)
    return false
  }
}

export const testAdminAccess = async () => {
  console.log("🧪 Testing admin access...")
  
  try {
    // Test admin dashboard API
    const response = await fetch("/api/admin/dashboard")
    
    if (response.status === 401) {
      console.log("✅ Admin API correctly requires authentication")
      return true
    }
    
    if (response.status === 403) {
      console.log("⚠️  Admin API requires admin role (this is expected for non-admin users)")
      return true
    }
    
    if (response.ok) {
      const data = await response.json()
      console.log("✅ Admin API accessible, dashboard data received")
      return true
    }
    
    console.error("❌ Admin API test failed:", response.status)
    return false
  } catch (error) {
    console.error("❌ Admin API test error:", error)
    return false
  }
}

export const validateOrderData = (orderData: any) => {
  const requiredFields = [
    'orderNumber',
    'shippingFirstName',
    'shippingLastName',
    'shippingEmail',
    'shippingAddress',
    'shippingCity',
    'shippingState',
    'shippingZip',
    'billingFirstName',
    'billingLastName',
    'billingEmail',
    'billingAddress',
    'billingCity',
    'billingState',
    'billingZip'
  ]
  
  const missingFields = requiredFields.filter(field => !orderData[field])
  
  if (missingFields.length > 0) {
    console.error("❌ Order validation failed. Missing fields:", missingFields)
    return false
  }
  
  console.log("✅ Order data validation passed")
  return true
}

export const debugCartState = () => {
  if (typeof window !== 'undefined') {
    const cartData = localStorage.getItem('cart-storage')
    if (cartData) {
      const parsed = JSON.parse(cartData)
      console.log("🔍 Cart state debug:", parsed)
      return parsed
    } else {
      console.log("🔍 No cart data found in localStorage")
      return null
    }
  }
} 