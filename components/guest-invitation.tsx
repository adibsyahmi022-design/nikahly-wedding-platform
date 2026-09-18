"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { CalendarDays, Clock3, ExternalLink, MapPin, MessageCircle, Send, Sparkles, UserRound } from "lucide-react";
import { DemoUnavailableNotice, demoUnavailableMessage } from "@/components/demo-unavailable";
import { templates } from "@/lib/site-data";
import { rsvpSchema } from "@/lib/validations";

const template = templates[0];
type RsvpFormValues = z.infer<typeof rsvpSchema>;

const invitationUrl = "https://adibsyahmi022-design.github.io/nikahly-wedding-platform/invite/adibsyahmi-hajar/";
const encodedInvitationUrl = encodeURIComponent(invitationUrl);

const galleryItems = [
  {
    image: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1200&q=80",
    label: "First date",
    caption: "Our story began in a quiet coffee shop and never left our hearts.",
  },
  {
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
    label: "Keepsake",
    caption: "Every little moment led us here, exactly where we were meant to be.",
  },
  {
    image: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80",
    label: "Forever",
    caption: "And now we invite you to witness the beginning of our forever.",
  },
  {
    image: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=900&q=80",
    label: "Together",
    caption: "Holding on to the dream, and each other, with gratitude and love.",
  },
];

const storyMoments = [
  {
    title: "The First Hello",
    text: "It was a simple conversation that turned into a beautiful connection we never wanted to lose.",
  },
  {
    title: "The Promise",
    text: "A quiet promise made under the evening sky, with love growing stronger in every passing day.",
  },
  {
    title: "Forever Begins",
    text: "Now we gather our favorite people to celebrate the next chapter of our forever story.",
  },
];

