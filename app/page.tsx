import Link from "next/link";
import { ArrowRight, Check, ChevronRight, Star, Sparkles } from "lucide-react";
import { FAQAccordion, Footer, Header, PhonePreview, ProductCard, SectionHeading } from "@/components/nikahly-ui";
import { homepageMetrics, pricingPlans, templates } from "@/lib/site-data";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      <Header />

      <main>
        <section className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pb-24 lg:pt-16">
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="mb-5 text-xs font-medium uppercase tracking-[0.24em] text-[var(--accent)]">
                WEDDING INVITATIONS · MALAYSIA
              </p>
              <h1 className="max-w-xl font-display text-5xl leading-[0.9] text-[var(--text)] sm:text-6xl lg:text-7xl">
                Beautiful Invitations
                <span className="block text-[var(--accent)]">for Your Forever Moments.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-[var(--text-muted)]">
                Create elegant digital wedding invitations with RSVP, maps, schedules, galleries and everything your guests need in one beautiful place.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/digital" className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--text)] px-6 py-3 text-sm font-medium uppercase tracking-[0.12em] text-white transition hover:bg-[var(--accent)]">
                  EXPLORE DESIGNS
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/create/luna" className="inline-flex items-center justify-center rounded-full border border-[var(--border)] bg-white/60 px-6 py-3 text-sm font-medium uppercase tracking-[0.12em] text-[var(--text)] transition hover:bg-white">
                  CREATE INVITATION
                </Link>
              </div>

              <div className="mt-10 flex items-center gap-4 text-sm text-[var(--text-muted)]">
                <div className="flex -space-x-2">
                  {['A', 'F', 'M'].map((letter, idx) => (
                    <div key={letter} className={`flex h-9 w-9 items-center justify-center rounded-full border border-white text-xs font-medium text-[var(--text)] ${idx === 0 ? "bg-[#f5e8db]" : idx === 1 ? "bg-[#ecdfd2]" : "bg-[#efe9df]"}`}>
                      {letter}
                    </div>
                  ))}
                </div>
                <span>Couples across Malaysia trust Nikahly.</span>
              </div>
            </div>

            <div className="relative flex justify-center">
              <div className="absolute left-10 top-10 h-32 w-32 rounded-full bg-[var(--surface)] blur-3xl" />
              <div className="absolute bottom-4 right-8 h-28 w-28 rounded-full bg-[#f0d5af]/60 blur-3xl" />
              <div className="flex items-end gap-4">
                <div className="origin-bottom -rotate-6 scale-[0.9] transform-gpu">
                  <PhonePreview template={templates[0]} />
                </div>
                <div className="origin-bottom rotate-3 scale-[1] transform-gpu">
                  <PhonePreview template={templates[2]} />
                </div>
                <div className="hidden origin-bottom -rotate-2 scale-[0.82] transform-gpu xl:block">
                  <PhonePreview template={templates[4]} />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-[var(--border)] bg-[#f1ebdf] py-6">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
            <p className="text-sm uppercase tracking-[0.2em] text-[var(--text-muted)]">Trusted by couples across Malaysia</p>
            <div className="grid grid-cols-3 gap-6 text-center lg:min-w-[540px]">
              {homepageMetrics.map((item) => (
                <div key={item.label}>
                  <div className="font-display text-4xl text-[var(--text)]">{item.value}</div>
                  <div className="mt-1 text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Featured"
            title="Featured Digital Invitations"
            description="Find a design that feels uniquely yours."
          />

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {templates.slice(0, 6).map((template) => (
              <ProductCard key={template.id} template={template} />
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
          <div className="rounded-[32px] border border-[var(--border)] bg-white/70 p-6 md:p-10">
            <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <SectionHeading
                eyebrow="Simple pricing"
                title="Clear pricing. No surprises."
                description="One-time payment. Everything included for your big day."
              />
              <Link href="/pricing" className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent)]">
                See full pricing <ChevronRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-5 lg:grid-cols-3">
              {pricingPlans.map((plan) => (
                <div key={plan.name} className={`rounded-[24px] border p-6 ${plan.popular ? "border-[var(--accent)] bg-[#f8f1ea]" : "border-[var(--border)] bg-white/80"}`}>
                  <div className="mb-5 flex items-center justify-between">
                    <h3 className="text-xl font-semibold tracking-[0.08em] text-[var(--text)]">{plan.name}</h3>
                    {plan.popular ? <span className="rounded-full bg-white px-2 py-1 text-[10px] uppercase tracking-[0.16em] text-[var(--accent)]">Popular</span> : null}
                  </div>
                  <div className="mb-4 flex items-end gap-2">
                    <div className="font-display text-5xl text-[var(--text)]">RM{plan.price}</div>
                  </div>
                  <p className="mb-5 text-sm leading-6 text-[var(--text-muted)]">One-time payment</p>
                  <ul className="space-y-3 text-sm text-[var(--text)]">
                    {plan.includes.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <Check className="mt-0.5 h-4 w-4 text-[var(--accent)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div>
              <SectionHeading
                eyebrow="FAQ"
                title="Everything your couple journey needs."
                description="Straight answers for a smooth invitation experience."
              />
              <FAQAccordion />
            </div>
            <div className="rounded-[32px] border border-[var(--border)] bg-[#f4efe9] p-8">
              <div className="mb-4 flex items-center gap-2 text-[var(--accent)]"><Sparkles className="h-4 w-4" /><span className="text-xs uppercase tracking-[0.18em]">Why couples choose Nikahly</span></div>
              <ul className="space-y-5 text-base text-[var(--text)]">
                <li className="flex gap-3"><Star className="mt-1 h-4 w-4 text-[var(--accent)]" /> Elegant website-first experience designed for mobile guests.</li>
                <li className="flex gap-3"><Star className="mt-1 h-4 w-4 text-[var(--accent)]" /> RSVP, wishes, gallery, venue and schedule — all in one place.</li>
                <li className="flex gap-3"><Star className="mt-1 h-4 w-4 text-[var(--accent)]" /> Stylish Malaysian wedding design with warm timeless details.</li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
