import { EmptyState, Footer, Header } from "@/components/nikahly-ui";

export default function DashboardInvitationsPage() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--accent)]">User invitations</p>
          <h1 className="mt-2 font-display text-5xl text-[var(--text)]">Your love story</h1>
        </div>
        <EmptyState title="No invitations yet." body="Your love story is waiting. Create your first invitation and share it with friends and family." action="CREATE INVITATION" />
      </main>
      <Footer />
    </div>
  );
}
