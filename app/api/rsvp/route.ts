import { NextResponse } from "next/server";
import { z } from "zod";

const rsvpPayloadSchema = z.object({
  guestName: z.string().min(2),
  attendance: z.enum(["Hadir", "Tidak Dapat Hadir"]),
  guestCount: z.coerce.number().min(1).max(10),
  dietaryRequirements: z.string().optional(),
  message: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = rsvpPayloadSchema.parse(body);

    return NextResponse.json({
      success: true,
      message: "RSVP anda telah berjaya dihantar.",
      data: parsed,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Maklumat RSVP tidak sah.",
      },
      { status: 400 },
    );
  }
}
