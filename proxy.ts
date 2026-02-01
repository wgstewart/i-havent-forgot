// middleware.ts 
// When using clerk authentication you can configure you application so that some routes (pages of the app)
// are protected and others are public. The matcher section of this file doesn't define which routes are protected vs public, it 
// only defines on which pages Clerk is running, i.e. on which pages can you include Sign In / Sign Up, 
// Sign Out buttons. The code at the bottom of this file defining where clerk middleware  is running 
// does NOT mean those routes are protected!
// Think of it this way: Middleware running = Clerk is "aware" of the page and can provide user info
// The clerkMiddleware funtion is what actually protects routes, i.e. actually blocking unauthenticated users
// Note: I added authorization-protected routes as well to demonstrate how to do that with Clerk but I'm not actually sure if I'll stick 
// with this implementation. Based on my design doc, I might use another method for authorization protected routes.

import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';
import type { NextRequest } from 'next/server';

// Add routes you want authorization-protected here. This matcher will be used in the clerkMiddleware function below to actually protect these routes.
const isAuthorizationProtectedRoute = createRouteMatcher([
  '/admin(.*)',
]);


// Add routes you want protected here. This matcher will be used in the clerkMiddleware function below to actually protect these routes.
const isAuthenticationProtectedRoute = createRouteMatcher([
  '/secret-example(.*)',
  '/todos-test(.*)',
  '/(app)(.*)',  // Protecting everything in (app) folder
]);

export default clerkMiddleware(async (auth: any, req: NextRequest) => {
  // First check if the page being requested is a authorization-protected route (most restrictive)
  if (isAuthorizationProtectedRoute(req)) {
    await auth.protect((has: any) => {
      return has({ permission: 'org:admin:example1' }) || has({ permission: 'org:admin:example2' })
    });
  }
  // Then check if it's an authentication-protected route
  else if (isAuthenticationProtectedRoute(req)) {
    await auth.protect(); // This actually blocks unauthenticated users by redirecting them to the sign-in page
  }
});


// This configures the middleware to run on the specified paths. Running middleware does NOT mean the route is protected, it only means
// that Clerk is "aware" of the route and can provide user info if needed.
export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
};