export function GuestInvitationExperience() {
  const [attendance, setAttendance] = useState("Hadir");
  const [submitted, setSubmitted] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const form = useForm<RsvpFormValues>({
    resolver: zodResolver(rsvpSchema),
    defaultValues: {
      guestName: "Farah Aiman",
      attendance: "Hadir",
      guestCount: 2,
      dietaryRequirements: "Tiada",
      message: "Semoga majlis berjalan lancar.",
    },
  });

  const onSubmit = () => {
    setStatusMessage(demoUnavailableMessage);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--text)]">
      <div className="mx-auto max-w-md pb-28">
        <section className="relative overflow-hidden rounded-b-[34px]" style={{ background: `linear-gradient(180deg, ${template.palette.background}, ${template.palette.card})` }}>
          <div className="absolute inset-0 opacity-50" style={{ backgroundImage: "radial-gradient(circle at top, rgba(255,255,255,0.7), transparent 45%)" }} />
          <div className="relative px-5 pb-10 pt-8">
            <div className="mb-6 flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
              <span>Walimatulurus</span>
              <span>08.05.2027</span>
            </div>
            <div className="text-center">
              <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--accent)]">Bismillah</p>
              <h1 className="mt-3 font-display text-5xl leading-[0.9]">Aiman</h1>
              <h1 className="font-display text-5xl leading-[0.9]">&amp; Farah</h1>
              <p className="mt-6 text-xs uppercase tracking-[0.24em] text-[var(--text-muted)]">08 Mei 2027</p>
            </div>

            <div className="mt-8 flex justify-center">
              <Link href="#rsvp" className="rounded-full bg-[var(--text)] px-5 py-3 text-xs font-medium uppercase tracking-[0.18em] text-white">Buka Jemputan</Link>
            </div>
          </div>
        </section>

        <main className="space-y-6 px-4 pt-6">
          <section className="rounded-[28px] border border-[var(--border)] bg-white/80 p-5">
            <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--accent)]">Assalamualaikum</p>
            <h2 className="mt-3 font-display text-4xl leading-none">Menjemput anda</h2>
            <p className="mt-4 text-sm leading-7 text-[var(--text-muted)]">
              Dengan penuh kesyukuran dan hormat, kami menjemput anda hadir ke majlis perkahwinan kami yang akan diadakan pada 8 Mei 2027.
            </p>
          </section>

          <section className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-[20px] border border-[var(--border)] bg-white/80 p-4 text-center">
              <CalendarDays className="mx-auto h-5 w-5 text-[var(--accent)]" />
              <div className="mt-2 text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">Hari</div>
              <div className="mt-1 font-medium text-[var(--text)]">Sabtu</div>
            </div>
            <div className="rounded-[20px] border border-[var(--border)] bg-white/80 p-4 text-center">
              <Clock3 className="mx-auto h-5 w-5 text-[var(--accent)]" />
              <div className="mt-2 text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">Masa</div>
              <div className="mt-1 font-medium text-[var(--text)]">12:30 PM</div>
            </div>
            <div className="rounded-[20px] border border-[var(--border)] bg-white/80 p-4 text-center">
              <MapPin className="mx-auto h-5 w-5 text-[var(--accent)]" />
              <div className="mt-2 text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">Lokasi</div>
              <div className="mt-1 font-medium text-[var(--text)]">Shah Alam</div>
            </div>
          </section>

          <section className="rounded-[28px] border border-[var(--border)] bg-white/80 p-5">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display text-3xl">Jadual</h3>
              <span className="text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">Summary</span>
            </div>
            <div className="space-y-3 text-sm text-[var(--text-muted)]">
              <div className="flex justify-between border-b border-[var(--border)] pb-3"><span>11:00 AM</span><span>Ketibaan tetamu</span></div>
              <div className="flex justify-between border-b border-[var(--border)] pb-3"><span>12:30 PM</span><span>Majlis akad nikah</span></div>
              <div className="flex justify-between border-b border-[var(--border)] pb-3"><span>02:00 PM</span><span>Jamuan makan</span></div>
              <div className="flex justify-between"><span>04:00 PM</span><span>Majlis tamat</span></div>
            </div>
          </section>

          <section className="rounded-[28px] border border-[var(--border)] bg-[linear-gradient(180deg,#fffdfb_0%,#f9f2ee_100%)] p-5">
            <div className="mb-3 text-center">
              <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--accent)]">Our story</p>
              <h3 className="mt-2 font-display text-4xl leading-none">A love worth celebrating</h3>
            </div>
            <p className="text-center text-sm leading-7 text-[var(--text-muted)]">
              From the first hello to this beautiful chapter, every moment has led us here — grateful, joyful, and ready to begin forever together.
            </p>
          </section>

          <section className="rounded-[28px] border border-[var(--border)] bg-white/80 p-5">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display text-3xl">Our journey</h3>
              <span className="text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">Timeline</span>
            </div>
            <div className="space-y-3">
              {storyMoments.map((moment, index) => (
                <div key={moment.title} className="flex gap-3 rounded-[18px] border border-[var(--border)] bg-[var(--surface)] p-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--text)] text-xs font-semibold text-white">
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-medium text-[var(--text)]">{moment.title}</p>
                    <p className="mt-1 text-sm leading-6 text-[var(--text-muted)]">{moment.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="overflow-hidden rounded-[30px] border border-[var(--border)] bg-white/85 p-4 shadow-[0_20px_55px_rgba(29,23,21,0.06)]">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display text-3xl">Gallery</h3>
              <span className="text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">Our story</span>
            </div>

            <div className="space-y-3">
              <button
                type="button"
                onClick={() => setSelectedImage(galleryItems[0].image)}
                className="relative block w-full overflow-hidden rounded-[24px] border border-[var(--border)] bg-[#f8f2ee] text-left"
              >
                <img
                  src={galleryItems[0].image}
                  alt="Couple together"
                  className="h-56 w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(31,19,14,0.6)] via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-white/70">Musim bunga</p>
                  <p className="mt-1 font-display text-2xl leading-none">Our little journey</p>
                </div>
              </button>

              <div className="grid grid-cols-3 gap-3">
                {galleryItems.slice(1).map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => setSelectedImage(item.image)}
                    className="overflow-hidden rounded-[18px] border border-[var(--border)] bg-[var(--surface)] text-left"
                  >
                    <div className="relative">
                      <img src={item.image} alt={item.label} className="h-24 w-full object-cover" />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[rgba(31,19,14,0.6)] to-transparent p-2">
                        <span className="text-[9px] uppercase tracking-[0.18em] text-white">{item.label}</span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </section>

          {selectedImage ? (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(14,10,10,0.72)] p-4 backdrop-blur-sm">
              <div className="relative w-full max-w-lg overflow-hidden rounded-[24px] border border-white/20 bg-white">
                <button
                  type="button"
                  onClick={() => setSelectedImage(null)}
                  className="absolute right-3 top-3 z-10 rounded-full bg-white/80 px-2.5 py-1 text-xs font-medium text-[var(--text)]"
                >
                  Close
                </button>
                <img src={selectedImage} alt="Selected wedding memory" className="h-[65vh] w-full object-cover" />
                <div className="p-4 text-sm text-[var(--text-muted)]">
                  {galleryItems.find((item) => item.image === selectedImage)?.caption || "A memory we will always treasure."}
                </div>
              </div>
            </div>
          ) : null}

          <section id="rsvp" className="rounded-[28px] border border-[var(--border)] bg-white/80 p-5">
            <div className="mb-4 flex items-center gap-2 text-[var(--accent)]">
              <Sparkles className="h-4 w-4" />
              <span className="text-xs uppercase tracking-[0.18em]">RSVP</span>
            </div>
            {submitted ? (
              <div className="rounded-[18px] bg-[var(--surface)] p-4 text-sm leading-7 text-[var(--text)]">
                <p>{statusMessage}</p>
              </div>
            ) : (
              <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
                <label className="block text-sm font-medium text-[var(--text)]">
                  Nama penuh
                  <input {...form.register("guestName")} className="mt-2 w-full rounded-[12px] border border-[var(--border)] px-4 py-3 outline-none focus:border-[var(--accent)]" />
                  {form.formState.errors.guestName ? <span className="mt-1 block text-xs text-red-600">{form.formState.errors.guestName.message}</span> : null}
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {['Hadir', 'Tidak Dapat Hadir'].map((value) => (
                    <button type="button" key={value} onClick={() => { setAttendance(value); form.setValue("attendance", value as "Hadir" | "Tidak Dapat Hadir"); }} className={`rounded-full border px-4 py-3 text-sm font-medium ${attendance === value ? "border-[var(--text)] bg-[var(--text)] text-white" : "border-[var(--border)] bg-white text-[var(--text)]"}`}>
                      {value}
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <label className="block text-sm font-medium text-[var(--text)]">
                    Bilangan tetamu
                    <input type="number" {...form.register("guestCount", { valueAsNumber: true })} className="mt-2 w-full rounded-[12px] border border-[var(--border)] px-4 py-3 outline-none focus:border-[var(--accent)]" />
                  </label>
                  <label className="block text-sm font-medium text-[var(--text)]">
                    Diet
                    <input {...form.register("dietaryRequirements")} className="mt-2 w-full rounded-[12px] border border-[var(--border)] px-4 py-3 outline-none focus:border-[var(--accent)]" />
                  </label>
                </div>
                <label className="block text-sm font-medium text-[var(--text)]">
                  Pesanan
                  <textarea rows={3} {...form.register("message")} className="mt-2 w-full rounded-[12px] border border-[var(--border)] px-4 py-3 outline-none focus:border-[var(--accent)]" />
                </label>
                <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-full bg-[var(--text)] px-5 py-3 text-sm font-medium text-white">
                  <Send className="h-4 w-4" /> Hantar RSVP
                </button>
              </form>
            )}
          </section>

          <section className="rounded-[28px] border border-[var(--border)] bg-white/80 p-5">
            <div className="mb-4 flex items-center gap-2 text-[var(--accent)]"><UserRound className="h-4 w-4" /><span className="text-xs uppercase tracking-[0.18em]">Wishes</span></div>
            <div className="rounded-[18px] bg-[var(--surface)] p-4 text-sm leading-7 text-[var(--text-muted)]">&ldquo;Semoga bahagia selamanya.&rdquo;</div>
            <DemoUnavailableNotice className="mt-4" />
          </section>

          <section className="rounded-[28px] border border-[var(--border)] bg-white/80 p-5">
            <div className="mb-4 flex items-center gap-2 text-[var(--accent)]"><ExternalLink className="h-4 w-4" /><span className="text-xs uppercase tracking-[0.18em]">Share &amp; directions</span></div>
            <div className="grid grid-cols-2 gap-3 text-center text-sm sm:grid-cols-3">
              <a className="rounded-full border border-[var(--border)] px-3 py-2" href={`https://wa.me/?text=${encodeURIComponent(`Jemputan perkahwinan Aiman & Farah ${invitationUrl}`)}`} target="_blank" rel="noreferrer">WhatsApp</a>
              <a className="rounded-full border border-[var(--border)] px-3 py-2" href="https://maps.google.com/?q=Dewan+Mutiara+Shah+Alam" target="_blank" rel="noreferrer">Google Maps</a>
              <a className="rounded-full border border-[var(--border)] px-3 py-2" href="https://waze.com/ul?q=Dewan+Mutiara+Shah+Alam" target="_blank" rel="noreferrer">Waze</a>
              <a className="rounded-full border border-[var(--border)] px-3 py-2" href={`https://t.me/share/url?url=${encodedInvitationUrl}`} target="_blank" rel="noreferrer">Telegram</a>
              <a className="rounded-full border border-[var(--border)] px-3 py-2" href={`https://www.facebook.com/sharer/sharer.php?u=${encodedInvitationUrl}`} target="_blank" rel="noreferrer">Facebook</a>
              <a className="rounded-full border border-[var(--border)] px-3 py-2" href="https://calendar.google.com/calendar/render?action=TEMPLATE&text=Majlis%20Perkahwinan%20Aiman%20%26%20Farah&dates=20270508T043000Z/20270508T080000Z&location=Dewan%20Mutiara%2C%20Shah%20Alam" target="_blank" rel="noreferrer">Calendar</a>
            </div>
          </section>

          <section className="rounded-[28px] border border-[var(--border)] bg-white/80 p-5">
            <h3 className="font-display text-3xl text-[var(--text)]">Gifts &amp; payment</h3>
            <DemoUnavailableNotice className="mt-4" />
            <a className="mt-4 inline-flex text-sm font-medium text-[var(--accent)]" href="https://www.billplz.com/" target="_blank" rel="noreferrer">Payment gateway information →</a>
          </section>

          <section className="rounded-[28px] border border-[var(--border)] bg-white/80 p-5">
            <div className="mb-4 flex items-center gap-2 text-[var(--accent)]"><MessageCircle className="h-4 w-4" /><span className="text-xs uppercase tracking-[0.18em]">Hubungi</span></div>
            <div className="space-y-3 text-sm text-[var(--text-muted)]">
              <div>Pihak lelaki: Encik Ahmad</div>
              <div>+60123456789</div>
            </div>
          </section>
        </main>
      </div>

      <nav className="fixed bottom-0 left-0 right-0 border-t border-[var(--border)] bg-[rgba(255,255,255,0.88)] backdrop-blur-xl">
        <div className="mx-auto grid max-w-md grid-cols-5 gap-1 px-3 py-2 text-[10px] text-[var(--text-muted)]">
          {[
            ["Home", "🏠"],
            ["Calendar", "📅"],
            ["Location", "📍"],
            ["RSVP", "💌"],
            ["Music", "♫"],
          ].map(([label, icon]) => (
            <div key={label} className="flex flex-col items-center gap-1 rounded-full py-2 text-center">
              <span>{icon}</span>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </nav>
    </div>
  );
}
