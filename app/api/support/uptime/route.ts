import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    service: "support-tools",
    uptimeSeconds: Math.round(process.uptime()),
  });
}
