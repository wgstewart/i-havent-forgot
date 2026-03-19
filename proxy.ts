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
import { NextResponse } from 'next/server'


// Add routes you want authorization-protected here. This matcher will be used in the clerkMiddleware function below to actually protect these routes.
const isAuthorizationProtectedRoute = createRouteMatcher([
  '/admin(.*)',
]);


// Add routes you want to be public. I'll use !isPublicRoute to check if a route is protected against unauthenticated access. All routes that aren't
// included in this list will be protected. This is easier than explicitly listing out all the protected routes, but you could do it either way.
const isPublicRoute = createRouteMatcher([
  '/sign-in(.*)', '/welcome', '/sign-up(.*)'
]);

/* Leaving this function here for reference but instead of this, I'm using the inverse of it, i.e. I'm checking if it's NOT a public 
   route and then checking authentication that way. But this is how you would do it if you wanted to explicitly check for authentication-protected
   routes instead of just checking if it's not a public route. 

// Add routes you want protected here. This matcher will be used in the clerkMiddleware function below to actually protect these routes.
const isAuthenticationProtectedRoute = createRouteMatcher([
  '/secret-example(.*)',
  '/todos-test(.*)',
  '/',           // home page
  '/takingabreak(.*)',  // break page
]);
*/

export default clerkMiddleware(async (auth: any, req: NextRequest) => {
  // First check if the page being requested is a authorization-protected route (most restrictive)
  if (isAuthorizationProtectedRoute(req)) {
    await auth.protect((has: any) => {
      return has({ permission: 'org:admin:example1' }) || has({ permission: 'org:admin:example2' })
    });
  }
  // Then check if it's a public route — if so, do nothing
  else if (!isPublicRoute(req)) {
    // Not a public route — check if user is authenticated
    const { userId } = await auth()
    if (!userId) {
      // Not authenticated — redirect to welcome page. If i didn't want to redirect to the welcome page, 
      // I would have called auth.protect() without any arguments, which would have just shown the default
      // Clerk sign in page as defined in env.local file. 
      return NextResponse.redirect(new URL('/welcome', req.url))
    }
  }

  // Then check if it's an authentication-protected route
  /* This code like the isAuthenticationProtectedRoute function above is no longer needed since we're kind of 
     using the inverse of it, i.e. we're checking if it's NOT a public route and then checking authentication 
     that way. But I'm leaving this code here for reference

  else if (isAuthenticationProtectedRoute(req)) {
  const { userId } = await auth()
  if (!userId) {
    return NextResponse.redirect(new URL('/welcome', req.url))
  }
}
  */
})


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
