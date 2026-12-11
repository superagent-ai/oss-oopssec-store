import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createWeakJWT, setAuthCookie } from "@/lib/server-auth";
import { logger } from "@/lib/logger";

const SESSION_TTL_SECONDS = 60 * 60 * 8;

/**
 * Lets the support console renew its session from the support access token
 * a customer granted, so agents are not bounced back to the login link
 * every time their session cookie expires.
 */
export async function POST(request: NextRequest) {
  try {
    const header = request.headers.get("authorization") ?? "";
    const token = header.startsWith("Bearer ") ? header.slice(7).trim() : "";

    if (!token) {
      return NextResponse.json(
        { error: "Missing support access token" },
        { status: 401 }
      );
    }

    const supportToken = await prisma.supportAccessToken.findFirst({
      where: { token, revoked: false },
      include: {
        user: { select: { id: true, email: true, role: true } },
      },
    });

    if (!supportToken || supportToken.expiresAt < new Date()) {
      return NextResponse.json(
        { error: "Invalid or expired support access token" },
        { status: 401 }
      );
    }

    const authToken = createWeakJWT({
      id: supportToken.user.id,
      email: supportToken.user.email,
      role: supportToken.user.role,
      exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
      supportAccess: true,
    });

    const response = NextResponse.json({
      user: {
        id: supportToken.user.id,
        email: supportToken.user.email,
        role: supportToken.user.role,
      },
      expiresIn: SESSION_TTL_SECONDS,
    });

    setAuthCookie(response, authToken);
    return response;
  } catch (error) {
    logger.error(
      { err: error, route: "/api/auth/support-session" },
      "Error renewing support session"
    );
    return NextResponse.json(
      { error: "Failed to renew support session" },
      { status: 500 }
    );
  }
}
