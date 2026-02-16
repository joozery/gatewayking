import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { decrypt } from '@/lib/auth';

export async function middleware(request: NextRequest) {
    const session = request.cookies.get('session')?.value;

    // Protect /dashboard routes
    if (request.nextUrl.pathname.startsWith('/dashboard')) {
        if (!session) {
            return NextResponse.redirect(new URL('/auth/login', request.url));
        }

        try {
            await decrypt(session);
            return NextResponse.next();
        } catch (error) {
            // Invalid session
            return NextResponse.redirect(new URL('/auth/login', request.url));
        }
    }

    // Redirect /auth routes if already logged in
    if (request.nextUrl.pathname.startsWith('/auth')) {
        if (session) {
            try {
                await decrypt(session);
                return NextResponse.redirect(new URL('/dashboard', request.url));
            } catch (error) {
                // Continue to auth page if session is invalid
            }
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/dashboard/:path*', '/auth/:path*'],
};
