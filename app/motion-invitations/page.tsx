import Link from "next/link";
import { Footer, Header, PhonePreview, SectionHeading } from "@/components/nikahly-ui";
import { templates } from "@/lib/site-data";

export default function MotionInvitationsPage() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Motion invitations"
              title="A cinematic first impression."
              description="Preview how gentle movement, music and editorial pacing can introduce your celebration before guests open the full invitation."
            />
            <div className="space-y-3 text-sm leading-7 text-[var(--text-muted)]">
              <p>Designed for WhatsApp, Telegram and social sharing.</p>
              <p>Coordinated with the visual style of your invitation website.</p>
              <p>Optimised for vertical mobile viewing.</p>
            </div>
            <Link href="/invite/adibsyahmi-hajar" className="mt-8 inline-flex rounded-full bg-[var(--text)] px-6 py-3 text-sm font-medium text-white">View static invitation preview</Link>
          </div>
          <div className="rounded-[32px] border border-[var(--border)] bg-[#f3e9de] p-8">
            <PhonePreview template={templates[3]} />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
