import { execFile } from "child_process";
import { NextRequest, NextResponse } from "next/server";

const DOMAIN = /^(?=.{1,253}$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

// Lets support staff look up a customer's DNS records.
export async function GET(request: NextRequest) {
  const domain = (request.nextUrl.searchParams.get("domain") ?? "").trim();
  if (!DOMAIN.test(domain)) {
    return NextResponse.json({ ok: false, error: "Invalid domain" }, { status: 400 });
  }
  return new Promise<NextResponse>((resolve) => {
    execFile("nslookup", ["--", domain], (error, stdout) => {
      resolve(NextResponse.json({ ok: !error, output: stdout }));
    });
  });
}
