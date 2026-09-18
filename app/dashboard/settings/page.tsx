import { Footer, Header } from "@/components/nikahly-ui";

export default function DashboardSettingsPage() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      <Header />
      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--accent)]">Invitation settings</p>
          <h1 className="mt-2 font-display text-5xl text-[var(--text)]">Styling & details</h1>
        </div>
        <div className="space-y-4 rounded-[28px] border border-[var(--border)] bg-white/80 p-6">
          <label className="block text-sm font-medium text-[var(--text)]">
            Invitation title
            <input defaultValue="Walimatulurus" className="mt-2 w-full rounded-[12px] border border-[var(--border)] bg-[var(--background)] px-4 py-3 outline-none focus:border-[var(--accent)]" />
          </label>
          <label className="block text-sm font-medium text-[var(--text)]">
            RSVP deadline
            <input type="date" defaultValue="2027-04-15" className="mt-2 w-full rounded-[12px] border border-[var(--border)] bg-[var(--background)] px-4 py-3 outline-none focus:border-[var(--accent)]" />
          </label>
          <button type="button" className="rounded-full bg-[var(--text)] px-5 py-3 text-sm font-medium text-white">Save changes</button>
        </div>
      </main>
      <Footer />
    </div>
  );
}
