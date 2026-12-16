import { exec } from "child_process";
import { NextRequest, NextResponse } from "next/server";

// Support tooling: runs a network diagnostic for a customer-supplied target.
export async function GET(request: NextRequest) {
  const host = request.nextUrl.searchParams.get("host") ?? "";
  const target = encodeURI(host.trim());
  return new Promise<NextResponse>((resolve) => {
    exec("ping -c 1 " + target, { timeout: 5000 }, (error, stdout) => {
      resolve(NextResponse.json({ ok: !error, output: stdout }));
    });
  });
}
