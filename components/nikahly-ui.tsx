import Link from "next/link";
import { ChevronDown, MapPin, Music4, Sparkles } from "lucide-react";
import { brandConfig, type TemplateItem } from "@/lib/site-data";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[rgba(248,246,241,0.82)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 text-sm font-semibold tracking-[0.18em] text-[var(--text)]">
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-white/70 text-[10px]">N</span>
          {brandConfig.name}
        </Link>

        <nav className="hidden items-center gap-8 text-sm text-[var(--text-muted)] lg:flex">
          <Link href="/digital" className="transition hover:text-[var(--text)]">Digital Invitations</Link>
          <Link href="/printed-cards" className="transition hover:text-[var(--text)]">Printed Cards</Link>
          <Link href="/motion-invitations" className="transition hover:text-[var(--text)]">Motion Invitations</Link>
          <Link href="/pricing" className="transition hover:text-[var(--text)]">Pricing</Link>
          <Link href="/faq" className="transition hover:text-[var(--text)]">FAQ</Link>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link href="/login" className="hidden rounded-full border border-[var(--border)] px-4 py-2 text-sm text-[var(--text)] transition hover:bg-white/60 sm:inline-flex">
            Login
          </Link>
          <Link href="/create/luna" className="inline-flex rounded-full bg-[var(--text)] px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-[var(--accent)]">
            CREATE INVITATION
          </Link>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-24 border-t border-[var(--border)] bg-[#F2EEE7]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="mb-6 text-sm font-semibold tracking-[0.18em] text-[var(--text)]">{brandConfig.name}</div>
          <p className="max-w-xs text-sm leading-7 text-[var(--text-muted)]">
            Beautiful invitations for beautiful beginnings, designed for modern Malaysian weddings.
          </p>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-[var(--text)]">Explore</h3>
          <ul className="space-y-3 text-sm text-[var(--text-muted)]">
            <li><Link href="/digital">Digital invitations</Link></li>
            <li><Link href="/printed-cards">Printed cards</Link></li>
            <li><Link href="/motion-invitations">Motion invitations</Link></li>
            <li><Link href="/pricing">Pricing</Link></li>
            <li><Link href="/faq">FAQ</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-[var(--text)]">Support</h3>
          <ul className="space-y-3 text-sm text-[var(--text-muted)]">
            <li><Link href="/login">Login</Link></li>
            <li><Link href="/register">Register</Link></li>
            <li><Link href="/admin">Admin</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-[var(--text)]">Contact</h3>
          <p className="text-sm text-[var(--text-muted)]">hello@nikahly.my</p>
          <p className="mt-2 text-sm text-[var(--text-muted)]">+6012-3456789</p>
        </div>
      </div>
    </footer>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-10">
      <p className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-[var(--accent)]">{eyebrow}</p>
      <h2 className="font-display text-4xl text-[var(--text)] md:text-5xl">{title}</h2>
      {description ? <p className="mt-3 max-w-2xl text-base text-[var(--text-muted)]">{description}</p> : null}
    </div>
  );
}

export function ProductCard({ template }: { template: TemplateItem }) {
  return (
    <article className="group overflow-hidden rounded-[24px] border border-[var(--border)] bg-white/80 shadow-[0_20px_40px_rgba(38,34,31,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_25px_50px_rgba(38,34,31,0.08)]">
      <div className="overflow-hidden">
        <div
          className="relative h-72 overflow-hidden"
          style={{ background: `linear-gradient(140deg, ${template.palette.background} 0%, ${template.palette.card} 100%)` }}
        >
          <div className="absolute inset-0 transition duration-500 group-hover:scale-105" style={{ background: `linear-gradient(180deg, rgba(255,255,255,0.2), transparent)` }} />
          <div className="absolute left-1/2 top-1/2 h-[80%] w-[52%] -translate-x-1/2 -translate-y-1/2 rounded-[24px] border border-black/5 bg-white/60 shadow-xl backdrop-blur-sm">
            <div className="flex h-full flex-col px-5 py-6 text-left">
              <div className="mb-6 flex items-center justify-between text-[9px] font-medium uppercase tracking-[0.18em] text-[var(--text-muted)]">
                <span>{template.name}</span>
                <span>{template.category}</span>
              </div>
              <div className="flex-1">
                <div className="font-display text-3xl leading-none text-[var(--text)]">Aiman</div>
                <div className="font-display text-3xl leading-none text-[var(--text)]">&amp; Farah</div>
                <div className="mt-4 text-[10px] uppercase tracking-[0.24em] text-[var(--accent)]">08 . 05 . 2027</div>
              </div>
              <div className="mt-6 flex items-center justify-between text-[8px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                <span>Majlis</span>
                <span>RSVP</span>
              </div>
            </div>
          </div>
          <div className="absolute right-4 top-4 rounded-full border border-white/60 bg-white/80 px-2 py-1 text-[9px] font-medium uppercase tracking-[0.18em] text-[var(--text)]">{template.badge}</div>
        </div>
      </div>

      <div className="space-y-4 p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-[2rem] leading-none text-[var(--text)]">{template.name}</h3>
            <p className="mt-2 text-sm text-[var(--text-muted)]">{template.category}</p>
          </div>
          <span className="rounded-full bg-[var(--surface)] px-2.5 py-1 text-[9px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
            {template.style.split(" ")[0]}
          </span>
        </div>

        <div className="flex gap-2">
          <Link href={`/digital/${template.slug}`} className="flex-1 rounded-full border border-[var(--border)] px-3 py-2 text-center text-sm font-medium text-[var(--text)] transition hover:bg-[var(--surface)]">
            Preview
          </Link>
          <Link href={`/create/${template.slug}`} className="flex-1 rounded-full bg-[var(--text)] px-3 py-2 text-center text-sm font-medium text-white transition hover:bg-[var(--accent)]">
            Choose
          </Link>
        </div>
      </div>
    </article>
  );
}

