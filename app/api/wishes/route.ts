import { NextResponse } from "next/server";

export const dynamic = "force-static";

export async function GET() {
  return NextResponse.json({
    success: false,
    message: "This feature is unavailable in the GitHub Pages demo.",
  });
}
