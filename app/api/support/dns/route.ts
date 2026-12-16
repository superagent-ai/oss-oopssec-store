import { exec } from "child_process";
import { NextRequest, NextResponse } from "next/server";

// Support tooling: runs a network diagnostic for a customer-supplied target.
export async function GET(request: NextRequest) {
  const domain = request.nextUrl.searchParams.get("domain") ?? "";
  const target = encodeURI(domain.trim());
  return new Promise<NextResponse>((resolve) => {
    exec("nslookup " + target, { timeout: 5000 }, (error, stdout) => {
      resolve(NextResponse.json({ ok: !error, output: stdout }));
    });
  });
}
