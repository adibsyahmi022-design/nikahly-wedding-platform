import Link from "next/link";
import { DemoUnavailableForm } from "@/components/demo-unavailable";
import { Footer, Header } from "@/components/nikahly-ui";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      <Header />
      <main className="mx-auto max-w-md px-4 py-12 sm:px-6">
        <div className="rounded-[30px] border border-[var(--border)] bg-white/80 p-6 shadow-sm">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--accent)]">Login</p>
          <h1 className="mt-3 font-display text-5xl text-[var(--text)]">Welcome back</h1>
          <DemoUnavailableForm className="mt-6 space-y-4">
            <label className="block text-sm font-medium text-[var(--text)]">
              Email
              <input type="email" className="mt-2 w-full rounded-[12px] border border-[var(--border)] bg-[var(--background)] px-4 py-3 outline-none focus:border-[var(--accent)]" placeholder="you@example.com" />
            </label>
            <label className="block text-sm font-medium text-[var(--text)]">
              Password
              <input type="password" className="mt-2 w-full rounded-[12px] border border-[var(--border)] bg-[var(--background)] px-4 py-3 outline-none focus:border-[var(--accent)]" placeholder="••••••••" />
            </label>
            <button type="submit" className="w-full rounded-full bg-[var(--text)] px-5 py-3 text-sm font-medium text-white">Login</button>
          </DemoUnavailableForm>
          <div className="mt-5 flex items-center justify-between text-sm text-[var(--text-muted)]">
            <Link href="/register">Create account</Link>
            <Link href="/pricing">Forgot password?</Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