export function PricingCard({ plan }: { plan: (typeof import("@/lib/site-data").pricingPlans)[number] }) {
  return (
    <div className={`rounded-[24px] border ${plan.popular ? "border-[var(--accent)] bg-white shadow-[0_18px_45px_rgba(130,107,88,0.12)]" : "border-[var(--border)] bg-white/80"} p-7`}>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-xl font-semibold tracking-[0.08em] text-[var(--text)]">{plan.name}</h3>
        {plan.popular ? <span className="rounded-full bg-[var(--surface)] px-2 py-1 text-[10px] uppercase tracking-[0.16em] text-[var(--accent)]">Popular</span> : null}
      </div>
      <div className="mb-6 flex items-end gap-2">
        <div className="font-display text-5xl leading-none text-[var(--text)]">RM{plan.price}</div>
      </div>
      <p className="mb-6 text-sm leading-6 text-[var(--text-muted)]">{plan.description}</p>
      <ul className="space-y-3 text-sm text-[var(--text)]">
        {plan.includes.map((item) => (
          <li key={item} className="flex gap-3">
            <span className="mt-0.5 text-[var(--accent)]">✓</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <Link href="/create/luna" className="mt-7 inline-flex w-full items-center justify-center rounded-full bg-[var(--text)] px-5 py-3 text-sm font-medium text-white transition hover:bg-[var(--accent)]">
        Choose plan
      </Link>
    </div>
  );
}

export function FAQAccordion() {
  return (
    <div className="space-y-3">
      {[
        "Apa itu kad kahwin digital?",
        "Bagaimana RSVP berfungsi?",
        "Boleh ubah design selepas pembayaran?",
        "Berapa lama jemputan aktif?",
      ].map((item, index) => (
        <details key={item} open={index === 0} className="rounded-[20px] border border-[var(--border)] bg-white/80 px-5 py-4">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-medium text-[var(--text)]">
            {item}
            <ChevronDown className="h-4 w-4 text-[var(--accent)]" />
          </summary>
          <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--text-muted)]">
            Nikahly membolehkan anda mempunyai jemputan perkahwinan digital yang elegan, mudah dikongsi dan dilengkapi dengan RSVP, lokasi, jadual, galeri, dan muzik.
          </p>
        </details>
      ))}
    </div>
  );
}

export function EmptyState({ title, body, action }: { title: string; body: string; action?: string }) {
  return (
    <div className="rounded-[24px] border border-dashed border-[var(--border)] bg-white/70 p-10 text-center">
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--surface)] text-[var(--accent)]">
        <Sparkles className="h-6 w-6" />
      </div>
      <h3 className="font-display text-3xl text-[var(--text)]">{title}</h3>
      <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[var(--text-muted)]">{body}</p>
      {action ? (
        <Link href="/create/luna" className="mt-6 inline-flex rounded-full bg-[var(--text)] px-5 py-3 text-sm font-medium text-white transition hover:bg-[var(--accent)]">
          {action}
        </Link>
      ) : null}
    </div>
  );
}

export function DashboardStat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-[20px] border border-[var(--border)] bg-white/80 p-5">
      <div className="font-display text-4xl text-[var(--text)]">{value}</div>
      <p className="mt-2 text-sm text-[var(--text-muted)]">{label}</p>
    </div>
  );
}

export function MiniInvitationCard({ template }: { template: TemplateItem }) {
  return (
    <div className="rounded-[22px] border border-[var(--border)] bg-white/80 p-4">
      <div
        className="mb-4 rounded-[18px] px-4 py-5"
        style={{ background: `linear-gradient(140deg, ${template.palette.background}, ${template.palette.card})` }}
      >
        <div className="text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">{template.name}</div>
        <div className="mt-3 font-display text-3xl leading-none text-[var(--text)]">Aiman <span className="mx-2">&amp;</span> Farah</div>
      </div>
      <div className="flex items-center justify-between text-sm text-[var(--text-muted)]">
        <span>{template.style}</span>
        <span>Design</span>
      </div>
    </div>
  );
}

export function PhonePreview({ template }: { template: TemplateItem }) {
  return (
    <div className="relative mx-auto w-full max-w-[320px] rounded-[36px] border border-[var(--border)] bg-[#1d1b1a] p-3 shadow-[0_32px_80px_rgba(38,34,31,0.12)]">
      <div className="overflow-hidden rounded-[28px] bg-white">
        <div className="px-5 pb-4 pt-6" style={{ background: `linear-gradient(135deg, ${template.palette.background}, ${template.palette.card})` }}>
          <div className="mb-5 flex items-center justify-between text-[9px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
            <span>Walimatulurus</span>
            <span>08.05.2027</span>
          </div>
          <div className="font-display text-[2.1rem] leading-[0.9] text-[var(--text)]">Aiman</div>
          <div className="font-display text-[2.1rem] leading-[0.9] text-[var(--text)]">&amp; Farah</div>
          <div className="mt-4 h-px w-full bg-black/10" />
          <div className="mt-4 flex items-center justify-between text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
            <span><MapPin className="mr-1 inline h-3 w-3" /> Dewan Mutiara</span>
            <span><Music4 className="mr-1 inline h-3 w-3" /> Music</span>
          </div>
        </div>
        <div className="space-y-3 px-5 pb-6 pt-4">
          <div className="rounded-full bg-[var(--surface)] px-3 py-2 text-center text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">Buka Jemputan</div>
          <div className="rounded-[16px] bg-[#f2ece6] px-3 py-3 text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">RSVP · Lokasi · Galeri</div>
        </div>
      </div>
    </div>
  );
}
