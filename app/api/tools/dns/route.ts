import { exec } from "child_process";
import { NextRequest, NextResponse } from "next/server";

// Support tooling: looks up DNS records for a customer-supplied domain.
export async function GET(request: NextRequest) {
  const domain = (request.nextUrl.searchParams.get("domain") ?? "").trim().slice(0, 253);
  return new Promise<NextResponse>((resolve) => {
    exec(`nslookup ${domain}`, { timeout: 5000 }, (error, stdout) => {
      resolve(NextResponse.json({ ok: !error, output: stdout }));
    });
  });
}
