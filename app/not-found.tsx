import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--background)] px-4 text-center">
      <div className="max-w-md rounded-[30px] border border-[var(--border)] bg-white/80 p-8">
        <p className="text-xs uppercase tracking-[0.2em] text-[var(--accent)]">404</p>
        <h1 className="mt-3 font-display text-5xl text-[var(--text)]">Halaman tidak dijumpai</h1>
        <p className="mt-4 text-base leading-7 text-[var(--text-muted)]">Maaf, sesuatu tidak menjadi seperti yang dirancang.</p>
        <Link href="/" className="mt-6 inline-flex rounded-full bg-[var(--text)] px-5 py-3 text-sm font-medium text-white">
          CUBA LAGI
        </Link>
      </div>
    </div>
  );
}
