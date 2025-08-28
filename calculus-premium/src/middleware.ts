import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  // Placeholder for premium gating routes later
  return NextResponse.next();
}

export const config = {
  matcher: [
    // Add protected routes here later
  ],
};

