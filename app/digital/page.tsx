"use client";

import { useMemo, useState } from "react";
import { Header, Footer, ProductCard } from "@/components/nikahly-ui";
import { templateFilters, templates } from "@/lib/site-data";

export default function DigitalCatalogPage() {
  const [activeFilter, setActiveFilter] = useState("ALL");

  const filteredTemplates = useMemo(() => {
    if (activeFilter === "ALL") {
      return templates;
    }

    const filterValue = activeFilter.toLowerCase();

    return templates.filter((template) => {
      const category = template.category.toLowerCase();
      const style = template.style.toLowerCase();
      return category.includes(filterValue) || style.includes(filterValue);
    });
  }, [activeFilter]);

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <section className="mb-8 rounded-[32px] border border-[var(--border)] bg-[#f3efe7] p-8 md:p-10">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-[var(--accent)]">Digital Invitations</p>
          <h1 className="font-display text-5xl leading-none text-[var(--text)] md:text-6xl">Choose a design that feels like you.</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--text-muted)]">
            Thoughtful wedding invitations with RSVP, maps, schedules, galleries, music and a guest experience designed to feel personal.
          </p>
        </section>

        <div className="mb-8 overflow-x-auto pb-2">
          <div className="flex min-w-max gap-3">
            {templateFilters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full border px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] transition ${
                  filter === activeFilter
                    ? "border-[var(--text)] bg-[var(--text)] text-white shadow-sm"
                    : "border-[var(--border)] bg-white/70 text-[var(--text-muted)] hover:bg-white"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-4 flex items-center justify-between text-sm text-[var(--text-muted)]">
          <span>{filteredTemplates.length} curated design{filteredTemplates.length > 1 ? "s" : ""}</span>
          <span>{activeFilter === "ALL" ? "Most loved" : activeFilter}</span>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredTemplates.map((template) => (
            <ProductCard key={template.id} template={template} />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
