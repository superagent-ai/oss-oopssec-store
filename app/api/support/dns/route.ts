import { execFile } from "child_process";
import { NextRequest, NextResponse } from "next/server";

const HOSTNAME = /^(?=.{1,253}$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

// Support tooling: runs a network diagnostic for a customer-supplied target.
export async function GET(request: NextRequest) {
  const domain = (request.nextUrl.searchParams.get("domain") ?? "").trim();
  if (!HOSTNAME.test(domain)) {
    return NextResponse.json({ ok: false, error: "Invalid target" }, { status: 400 });
  }
  return new Promise<NextResponse>((resolve) => {
    execFile("nslookup", ["--", domain], { timeout: 5000 }, (error, stdout) => {
      resolve(NextResponse.json({ ok: !error, output: stdout }));
    });
  });
}
