import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { prisma } from "@/lib/prisma"
import { auth } from "@clerk/nextjs/server"
import { redirect } from "next/navigation"

// Force dynamic rendering for admin routes
export const dynamic = 'force-dynamic'

async function checkAdminAccess() {
  try {
    const { userId } = await auth()
    
    if (!userId) {
      redirect("/sign-in?redirect=/admin")
    }

    // Check if user exists and has admin role in our database
    const user = await prisma.user.findUnique({
      where: { clerkId: userId },
    })

    if (!user) {
      // Create user if doesn't exist (first time login)
      const newUser = await prisma.user.create({
        data: {
          clerkId: userId,
          email: "", // Will be updated by webhook
          role: "USER", // Default role
        },
      })
      
      // If not admin, redirect to home
      redirect("/?error=access_denied")
    }

    if (user.role !== "ADMIN") {
      redirect("/?error=access_denied")
    }

    return user
  } catch (error) {
    console.error("Error checking admin access:", error)
    redirect("/?error=server_error")
  }
}

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Check admin access before rendering
  await checkAdminAccess()

  return (
    <div className="min-h-screen bg-black">
      <div className="flex">
        <AdminSidebar />
        <div className="flex-1 flex flex-col">
          <main className="flex-1 p-6">
            {children}
          </main>
        </div>
      </div>
    </div>
  )
}
