import { Footer, Header } from "@/components/nikahly-ui";

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ "invitation-id": "demo" }];
}

export default function PreviewInvitationPage() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      <Header />
      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-[32px] border border-[var(--border)] bg-white/80 p-6 sm:p-8">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--accent)]">Private preview</p>
          <h1 className="mt-3 font-display text-5xl text-[var(--text)]">Invitation preview</h1>
          <div className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-[28px] bg-[var(--surface)] p-6">
              <div className="text-center">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">Walimatulurus</p>
                <div className="mt-4 font-display text-5xl leading-none text-[var(--text)]">Aiman &amp; Farah</div>
                <div className="mt-4 text-[10px] uppercase tracking-[0.22em] text-[var(--text-muted)]">08.05.2027</div>
              </div>
            </div>
            <div className="space-y-4 rounded-[28px] border border-[var(--border)] bg-white p-5">
              <div className="flex items-center justify-between text-sm text-[var(--text-muted)]"><span>RSVP</span><span>Enabled</span></div>
              <div className="flex items-center justify-between text-sm text-[var(--text-muted)]"><span>Gallery</span><span>8 photos</span></div>
              <div className="flex items-center justify-between text-sm text-[var(--text-muted)]"><span>Music</span><span>Soft piano</span></div>
              <div className="flex items-center justify-between text-sm text-[var(--text-muted)]"><span>Maps</span><span>Google + Waze</span></div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
