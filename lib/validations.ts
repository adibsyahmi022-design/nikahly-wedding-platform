import { z } from "zod";

export const invitationBuilderSchema = z.object({
  groomName: z.string().min(2, "Nama pengantin lelaki diperlukan."),
  brideName: z.string().min(2, "Nama pengantin perempuan diperlukan."),
  weddingDate: z.string().min(1, "Tarikh perkahwinan diperlukan."),
  invitationTitle: z.string().min(2, "Tajuk jemputan diperlukan."),
  venueName: z.string().min(2, "Nama venue diperlukan."),
  venueAddress: z.string().min(2, "Alamat venue diperlukan."),
  googleMapsUrl: z.string().url("URL Google Maps tidak sah."),
  wazeUrl: z.string().url("URL Waze tidak sah."),
  music: z.string().optional(),
});

export const rsvpSchema = z.object({
  guestName: z.string().min(2, "Nama anda diperlukan."),
  attendance: z.enum(["Hadir", "Tidak Dapat Hadir"]),
  guestCount: z.number().min(1).max(10),
  dietaryRequirements: z.string().optional(),
  message: z.string().optional(),
});
