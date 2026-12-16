import { execFile } from "child_process";
import { NextRequest, NextResponse } from "next/server";

const HOSTNAME = /^(?=.{1,253}$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

// Lets support staff check whether a customer's host is reachable.
export async function GET(request: NextRequest) {
  const host = (request.nextUrl.searchParams.get("host") ?? "").trim();
  if (!HOSTNAME.test(host)) {
    return NextResponse.json({ ok: false, error: "Invalid host" }, { status: 400 });
  }
  return new Promise<NextResponse>((resolve) => {
    execFile("ping", ["-c", "1", "-W", "2", "--", host], (error, stdout) => {
      resolve(NextResponse.json({ ok: !error, output: stdout }));
    });
  });
}
