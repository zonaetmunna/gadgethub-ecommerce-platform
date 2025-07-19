-- Create tables and seed data for GadgetHub e-commerce store

-- First, let's create some sample categories
INSERT INTO "Category" (id, name, slug, description, "imageUrl", "isActive", "sortOrder", "createdAt", "updatedAt") VALUES
('cat1', 'Headphones & Audio', 'headphones-audio', 'Premium headphones, earbuds, and audio accessories', '/placeholder.svg?height=200&width=200', true, 1, NOW(), NOW()),
('cat2', 'Chargers & Cables', 'chargers-cables', 'Fast chargers, wireless chargers, and premium cables', '/placeholder.svg?height=200&width=200', true, 2, NOW(), NOW()),
('cat3', 'Phone Cases & Protection', 'phone-cases', 'Protective cases and screen protectors for all devices', '/placeholder.svg?height=200&width=200', true, 3, NOW(), NOW()),
('cat4', 'Smart Accessories', 'smart-accessories', 'Smart watches, fitness trackers, and wearables', '/placeholder.svg?height=200&width=200', true, 4, NOW(), NOW()),
('cat5', 'LED Lights & Decor', 'led-lights', 'RGB LED strips, smart bulbs, and decorative lighting', '/placeholder.svg?height=200&width=200', true, 5, NOW(), NOW()),
('cat6', 'Mini Printers', 'mini-printers', 'Portable thermal printers and photo printers', '/placeholder.svg?height=200&width=200', true, 6, NOW(), NOW());

-- Create sample brands
INSERT INTO "Brand" (id, name, slug, "logoUrl", "isActive", "sortOrder", "createdAt", "updatedAt") VALUES
('brand1', 'TechPro', 'techpro', '/placeholder.svg?height=100&width=100', true, 1, NOW(), NOW()),
('brand2', 'GadgetMax', 'gadgetmax', '/placeholder.svg?height=100&width=100', true, 2, NOW(), NOW()),
('brand3', 'PowerCore', 'powercore', '/placeholder.svg?height=100&width=100', true, 3, NOW(), NOW()),
('brand4', 'SoundWave', 'soundwave', '/placeholder.svg?height=100&width=100', true, 4, NOW(), NOW()),
('brand5', 'LightSync', 'lightsync', '/placeholder.svg?height=100&width=100', true, 5, NOW(), NOW()),
('brand6', 'PrintMini', 'printmini', '/placeholder.svg?height=100&width=100', true, 6, NOW(), NOW()),
('brand7', 'FlexGuard', 'flexguard', '/placeholder.svg?height=100&width=100', true, 7, NOW(), NOW()),
('brand8', 'SmartLink', 'smartlink', '/placeholder.svg?height=100&width=100', true, 8, NOW(), NOW());

-- Create sample products
INSERT INTO "Product" (id, name, slug, description, price, "comparePrice", sku, stock, "categoryId", "brandId", "isActive", "isFeatured", weight, dimensions, warranty, "createdAt", "updatedAt") VALUES
-- Headphones & Audio
('prod1', 'Wireless Bluetooth Headphones Pro', 'wireless-bluetooth-headphones-pro', 'Premium wireless headphones with active noise cancellation, 30-hour battery life, and crystal-clear audio quality. Perfect for music lovers and professionals.', 129.99, 179.99, 'WBH-PRO-001', 50, 'cat1', 'brand4', true, true, 0.35, '20 x 18 x 8 cm', '2 years manufacturer warranty', NOW(), NOW()),
('prod2', 'True Wireless Earbuds Elite', 'true-wireless-earbuds-elite', 'Ultra-compact true wireless earbuds with premium sound quality, IPX7 water resistance, and 24-hour total battery life with charging case.', 89.99, 119.99, 'TWE-ELT-002', 75, 'cat1', 'brand4', true, true, 0.08, '6 x 4 x 3 cm', '1 year manufacturer warranty', NOW(), NOW()),
('prod3', 'Gaming Headset RGB', 'gaming-headset-rgb', 'Professional gaming headset with 7.1 surround sound, RGB lighting, noise-canceling microphone, and comfortable over-ear design.', 79.99, 99.99, 'GHS-RGB-003', 30, 'cat1', 'brand1', true, false, 0.42, '22 x 20 x 10 cm', '1 year manufacturer warranty', NOW(), NOW()),

