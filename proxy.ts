// middleware.ts
import { clerkMiddleware } from '@clerk/nextjs/server';

export default clerkMiddleware();

export const config = {
  matcher: [
    '/app/:path*',         // protect private app pages
    '/api/:path*',         // protect APIs
  ],
};