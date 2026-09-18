import Link from "next/link";
import { Footer, Header, PricingCard } from "@/components/nikahly-ui";
import { pricingPlans } from "@/lib/site-data";

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <p className="text-xs uppercase tracking-[0.22em] text-[var(--accent)]">Pricing</p>
          <h1 className="mt-3 font-display text-5xl text-[var(--text)] md:text-6xl">Simple pricing, thoughtful design.</h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-[var(--text-muted)]">
            One-time payment. No hidden subscription. Everything your guests need in one beautiful invitation.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {pricingPlans.map((plan) => (
            <PricingCard key={plan.name} plan={plan} />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