-- Chargers & Cables
('prod4', 'Fast Wireless Charger 15W', 'fast-wireless-charger-15w', '15W fast wireless charging pad compatible with all Qi-enabled devices. Includes LED indicator and foreign object detection for safe charging.', 34.99, 49.99, 'FWC-15W-004', 100, 'cat2', 'brand3', true, true, 0.25, '10 x 10 x 1.5 cm', '18 months manufacturer warranty', NOW(), NOW()),
('prod5', 'USB-C to Lightning Cable 2m', 'usb-c-lightning-cable-2m', 'Premium braided USB-C to Lightning cable with fast charging support up to 20W. Durable construction with reinforced connectors.', 24.99, 34.99, 'UCL-2M-005', 200, 'cat2', 'brand3', true, false, 0.12, '200 x 3 x 1 cm', '2 years manufacturer warranty', NOW(), NOW()),
('prod6', '65W GaN Charger Multi-Port', '65w-gan-charger-multi-port', 'Compact 65W GaN charger with 3 USB-C ports and 1 USB-A port. Perfect for charging laptops, phones, and tablets simultaneously.', 59.99, 79.99, 'GAN-65W-006', 45, 'cat2', 'brand3', true, true, 0.18, '7 x 7 x 3 cm', '2 years manufacturer warranty', NOW(), NOW()),

-- Phone Cases & Protection
('prod7', 'Magnetic MagSafe Case Clear', 'magnetic-magsafe-case-clear', 'Crystal clear case with built-in MagSafe compatibility. Drop protection up to 3 meters with raised edges for camera and screen protection.', 29.99, 39.99, 'MMC-CLR-007', 80, 'cat3', 'brand7', true, false, 0.05, '16 x 8 x 1 cm', '1 year manufacturer warranty', NOW(), NOW()),
('prod8', 'Rugged Armor Case Black', 'rugged-armor-case-black', 'Military-grade protection with shock absorption, dust resistance, and precise cutouts. Perfect for outdoor activities and heavy use.', 39.99, 54.99, 'RAC-BLK-008', 60, 'cat3', 'brand7', true, true, 0.08, '17 x 9 x 1.5 cm', '2 years manufacturer warranty', NOW(), NOW()),

-- Smart Accessories
('prod9', 'Fitness Tracker Pro', 'fitness-tracker-pro', 'Advanced fitness tracker with heart rate monitoring, GPS, sleep tracking, and 14-day battery life. Water resistant up to 50 meters.', 149.99, 199.99, 'FTP-PRO-009', 35, 'cat4', 'brand8', true, true, 0.03, '4 x 2 x 1 cm', '1 year manufacturer warranty', NOW(), NOW()),
('prod10', 'Smart Watch Series X', 'smart-watch-series-x', 'Premium smartwatch with AMOLED display, health monitoring, GPS, and smartphone integration. Compatible with iOS and Android.', 299.99, 399.99, 'SWX-SER-010', 25, 'cat4', 'brand8', true, true, 0.06, '4.5 x 4 x 1.2 cm', '2 years manufacturer warranty', NOW(), NOW()),

-- LED Lights & Decor
('prod11', 'RGB LED Strip 5m Smart', 'rgb-led-strip-5m-smart', '5-meter RGB LED strip with smartphone app control, music sync, and 16 million colors. Easy installation with adhesive backing.', 49.99, 69.99, 'RLS-5M-011', 90, 'cat5', 'brand5', true, true, 0.3, '500 x 1 x 0.3 cm', '2 years manufacturer warranty', NOW(), NOW()),
('prod12', 'Smart Bulb E27 Color', 'smart-bulb-e27-color', 'WiFi-enabled smart bulb with 16 million colors, dimming, scheduling, and voice control compatibility. Energy efficient LED technology.', 19.99, 29.99, 'SBE-COL-012', 150, 'cat5', 'brand5', true, false, 0.08, '6 x 6 x 11 cm', '3 years manufacturer warranty', NOW(), NOW()),

-- Mini Printers
('prod13', 'Thermal Photo Printer Mini', 'thermal-photo-printer-mini', 'Portable thermal printer for instant photos. Bluetooth connectivity, rechargeable battery, and compatible with smartphones and tablets.', 89.99, 119.99, 'TPP-MIN-013', 20, 'cat6', 'brand6', true, true, 0.4, '12 x 8 x 4 cm', '1 year manufacturer warranty', NOW(), NOW()),
('prod14', 'Label Printer Bluetooth', 'label-printer-bluetooth', 'Compact label printer with Bluetooth connectivity. Perfect for organizing, shipping labels, and small business needs. Includes starter label roll.', 69.99, 89.99, 'LPB-BLU-014', 40, 'cat6', 'brand6', true, false, 0.35, '11 x 7 x 5 cm', '18 months manufacturer warranty', NOW(), NOW());

