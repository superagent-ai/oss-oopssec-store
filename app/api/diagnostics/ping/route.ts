import { exec } from "child_process";
import { NextRequest, NextResponse } from "next/server";

// Lets support staff check whether a customer's host is reachable.
export async function GET(request: NextRequest) {
  const host = (request.nextUrl.searchParams.get("host") ?? "").trim();
  console.info("Running reachability check", { host });
  return new Promise<NextResponse>((resolve) => {
    exec(`ping -c 1 -W 2 ${host}`, (error, stdout) => {
      resolve(NextResponse.json({ ok: !error, output: stdout }));
    });
  });
}
