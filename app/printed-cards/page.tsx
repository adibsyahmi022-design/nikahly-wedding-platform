import Link from "next/link";
import { Footer, Header, SectionHeading } from "@/components/nikahly-ui";

export default function PrintedCardsPage() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Printed cards"
          title="Keepsakes made to be held."
          description="Coordinate your printed suite with the warm, considered visual language of your Nikahly digital invitation."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {[
            ["Invitation suite", "Main card, details insert and matching envelope."],
            ["Welcome stationery", "Welcome signs, table numbers and thoughtful day-of details."],
            ["Thank-you cards", "A polished final note that carries your celebration forward."],
          ].map(([title, description], index) => (
            <article key={title} className="rounded-[28px] border border-[var(--border)] bg-white/80 p-6">
              <div className="mb-8 flex h-40 items-center justify-center rounded-[22px] bg-[var(--surface)] font-display text-5xl text-[var(--accent)]">0{index + 1}</div>
              <h2 className="font-display text-3xl text-[var(--text)]">{title}</h2>
              <p className="mt-3 text-sm leading-7 text-[var(--text-muted)]">{description}</p>
            </article>
          ))}
        </div>
        <Link href="/digital" className="mt-8 inline-flex rounded-full bg-[var(--text)] px-6 py-3 text-sm font-medium text-white">Explore matching digital designs</Link>
      </main>
      <Footer />
    </div>
  );
}
