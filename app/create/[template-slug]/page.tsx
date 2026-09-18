import { BuilderWizard } from "@/components/builder-wizard";
import { Footer, Header } from "@/components/nikahly-ui";
import { templates } from "@/lib/site-data";

export const dynamicParams = false;

export function generateStaticParams() {
  return templates.map((template) => ({ "template-slug": template.slug }));
}

export default function CreateInvitationPage({ params }: { params: Promise<{ "template-slug": string }> }) {
  return <CreateInvitationPageContent params={params} />;
}

async function CreateInvitationPageContent({ params }: { params: Promise<{ "template-slug": string }> }) {
  const { "template-slug": slug } = await params;

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--accent)]">Design: {slug}</p>
          <h1 className="mt-2 font-display text-5xl text-[var(--text)]">Create your invitation</h1>
        </div>
        <BuilderWizard />
      </main>
      <Footer />
    </div>
  );
}
