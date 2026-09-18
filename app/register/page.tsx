import Link from "next/link";
import { DemoUnavailableForm } from "@/components/demo-unavailable";
import { Footer, Header } from "@/components/nikahly-ui";

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      <Header />
      <main className="mx-auto max-w-md px-4 py-12 sm:px-6">
        <div className="rounded-[30px] border border-[var(--border)] bg-white/80 p-6 shadow-sm">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--accent)]">Register</p>
          <h1 className="mt-3 font-display text-5xl text-[var(--text)]">Create your account</h1>
          <DemoUnavailableForm className="mt-6 space-y-4">
            <label className="block text-sm font-medium text-[var(--text)]">
              Full name
              <input className="mt-2 w-full rounded-[12px] border border-[var(--border)] bg-[var(--background)] px-4 py-3 outline-none focus:border-[var(--accent)]" placeholder="Your name" />
            </label>
            <label className="block text-sm font-medium text-[var(--text)]">
              Email
              <input type="email" className="mt-2 w-full rounded-[12px] border border-[var(--border)] bg-[var(--background)] px-4 py-3 outline-none focus:border-[var(--accent)]" placeholder="you@example.com" />
            </label>
            <label className="block text-sm font-medium text-[var(--text)]">
              Password
              <input type="password" className="mt-2 w-full rounded-[12px] border border-[var(--border)] bg-[var(--background)] px-4 py-3 outline-none focus:border-[var(--accent)]" placeholder="••••••••" />
            </label>
            <button type="submit" className="w-full rounded-full bg-[var(--text)] px-5 py-3 text-sm font-medium text-white">Create account</button>
          </DemoUnavailableForm>
          <div className="mt-4 text-center text-sm text-[var(--text-muted)]">
            Already have an account? <Link href="/login" className="text-[var(--accent)]">Login</Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
