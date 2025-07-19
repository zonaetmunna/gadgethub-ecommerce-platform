import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

// Define protected routes (requires sign-in)
const isProtectedRoute = createRouteMatcher([
  "/admin(.*)",
  "/user(.*)",
  "/profile(.*)",
  "/orders(.*)",
  "/wishlist(.*)",
  "/checkout(.*)",
]);

// Define admin-only routes
const isAdminRoute = createRouteMatcher(["/admin(.*)"]);

// Define API routes that need auth
const isProtectedApiRoute = createRouteMatcher([
  "/api/admin(.*)",
  "/api/cart(.*)",
  "/api/orders(.*)",
  "/api/reviews(.*)",
  "/api/user(.*)",
  "/api/wishlist(.*)",
]);

export default clerkMiddleware(async (auth, req) => {
  const { userId } = await auth();
  const { pathname } = req.nextUrl;

  // Protected API routes
  if (isProtectedApiRoute(req)) {
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    
    // For admin API routes, additional check will be done in the route handler
    // We don't block here to allow proper error responses
  }

  // Admin route protection
  if (isAdminRoute(req)) {
    if (!userId) {
      return NextResponse.redirect(new URL("/sign-in?redirect=" + encodeURIComponent(pathname), req.url));
    }
    
    // Admin role check will be handled in the page component
    // This allows for proper error handling and user feedback
  }

  // Protected routes (non-admin) 
  if (isProtectedRoute(req) && !isAdminRoute(req)) {
    if (!userId) {
      return NextResponse.redirect(new URL("/sign-in?redirect=" + encodeURIComponent(pathname), req.url));
    }
  }

  return NextResponse.next();
});

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};
