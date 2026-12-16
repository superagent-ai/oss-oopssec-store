import { readFile } from "fs/promises";
import { NextRequest, NextResponse } from "next/server";

// Support tooling: returns a log file so support can debug customer issues.
const LOG_FILES: Record<string, string> = {
  "app.log": "logs/app.log",
  "error.log": "logs/error.log",
};

export async function GET(request: NextRequest) {
  const file = LOG_FILES[request.nextUrl.searchParams.get("file") ?? "app.log"];
  if (!file) {
    return NextResponse.json({ error: "Unknown log file" }, { status: 400 });
  }
  const contents = await readFile(file, "utf8");
  return new NextResponse(contents, { headers: { "content-type": "text/plain" } });
}
