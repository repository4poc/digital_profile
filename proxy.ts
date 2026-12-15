import {clerkMiddleware} from '@clerk/nextjs/server';
import type {NextRequest} from 'next/server';

export async function proxy(
  request: NextRequest,
  event: Parameters<ReturnType<typeof clerkMiddleware>>[1],
) {
  const middleware = clerkMiddleware();
  return middleware(request, event);
}

export const config = {
  matcher: [
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico)).*)',
    '/(api|trpc)(.*)',
  ],
};
