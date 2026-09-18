import { NextResponse } from "next/server";
import { z } from "zod";

const publishSchema = z.object({
  groomName: z.string().min(2),
  brideName: z.string().min(2),
  slug: z.string().min(3),
  title: z.string().min(2),
  venueName: z.string().min(2),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = publishSchema.parse(body);
    return NextResponse.json({
      success: true,
      message: "Your invitation is live ♡",
      url: `https://nikahly.my/invite/${parsed.slug}`,
      invitation: parsed,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Sila lengkapkan maklumat yang diperlukan sebelum menerbitkan jemputan.",
      },
      { status: 400 },
    );
  }
}
