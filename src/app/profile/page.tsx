import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { prisma } from "@/lib/prisma"
import { auth, currentUser } from "@clerk/nextjs/server"
import { Calendar, Mail, ShieldCheck, User } from "lucide-react"
import Image from "next/image"
import { redirect } from "next/navigation"

async function getUserProfile() {
  const { userId } = await auth()
  
  if (!userId) {
    redirect("/sign-in?redirect=/profile")
  }

  const clerkUser = await currentUser()
  
  // Get or create user in our database
  let dbUser = await prisma.user.findUnique({
    where: { clerkId: userId },
  })

  if (!dbUser) {
    dbUser = await prisma.user.create({
      data: {
        clerkId: userId,
        email: clerkUser?.emailAddresses[0]?.emailAddress || "",
        firstName: clerkUser?.firstName,
        lastName: clerkUser?.lastName,
        imageUrl: clerkUser?.imageUrl,
        role: "USER",
      },
    })
  }

  return { clerkUser, dbUser }
}

export default async function ProfilePage() {
  const { clerkUser, dbUser } = await getUserProfile()

  return (
    <>
      <main className="min-h-screen bg-black py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Page Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-white mb-2">My Profile</h1>
              <p className="text-neutral-400">Manage your account information and preferences</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Profile Info Card */}
              <div className="lg:col-span-2">
                <Card className="bg-neutral-900 border-neutral-800">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center gap-2">
                      <User className="h-5 w-5" />
                      Personal Information
                    </CardTitle>
                    <CardDescription className="text-neutral-400">
                      Your account details and contact information
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Profile Picture */}
                    <div className="flex items-center space-x-4">
                      <div className="w-20 h-20 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center">
                        {clerkUser?.imageUrl ? (
                          <Image
                            src={clerkUser.imageUrl}
                            alt="Profile"
                            width={80}
                            height={80}
                            className="w-20 h-20 rounded-full object-cover"
                          />
                        ) : (
                          <User className="h-10 w-10 text-white" />
                        )}
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-white">
                          {clerkUser?.firstName} {clerkUser?.lastName}
                        </h3>
                        <p className="text-neutral-400">
                          {clerkUser?.emailAddresses[0]?.emailAddress}
                        </p>
                      </div>
                    </div>

                    {/* Profile Details */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-neutral-300">First Name</label>
                        <p className="text-white mt-1">{clerkUser?.firstName || "Not provided"}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-neutral-300">Last Name</label>
                        <p className="text-white mt-1">{clerkUser?.lastName || "Not provided"}</p>
                      </div>
                      <div className="md:col-span-2">
                        <label className="text-sm font-medium text-neutral-300">Email Address</label>
                        <p className="text-white mt-1 flex items-center gap-2">
                          <Mail className="h-4 w-4" />
                          {clerkUser?.emailAddresses[0]?.emailAddress}
                        </p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-neutral-300">Member Since</label>
                        <p className="text-white mt-1 flex items-center gap-2">
                          <Calendar className="h-4 w-4" />
                          {dbUser.createdAt.toLocaleDateString()}
                        </p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-neutral-300">Account Type</label>
                        <div className="mt-1">
                          <Badge 
                            variant={dbUser.role === "ADMIN" ? "default" : "secondary"}
                            className={dbUser.role === "ADMIN" ? "bg-blue-600" : "bg-neutral-700"}
                          >
                            <ShieldCheck className="h-3 w-3 mr-1" />
                            {dbUser.role}
                          </Badge>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-4 pt-4">
                      <Button className="bg-blue-600 hover:bg-blue-700">
                        Edit Profile
                      </Button>
                      <Button variant="outline" className="border-neutral-700 text-neutral-300">
                        Change Password
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Quick Stats Sidebar */}
              <div className="space-y-6">
                {/* Account Summary */}
                <Card className="bg-neutral-900 border-neutral-800">
                  <CardHeader>
                    <CardTitle className="text-white text-lg">Account Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-neutral-400">Total Orders</span>
                      <span className="text-white font-semibold">0</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-neutral-400">Wishlist Items</span>
                      <span className="text-white font-semibold">0</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-neutral-400">Reviews Written</span>
                      <span className="text-white font-semibold">0</span>
                    </div>
                  </CardContent>
                </Card>

                {/* Quick Actions */}
                <Card className="bg-neutral-900 border-neutral-800">
                  <CardHeader>
                    <CardTitle className="text-white text-lg">Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <Button variant="ghost" className="w-full justify-start text-neutral-300 hover:text-white">
                      View Orders
                    </Button>
                    <Button variant="ghost" className="w-full justify-start text-neutral-300 hover:text-white">
                      Manage Wishlist
                    </Button>
                    <Button variant="ghost" className="w-full justify-start text-neutral-300 hover:text-white">
                      Account Settings
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  )
} 