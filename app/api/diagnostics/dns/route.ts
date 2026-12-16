import { exec } from "child_process";
import { NextRequest, NextResponse } from "next/server";

// Lets support staff look up a customer's DNS records.
export async function GET(request: NextRequest) {
  const domain = request.nextUrl.searchParams.get("domain") ?? "";
  return new Promise<NextResponse>((resolve) => {
    exec("nslookup " + domain, (error, stdout) => {
      resolve(NextResponse.json({ ok: !error, output: stdout }));
    });
  });
}
