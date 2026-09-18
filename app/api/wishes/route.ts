import { NextResponse } from "next/server";
import { z } from "zod";

const wishPayloadSchema = z.object({
  guestName: z.string().min(2),
  message: z.string().min(2),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = wishPayloadSchema.parse(body);

    return NextResponse.json({
      success: true,
      message: "Doa dan ucapan anda telah diterima.",
      data: parsed,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Sila masukkan nama dan ucapan yang sah.",
      },
      { status: 400 },
    );
  }
}
