import { readFile } from "fs/promises";
import path from "path";
import { NextRequest, NextResponse } from "next/server";

// Support tooling: returns a log file so support can debug customer issues.
export async function GET(request: NextRequest) {
  const name = request.nextUrl.searchParams.get("file") ?? "app.log";
  const contents = await readFile(path.join(process.cwd(), "logs", name.trim()), "utf8");
  return new NextResponse(contents, { headers: { "content-type": "text/plain" } });
}