-- Create product images
INSERT INTO "ProductImage" (id, "productId", url, alt, "sortOrder", "createdAt", "updatedAt") VALUES
-- Product 1 images
('img1', 'prod1', '/placeholder.svg?height=400&width=400', 'Wireless Bluetooth Headphones Pro - Main View', 1, NOW(), NOW()),
('img2', 'prod1', '/placeholder.svg?height=400&width=400', 'Wireless Bluetooth Headphones Pro - Side View', 2, NOW(), NOW()),
('img3', 'prod1', '/placeholder.svg?height=400&width=400', 'Wireless Bluetooth Headphones Pro - Folded', 3, NOW(), NOW()),

-- Product 2 images
('img4', 'prod2', '/placeholder.svg?height=400&width=400', 'True Wireless Earbuds Elite - Case Open', 1, NOW(), NOW()),
('img5', 'prod2', '/placeholder.svg?height=400&width=400', 'True Wireless Earbuds Elite - Earbuds', 2, NOW(), NOW()),

-- Product 3 images
('img6', 'prod3', '/placeholder.svg?height=400&width=400', 'Gaming Headset RGB - Main View', 1, NOW(), NOW()),
('img7', 'prod3', '/placeholder.svg?height=400&width=400', 'Gaming Headset RGB - RGB Lighting', 2, NOW(), NOW()),

-- Product 4 images
('img8', 'prod4', '/placeholder.svg?height=400&width=400', 'Fast Wireless Charger 15W - Top View', 1, NOW(), NOW()),
('img9', 'prod4', '/placeholder.svg?height=400&width=400', 'Fast Wireless Charger 15W - Charging Phone', 2, NOW(), NOW()),

-- Product 5 images
('img10', 'prod5', '/placeholder.svg?height=400&width=400', 'USB-C to Lightning Cable 2m - Coiled', 1, NOW(), NOW()),
('img11', 'prod5', '/placeholder.svg?height=400&width=400', 'USB-C to Lightning Cable 2m - Connectors', 2, NOW(), NOW()),

-- Product 6 images
('img12', 'prod6', '/placeholder.svg?height=400&width=400', '65W GaN Charger Multi-Port - Front View', 1, NOW(), NOW()),
('img13', 'prod6', '/placeholder.svg?height=400&width=400', '65W GaN Charger Multi-Port - All Ports', 2, NOW(), NOW()),

-- Product 7 images
('img14', 'prod7', '/placeholder.svg?height=400&width=400', 'Magnetic MagSafe Case Clear - Back View', 1, NOW(), NOW()),
('img15', 'prod7', '/placeholder.svg?height=400&width=400', 'Magnetic MagSafe Case Clear - On Phone', 2, NOW(), NOW()),

-- Product 8 images
('img16', 'prod8', '/placeholder.svg?height=400&width=400', 'Rugged Armor Case Black - Back View', 1, NOW(), NOW()),
('img17', 'prod8', '/placeholder.svg?height=400&width=400', 'Rugged Armor Case Black - Corner Protection', 2, NOW(), NOW()),

-- Product 9 images
('img18', 'prod9', '/placeholder.svg?height=400&width=400', 'Fitness Tracker Pro - Display On', 1, NOW(), NOW()),
('img19', 'prod9', '/placeholder.svg?height=400&width=400', 'Fitness Tracker Pro - On Wrist', 2, NOW(), NOW()),

-- Product 10 images
('img20', 'prod10', '/placeholder.svg?height=400&width=400', 'Smart Watch Series X - Watch Face', 1, NOW(), NOW()),
('img21', 'prod10', '/placeholder.svg?height=400&width=400', 'Smart Watch Series X - Side View', 2, NOW(), NOW()),

-- Product 11 images
('img22', 'prod11', '/placeholder.svg?height=400&width=400', 'RGB LED Strip 5m Smart - Installed', 1, NOW(), NOW()),
('img23', 'prod11', '/placeholder.svg?height=400&width=400', 'RGB LED Strip 5m Smart - Color Options', 2, NOW(), NOW()),

-- Product 12 images
('img24', 'prod12', '/placeholder.svg?height=400&width=400', 'Smart Bulb E27 Color - White Light', 1, NOW(), NOW()),
('img25', 'prod12', '/placeholder.svg?height=400&width=400', 'Smart Bulb E27 Color - Color Changing', 2, NOW(), NOW()),

-- Product 13 images
('img26', 'prod13', '/placeholder.svg?height=400&width=400', 'Thermal Photo Printer Mini - Printing', 1, NOW(), NOW()),
('img27', 'prod13', '/placeholder.svg?height=400&width=400', 'Thermal Photo Printer Mini - Sample Photos', 2, NOW(), NOW()),

