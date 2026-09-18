import { DashboardStat, EmptyState, Footer, Header } from "@/components/nikahly-ui";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 rounded-[30px] border border-[var(--border)] bg-white/80 p-6 sm:p-8">
          <p className="text-xs uppercase tracking-[0.18em] text-[var(--accent)]">Dashboard</p>
          <h1 className="mt-2 font-display text-5xl text-[var(--text)]">Selamat Datang, FARAH ♡</h1>
          <div className="mt-6 grid gap-4 md:grid-cols-4">
            <DashboardStat value="82%" label="RSVP Received" />
            <DashboardStat value="46" label="Attending" />
            <DashboardStat value="12" label="Not Attending" />
            <DashboardStat value="58" label="Total Guests" />
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
          <div className="rounded-[28px] border border-[var(--border)] bg-white/80 p-6">
            <h2 className="font-display text-4xl text-[var(--text)]">Your invitation</h2>
            <div className="mt-6 rounded-[22px] bg-[var(--surface)] p-5 text-sm text-[var(--text)]">
              <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">Aiman &amp; Farah</p>
              <p className="mt-3 font-display text-4xl leading-none">08.05.2027</p>
              <div className="mt-4 space-y-2 text-[var(--text-muted)]">
                <div>Majlis: Dewan Mutiara</div>
                <div>URL: nikahly.my/invite/aiman-farah</div>
              </div>
            </div>
          </div>

          <div className="rounded-[28px] border border-[var(--border)] bg-white/80 p-6">
            <h2 className="font-display text-4xl text-[var(--text)]">Quick actions</h2>
            <div className="mt-6 space-y-3">
              <button className="w-full rounded-full bg-[var(--text)] px-5 py-3 text-sm font-medium text-white">EDIT INVITATION</button>
              <button className="w-full rounded-full border border-[var(--border)] bg-white px-5 py-3 text-sm font-medium text-[var(--text)]">VIEW INVITATION</button>
              <button className="w-full rounded-full border border-[var(--border)] bg-white px-5 py-3 text-sm font-medium text-[var(--text)]">SHARE</button>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <EmptyState
            title="No responses yet."
            body="Share your invitation with your guests and your RSVP updates will appear here."
            action="CREATE INVITATION"
          />
        </div>
      </main>
      <Footer />
    </div>
  );
}
