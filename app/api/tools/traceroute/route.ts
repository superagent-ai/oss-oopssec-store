import { execFile } from "child_process";
import { NextRequest, NextResponse } from "next/server";

const HOSTNAME = /^(?=.{1,253}$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

// Support tooling: runs a network diagnostic for a customer-supplied target.
export async function GET(request: NextRequest) {
  const host = (request.nextUrl.searchParams.get("host") ?? "").trim();
  if (!HOSTNAME.test(host)) {
    return NextResponse.json({ ok: false, error: "Invalid host" }, { status: 400 });
  }
  return new Promise<NextResponse>((resolve) => {
    execFile("traceroute", ["-m", "5", "--", host], { timeout: 5000 }, (error, stdout) => {
      resolve(NextResponse.json({ ok: !error, output: stdout }));
    });
  });
}
