// middleware.ts (at root or /src)
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * FIX: The function MUST be named 'middleware' if the file is middleware.ts
 * or named 'proxy' if the file is proxy.ts
 */
export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 1. Redirect image-like product URLs to clean URLs
  if (pathname.startsWith('/product/') && pathname.match(/\.(jpg|jpeg|png|gif|webp)$/i)) {
    const cleanPath = pathname.replace(/\.(jpg|jpeg|png|gif|webp)$/i, '');
    return NextResponse.redirect(new URL(cleanPath, request.url));
  }

  // 2. Dashboard Protection
  if (pathname.startsWith('/dashboard')) {
    const authToken = request.cookies.get('admin_token')?.value;
    if (!authToken) {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('from', pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  // 3. Checkout Flow Protection
  if (pathname.startsWith('/checkout')) {
    const cartCookie = request.cookies.get('cart_items')?.value;
    try {
      if (!cartCookie || JSON.parse(cartCookie).length === 0) {
        return NextResponse.redirect(new URL('/cart', request.url));
      }
    } catch {
      return NextResponse.redirect(new URL('/cart', request.url));
    }
  }

  return NextResponse.next();
}

// Ensure the matcher is exported as 'config'
export const config = {
  matcher: [
    '/product/:path*',
    '/dashboard/:path*',
    '/checkout/:path*',
  ],
};
