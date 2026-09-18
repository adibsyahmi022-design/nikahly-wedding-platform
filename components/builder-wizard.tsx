"use client";

import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarDays, Check, Sparkles } from "lucide-react";
import { invitationBuilderSchema } from "@/lib/validations";

const initialForm = {
  groomName: "Aiman",
  brideName: "Farah",
  invitationTitle: "Walimatulurus",
  weddingDate: "2027-05-08",
  venueName: "Dewan Mutiara, Shah Alam",
  venueAddress: "No. 28, Jalan Mutiara 3, Shah Alam, Selangor",
  googleMapsUrl: "https://maps.google.com/?q=Dewan+Mutiara+Shah+Alam",
  wazeUrl: "https://waze.com/ul?q=Dewan+Mutiara+Shah+Alam",
  music: "Classic piano",
};

export function BuilderWizard() {
  const [step, setStep] = useState(1);
  const [publishing, setPublishing] = useState(false);
  const [publishResult, setPublishResult] = useState<string | null>(null);
  const [galleryImages, setGalleryImages] = useState<string[]>([
    "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80",
  ]);

  const form = useForm({
    resolver: zodResolver(invitationBuilderSchema),
    defaultValues: initialForm,
  });

  const previewText = useMemo(
    () => `${form.watch("groomName")} & ${form.watch("brideName")}`,
    [form],
  );

  const onSubmit = async () => {
    setPublishing(true);
    const payload = {
      groomName: form.getValues("groomName"),
      brideName: form.getValues("brideName"),
      slug: "aiman-farah",
      title: form.getValues("invitationTitle"),
      venueName: form.getValues("venueName"),
    };

    try {
      const response = await fetch("/api/publish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Failed");
      setPublishResult(result.url || "Invitation published");
    } catch (error) {
      setPublishResult(error instanceof Error ? error.message : "Something went wrong");
    } finally {
      setPublishing(false);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <form className="rounded-[28px] border border-[var(--border)] bg-white/80 p-5 sm:p-7" onSubmit={form.handleSubmit(onSubmit)}>
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--accent)]">Invitation builder</p>
            <h3 className="mt-2 font-display text-4xl text-[var(--text)]">Your details</h3>
          </div>
          <div className="rounded-full bg-[var(--surface)] px-3 py-2 text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">Step {step}/4</div>
        </div>

        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium text-[var(--text)]">
              Nama Pengantin Lelaki
              <input {...form.register("groomName")} className="mt-2 w-full rounded-[12px] border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-[var(--text)] outline-none transition focus:border-[var(--accent)]" />
              {form.formState.errors.groomName ? <span className="mt-1 block text-xs text-red-600">{form.formState.errors.groomName.message}</span> : null}
            </label>
            <label className="block text-sm font-medium text-[var(--text)]">
              Nama Pengantin Perempuan
              <input {...form.register("brideName")} className="mt-2 w-full rounded-[12px] border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-[var(--text)] outline-none transition focus:border-[var(--accent)]" />
              {form.formState.errors.brideName ? <span className="mt-1 block text-xs text-red-600">{form.formState.errors.brideName.message}</span> : null}
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium text-[var(--text)]">
              Wedding date
              <input type="date" {...form.register("weddingDate")} className="mt-2 w-full rounded-[12px] border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-[var(--text)] outline-none transition focus:border-[var(--accent)]" />
            </label>
            <label className="block text-sm font-medium text-[var(--text)]">
              Invitation title
              <input {...form.register("invitationTitle")} className="mt-2 w-full rounded-[12px] border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-[var(--text)] outline-none transition focus:border-[var(--accent)]" />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium text-[var(--text)]">
              Venue name
              <input {...form.register("venueName")} className="mt-2 w-full rounded-[12px] border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-[var(--text)] outline-none transition focus:border-[var(--accent)]" />
            </label>
            <label className="block text-sm font-medium text-[var(--text)]">
              Venue address
              <input {...form.register("venueAddress")} className="mt-2 w-full rounded-[12px] border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-[var(--text)] outline-none transition focus:border-[var(--accent)]" />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium text-[var(--text)]">
              Google Maps URL
              <input {...form.register("googleMapsUrl")} className="mt-2 w-full rounded-[12px] border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-[var(--text)] outline-none transition focus:border-[var(--accent)]" />
            </label>
            <label className="block text-sm font-medium text-[var(--text)]">
              Waze URL
              <input {...form.register("wazeUrl")} className="mt-2 w-full rounded-[12px] border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-[var(--text)] outline-none transition focus:border-[var(--accent)]" />
            </label>
          </div>

          <label className="block text-sm font-medium text-[var(--text)]">
            Background music
            <input {...form.register("music")} className="mt-2 w-full rounded-[12px] border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-[var(--text)] outline-none transition focus:border-[var(--accent)]" />
          </label>

          <div className="rounded-[20px] border border-dashed border-[var(--border)] bg-[var(--background)] p-4">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm font-medium text-[var(--text)]">Gallery & couple photos</p>
              <span className="text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">8 max</span>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {galleryImages.map((image, index) => (
                <div key={`${image}-${index}`} className="overflow-hidden rounded-[16px] border border-[var(--border)] bg-white">
                  <img src={image} alt={`Couple gallery ${index + 1}`} className="h-24 w-full object-cover" />
                </div>
              ))}
            </div>

            <label className="mt-4 block">
              <span className="sr-only">Upload gallery photo</span>
              <input
                type="file"
                accept="image/*"
                multiple
                className="block w-full text-sm text-[var(--text-muted)] file:mr-4 file:rounded-full file:border-0 file:bg-[var(--text)] file:px-4 file:py-2 file:text-sm file:font-medium file:text-white"
                onChange={(event) => {
                  const files = Array.from(event.target.files ?? []);
                  const nextImages = files.slice(0, 8).map((file) => URL.createObjectURL(file));
                  setGalleryImages((current) => [...current.slice(0, 8 - nextImages.length), ...nextImages].slice(0, 8));
                }}
              />
            </label>
          </div>

          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={() => setStep(Math.max(1, step - 1))} className="rounded-full border border-[var(--border)] px-5 py-2.5 text-sm font-medium text-[var(--text)]">Back</button>
            <button type="button" onClick={() => setStep(Math.min(4, step + 1))} className="rounded-full bg-[var(--text)] px-5 py-2.5 text-sm font-medium text-white">Continue</button>
            <button type="button" className="rounded-full bg-[var(--surface)] px-5 py-2.5 text-sm font-medium text-[var(--text)]">Save draft</button>
            <button type="submit" className="rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-white" disabled={publishing}>
              {publishing ? "Publishing..." : "PUBLISH INVITATION"}
            </button>
          </div>

          {publishResult ? <p className="rounded-[12px] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--text)]">{publishResult}</p> : null}
        </div>
      </form>

      <aside className="rounded-[28px] border border-[var(--border)] bg-[#f5efe9] p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">
          <span>Live preview</span>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-2 py-1"><CalendarDays className="h-3.5 w-3.5" /> {form.watch("weddingDate")}</span>
        </div>

        <div className="rounded-[24px] bg-white/80 p-5 shadow-sm">
          <div className="text-center">
            <div className="text-[10px] uppercase tracking-[0.18em] text-[var(--accent)]">{form.watch("invitationTitle")}</div>
            <div className="mt-3 font-display text-4xl leading-none text-[var(--text)]">{previewText}</div>
            <div className="mt-4 text-[11px] uppercase tracking-[0.24em] text-[var(--text-muted)]">{form.watch("weddingDate")}</div>
          </div>

          <div className="mt-6 space-y-3 rounded-[18px] bg-[var(--surface)] p-4 text-sm text-[var(--text)]">
            <div className="flex items-center justify-between">
              <span className="text-[var(--text-muted)]">Venue</span>
              <span>{form.watch("venueName")}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[var(--text-muted)]">Music</span>
              <span>{form.watch("music")}</span>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-center gap-2 rounded-full bg-[var(--text)] px-4 py-3 text-sm font-medium text-white">
            <Check className="h-4 w-4" /> PUBLISH INVITATION
          </div>
          <div className="mt-3 flex justify-center text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">
            <Sparkles className="mr-2 h-3.5 w-3.5" /> Ready to share
          </div>
        </div>
      </aside>
    </div>
  );
}
