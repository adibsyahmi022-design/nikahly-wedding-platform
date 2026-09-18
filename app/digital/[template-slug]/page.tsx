import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Footer, Header, PhonePreview } from "@/components/nikahly-ui";
import { templates } from "@/lib/site-data";

export const dynamicParams = false;

export function generateStaticParams() {
  return templates.map((template) => ({ "template-slug": template.slug }));
}

export default function TemplateDetailPage({ params }: { params: Promise<{ "template-slug": string }> }) {
  return <TemplateDetailPageContent params={params} />;
}

async function TemplateDetailPageContent({ params }: { params: Promise<{ "template-slug": string }> }) {
  const { "template-slug": slug } = await params;
  const template = templates.find((item) => item.slug === slug) ?? templates[0];

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-start">
          <div className="rounded-[32px] border border-[var(--border)] bg-white/75 p-4 sm:p-6">
            <div className="mb-5 flex justify-between text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
              <span>{template.name}</span>
              <span>{template.category}</span>
            </div>
            <PhonePreview template={template} />
          </div>

          <div className="space-y-6">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[var(--accent)]">{template.style}</p>
              <h1 className="mt-2 font-display text-5xl text-[var(--text)]">{template.name}</h1>
            </div>

            <p className="text-base leading-8 text-[var(--text-muted)]">{template.description}</p>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/invite/adibsyahmi-hajar" className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-white px-5 py-3 text-sm font-medium text-[var(--text)]">
                LIVE DEMO
              </Link>
              <Link href={`/create/${template.slug}`} className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--text)] px-5 py-3 text-sm font-medium text-white">
                USE THIS DESIGN <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="rounded-[24px] border border-[var(--border)] bg-white/80 p-5">
              <h2 className="mb-4 text-sm uppercase tracking-[0.18em] text-[var(--text-muted)]">What&apos;s included</h2>
              <ul className="space-y-3 text-sm text-[var(--text)]">
                {[
                  "RSVP",
                  "Location",
                  "Waze",
                  "Google Maps",
                  "Wedding Schedule",
                  "Gallery",
                  "Music",
                  "Guest Wishes",
                  "Countdown",
                  "WhatsApp Sharing",
                  "Calendar",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <Check className="h-4 w-4 text-[var(--accent)]" /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
