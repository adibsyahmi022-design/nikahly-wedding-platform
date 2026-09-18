import { EmptyState, Footer, Header } from "@/components/nikahly-ui";

export default function DashboardWishesPage() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--accent)]">Guest wishes</p>
          <h1 className="mt-2 font-display text-5xl text-[var(--text)]">Messages from loved ones</h1>
        </div>
        <EmptyState title="Your first message will appear here." body="Approved guest wishes will be shown publicly on your invitation page once they are reviewed." />
      </main>
      <Footer />
    </div>
  );
}
