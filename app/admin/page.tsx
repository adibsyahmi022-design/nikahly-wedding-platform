import { DemoUnavailableNotice } from "@/components/demo-unavailable";
import { Footer, Header } from "@/components/nikahly-ui";

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      <Header />
      <main className="mx-auto max-w-xl px-4 py-16 text-center sm:px-6">
        <p className="text-xs uppercase tracking-[0.2em] text-[var(--accent)]">Admin</p>
        <h1 className="mt-3 font-display text-5xl text-[var(--text)]">Admin workspace</h1>
        <DemoUnavailableNotice className="mt-6" />
      </main>
      <Footer />
    </div>
  );
}
