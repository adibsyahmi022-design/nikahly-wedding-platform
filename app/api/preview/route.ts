import { NextResponse } from "next/server";

export const dynamic = "force-static";

export async function GET() {
  return NextResponse.json({
    success: true,
    message: "Preview endpoint ready",
    demoInvitation: {
      slug: "aiman-farah",
      couple: "Aiman & Farah",
      date: "08 Mei 2027",
      title: "Jemputan Majlis Perkahwinan",
    },
  });
}
