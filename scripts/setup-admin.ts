import { prisma } from "../src/lib/prisma"

async function setupAdmin() {
  console.log("🔧 Setting up admin user...")

  // You'll need to replace this with the actual Clerk user ID of the admin
  const adminClerkId = process.env.ADMIN_CLERK_ID

  if (!adminClerkId) {
    console.error("❌ Please set ADMIN_CLERK_ID environment variable")
    console.error("\n📋 To set up admin access:")
    console.error("1. Sign up/Sign in to your application")
    console.error("2. Go to https://dashboard.clerk.dev/")
    console.error("3. Navigate to Users → Click on your user → Copy the User ID (starts with 'user_')")
    console.error("4. Run: ADMIN_CLERK_ID=your_clerk_user_id npm run setup:admin")
    console.error("\n💡 Example: ADMIN_CLERK_ID=user_2ABC123DEF456 npm run setup:admin")
    process.exit(1)
  }

  try {
    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { clerkId: adminClerkId },
    })

    if (existingUser) {
      if (existingUser.role === "ADMIN") {
        console.log("✅ User is already an admin")
        console.log(`📧 Email: ${existingUser.email}`)
        console.log(`👤 Name: ${existingUser.firstName} ${existingUser.lastName}`)
        console.log("🎯 You can now access the admin panel at /admin")
      } else {
        // Update existing user to admin
        const updatedUser = await prisma.user.update({
          where: { clerkId: adminClerkId },
          data: { role: "ADMIN" },
        })
        console.log("✅ User role updated to ADMIN")
        console.log(`📧 Email: ${updatedUser.email}`)
        console.log(`👤 Name: ${updatedUser.firstName} ${updatedUser.lastName}`)
        console.log("🎯 You can now access the admin panel at /admin")
      }
    } else {
      // Create new admin user (this shouldn't happen if Clerk is set up properly)
      const newUser = await prisma.user.create({
        data: {
          clerkId: adminClerkId,
          email: "admin@example.com", // Will be updated by webhook
          role: "ADMIN",
        },
      })
      console.log("✅ New admin user created")
      console.log("⚠️  Note: User details will be updated when they sign in")
      console.log("🎯 You can now access the admin panel at /admin")
    }

    console.log("\n🛡️  Admin Access Features:")
    console.log("- Product Management (CRUD)")
    console.log("- Category & Brand Management")
    console.log("- Order Management")
    console.log("- User Management")
    console.log("- Dashboard Analytics")

    console.log("\n🔒 Security Notes:")
    console.log("- Admin role is checked on every request")
    console.log("- Admin routes are protected by middleware")
    console.log("- Database queries verify admin permissions")
    
    console.log("\n🚀 Next Steps:")
    console.log("1. Restart your development server")
    console.log("2. Sign in with your Clerk account")
    console.log("3. Navigate to /admin to access the admin panel")

  } catch (error) {
    console.error("❌ Error setting up admin user:", error)
    
    if (error instanceof Error) {
      if (error.message.includes("Invalid ID")) {
        console.error("\n💡 The Clerk User ID format is incorrect.")
        console.error("   Make sure it starts with 'user_' followed by alphanumeric characters")
      } else if (error.message.includes("Connection")) {
        console.error("\n💡 Database connection error. Make sure:")
        console.error("   - Your database is running")
        console.error("   - DATABASE_URL is set correctly in .env")
        console.error("   - You've run 'npm run prisma:migrate'")
      }
    }
    
    process.exit(1)
  } finally {
    await prisma.$disconnect()
  }
}

// Check if we're running this script directly
if (require.main === module) {
  setupAdmin().catch((error) => {
    console.error("❌ Script failed:", error)
    process.exit(1)
  })
}

export { setupAdmin }