-- Product 14 images
('img28', 'prod14', '/placeholder.svg?height=400&width=400', 'Label Printer Bluetooth - Printing Label', 1, NOW(), NOW()),
('img29', 'prod14', '/placeholder.svg?height=400&width=400', 'Label Printer Bluetooth - Sample Labels', 2, NOW(), NOW());

-- Create sample users (these would normally be created by Clerk)
INSERT INTO "User" (id, "clerkId", email, "firstName", "lastName", role, "createdAt", "updatedAt") VALUES
('user1', 'clerk_admin_123', 'admin@gadgethub.com', 'Admin', 'User', 'ADMIN', NOW(), NOW()),
('user2', 'clerk_customer_456', 'customer@example.com', 'John', 'Doe', 'CUSTOMER', NOW(), NOW()),
('user3', 'clerk_customer_789', 'jane@example.com', 'Jane', 'Smith', 'CUSTOMER', NOW(), NOW());

-- Create sample reviews
INSERT INTO "Review" (id, "productId", "userId", rating, comment, "isVerified", "createdAt", "updatedAt") VALUES
('rev1', 'prod1', 'user2', 5, 'Amazing sound quality and comfort! The noise cancellation works perfectly. Highly recommended for anyone looking for premium headphones.', true, NOW(), NOW()),
('rev2', 'prod1', 'user3', 4, 'Great headphones overall. Battery life is excellent and they are very comfortable for long listening sessions. Only minor complaint is they can feel a bit heavy after several hours.', true, NOW(), NOW()),
('rev3', 'prod2', 'user2', 5, 'Perfect earbuds for daily use. Great sound, comfortable fit, and the case is very compact. Love the quick charging feature.', true, NOW(), NOW()),
('rev4', 'prod4', 'user3', 5, 'Fast charging works great with my phone. The LED indicator is helpful and the build quality feels premium.', true, NOW(), NOW()),
('rev5', 'prod6', 'user2', 5, 'This charger is a game changer! Can charge my laptop, phone, and tablet all at once. Very compact for the power it provides.', true, NOW(), NOW()),
('rev6', 'prod8', 'user3', 4, 'Excellent protection for my phone. Survived several drops without any damage. The case adds some bulk but worth it for the protection.', true, NOW(), NOW()),
('rev7', 'prod9', 'user2', 5, 'Accurate fitness tracking and great battery life. The sleep tracking feature has been very helpful for improving my sleep habits.', true, NOW(), NOW()),
('rev8', 'prod11', 'user3', 5, 'Easy to install and the app works perfectly. So many color options and effects. Really transforms the ambiance of any room.', true, NOW(), NOW());

-- Create sample orders
INSERT INTO "Order" (id, "orderNumber", "userId", status, total, "shippingAddress", "billingAddress", "paymentMethod", "createdAt", "updatedAt") VALUES
('order1', 'GH-2024-001', 'user2', 'DELIVERED', 219.98, '{"street":"123 Main St","city":"New York","state":"NY","zipCode":"10001","country":"USA"}', '{"street":"123 Main St","city":"New York","state":"NY","zipCode":"10001","country":"USA"}', 'CREDIT_CARD', NOW() - INTERVAL '5 days', NOW() - INTERVAL '2 days'),
('order2', 'GH-2024-002', 'user3', 'SHIPPED', 149.99, '{"street":"456 Oak Ave","city":"Los Angeles","state":"CA","zipCode":"90210","country":"USA"}', '{"street":"456 Oak Ave","city":"Los Angeles","state":"CA","zipCode":"90210","country":"USA"}', 'PAYPAL', NOW() - INTERVAL '3 days', NOW() - INTERVAL '1 day'),
('order3', 'GH-2024-003', 'user2', 'PROCESSING', 89.99, '{"street":"123 Main St","city":"New York","state":"NY","zipCode":"10001","country":"USA"}', '{"street":"123 Main St","city":"New York","state":"NY","zipCode":"10001","country":"USA"}', 'CREDIT_CARD', NOW() - INTERVAL '1 day', NOW());

-- Create order items
INSERT INTO "OrderItem" (id, "orderId", "productId", quantity, price, "createdAt", "updatedAt") VALUES
('oi1', 'order1', 'prod1', 1, 129.99, NOW() - INTERVAL '5 days', NOW() - INTERVAL '5 days'),
('oi2', 'order1', 'prod2', 1, 89.99, NOW() - INTERVAL '5 days', NOW() - INTERVAL '5 days'),
('oi3', 'order2', 'prod9', 1, 149.99, NOW() - INTERVAL '3 days', NOW() - INTERVAL '3 days'),
('oi4', 'order3', 'prod2', 1, 89.99, NOW() - INTERVAL '1 day', NOW() - INTERVAL '1 day');
