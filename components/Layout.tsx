"use client";

import Link from "next/link";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Assistant from "@/components/Assistant";
import Container from "@/components/Container";
import { BOOKING_URL, SITUATIONS } from "@/content/data";
import { SITUATION_TONE } from "@/lib/theme";

const navigation = [
  ...SITUATIONS.map((s) => ({ href: `/${s.slug}`, label: s.title, dot: SITUATION_TONE[s.slug].bg })),
  { href: "/o-mne", label: "O mně", dot: undefined },
  { href: "/kontakt", label: "Kontakt", dot: undefined },
];

function Logo() {
  return (
    <Link href="/" className="group flex min-w-0 items-center gap-3">
      <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-ink font-display text-lg font-semibold text-paper transition group-hover:bg-brand">
        MB
      </span>
      <span className="min-w-0 leading-tight">
        <span className="block truncate font-display text-[1.05rem] font-semibold">MUDr. Miloš Barna, Ph.D.</span>
        <span className="block truncate text-xs text-ink-soft">Ortopedie · koleno, kyčel, rameno</span>
      </span>
    </Link>
  );
}

export default function Layout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => setMenuOpen(false), [pathname]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  const booking = (className = "") => (
    <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className={`btn-cta ${className}`}>
      Objednat se <ArrowUpRight aria-hidden="true" size={18} />
    </a>
  );

  return (
    <div className="flex min-h-screen flex-col">
      <header className="safe-area-top sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur-md">
        <Container className="flex items-center justify-between gap-4 py-3">
          <Logo />

          <nav aria-label="Hlavní navigace" className="hidden items-center gap-1 lg:flex">
            {navigation.map(({ href, label, dot }) => (
              <Link
                key={href}
                href={href}
                aria-current={isActive(href) ? "page" : undefined}
                className={`flex items-center gap-2 rounded-full px-3 py-2 text-[0.95rem] font-bold transition ${isActive(href) ? "bg-surface text-ink shadow-sm ring-1 ring-line" : "text-ink-soft hover:text-ink"}`}
              >
                {dot && <span aria-hidden="true" className={`size-2 rounded-full ${dot}`} />}
                {label}
              </Link>
            ))}
            <span className="ml-3">{booking("min-h-11 px-5")}</span>
          </nav>

          <button
            type="button"
            className="grid size-11 shrink-0 place-items-center rounded-full bg-surface ring-1 ring-line lg:hidden"
            aria-label={menuOpen ? "Zavřít menu" : "Otevřít menu"}
            aria-expanded={menuOpen}
            aria-controls="main-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </Container>

        <nav
          id="main-nav"
          aria-label="Hlavní navigace"
          className={`mobile-navigation-panel safe-area-inline absolute inset-x-0 top-full flex-col gap-1 overflow-y-auto border-t border-line bg-paper py-4 shadow-xl lg:hidden ${menuOpen ? "flex" : "hidden"}`}
        >
          {navigation.map(({ href, label, dot }) => (
            <Link
              key={href}
              href={href}
              aria-current={isActive(href) ? "page" : undefined}
              className={`flex min-h-14 items-center gap-3 rounded-2xl px-4 text-lg font-bold ${isActive(href) ? "bg-surface ring-1 ring-line" : "hover:bg-surface"}`}
            >
              <span aria-hidden="true" className={`size-2.5 rounded-full ${dot ?? "bg-ink/20"}`} />
              {label}
            </Link>
          ))}
          <div className="mt-3 px-1">{booking("w-full")}</div>
        </nav>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="mt-16 bg-ink text-paper/80">
        <Container className="grid gap-10 py-12 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <p className="font-display text-2xl font-semibold text-paper">MUDr. Miloš Barna, Ph.D.</p>
            <p className="mt-2 max-w-sm">Ortopedie – koleno, kyčel, rameno. Srozumitelné informace před operací i po ní.</p>
            <div className="mt-5">{booking()}</div>
          </div>
          <nav aria-label="Navigace v zápatí">
            <p className="eyebrow text-paper/50">Co řešíte</p>
            <ul className="mt-3 space-y-2">
              {navigation.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="hover:text-paper hover:underline">{label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="eyebrow text-paper/50">Akutní stav</p>
            <p className="mt-3">Při ohrožení života nečekejte na web:</p>
            <div className="mt-3 flex gap-2">
              <a href="tel:155" className="inline-flex items-center gap-2 rounded-full bg-alert px-4 py-2 font-bold text-white hover:brightness-110">
                <Phone aria-hidden="true" size={16} /> 155
              </a>
              <a href="tel:112" className="inline-flex items-center gap-2 rounded-full bg-paper/10 px-4 py-2 font-bold text-paper hover:bg-paper/20">
                <Phone aria-hidden="true" size={16} /> 112
              </a>
            </div>
          </div>
        </Container>
        <div className="border-t border-paper/10">
          <Container className="flex flex-col gap-2 py-5 text-sm text-paper/60 sm:flex-row sm:justify-between">
            <span>Informace na webu jsou obecné a nenahrazují vyšetření lékařem.</span>
            <Link href="/ochrana-osobnich-udaju" className="underline underline-offset-4 hover:text-paper">Ochrana osobních údajů</Link>
          </Container>
        </div>
      </footer>

      <Assistant />
    </div>
  );
}
