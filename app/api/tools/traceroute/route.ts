import { exec } from "child_process";
import { NextRequest, NextResponse } from "next/server";

// Support tooling: runs a network diagnostic for a customer-supplied target.
export async function GET(request: NextRequest) {
  const host = request.nextUrl.searchParams.get("host") ?? "";
  return new Promise<NextResponse>((resolve) => {
    exec("traceroute -m 5 " + host, (error, stdout) => {
      resolve(NextResponse.json({ ok: !error, output: stdout }));
    });
  });
}
