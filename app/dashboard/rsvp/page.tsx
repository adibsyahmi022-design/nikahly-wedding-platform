import { Footer, Header } from "@/components/nikahly-ui";

export default function DashboardRsvpPage() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--accent)]">RSVP management</p>
          <h1 className="mt-2 font-display text-5xl text-[var(--text)]">Guest responses</h1>
        </div>
        <div className="overflow-hidden rounded-[28px] border border-[var(--border)] bg-white/80">
          <table className="w-full text-left text-sm text-[var(--text)]">
            <thead className="bg-[var(--surface)] text-[var(--text-muted)]">
              <tr>
                <th className="px-5 py-4">Guest</th>
                <th className="px-5 py-4">Attendance</th>
                <th className="px-5 py-4">Guest count</th>
                <th className="px-5 py-4">Dietary</th>
                <th className="px-5 py-4">Date</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-[var(--border)]">
                <td className="px-5 py-4">Aisyah</td>
                <td className="px-5 py-4">Hadir</td>
                <td className="px-5 py-4">2</td>
                <td className="px-5 py-4">Tiada</td>
                <td className="px-5 py-4">12 Jun</td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
      <Footer />
    </div>
  );
}
