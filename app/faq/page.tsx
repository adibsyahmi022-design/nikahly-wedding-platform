import { FAQAccordion, Footer, Header, SectionHeading } from "@/components/nikahly-ui";

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      <Header />
      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="FAQ"
          title="Everything you need to know."
          description="Answers about Nikahly designs and the capabilities represented in this static demonstration."
        />
        <FAQAccordion />
      </main>
      <Footer />
    </div>
  );
}
