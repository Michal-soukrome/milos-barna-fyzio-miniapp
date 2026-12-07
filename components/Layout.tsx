"use client";

import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Assistant from "@/components/Assistant";
import { BOOKING_URL, SITUATIONS } from "@/content/data";

const navigation = [
  ...SITUATIONS.map((s) => ({ href: `/${s.slug}`, label: s.title })),
  { href: "/o-mne", label: "O mně" },
  { href: "/kontakt", label: "Kontakt" },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => setMenuOpen(false), [pathname]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  const links = (className: (active: boolean) => string) =>
    navigation.map(({ href, label }) => (
      <Link key={href} href={href} aria-current={isActive(href) ? "page" : undefined} className={className(isActive(href))}>
        {label}
      </Link>
    ));

  const bookingButton = (
    <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-primary min-h-10! px-4!">
      Objednat se <ArrowUpRight aria-hidden="true" size={16} />
    </a>
  );

  return (
    <div className="flex min-h-screen flex-col">
      <header className="safe-area-top sticky top-0 z-40 border-b border-[#e1ebe9] bg-white/95 text-[#172d3d] shadow-sm backdrop-blur">
        <div className="safe-area-inline mx-auto flex w-full max-w-7xl items-center justify-between gap-3 py-3">
          <Link href="/" className="flex min-w-0 items-center gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[14px] bg-[#123247] text-sm font-extrabold text-white" aria-hidden="true">MB</span>
            <span className="min-w-0">
              <span className="block truncate text-sm font-extrabold">MUDr. Miloš Barna, Ph.D.</span>
              <span className="block truncate text-[10px] font-bold uppercase tracking-[0.12em] text-[#5d7380]">Ortopedie · informace pro pacienty</span>
            </span>
          </Link>

          <nav aria-label="Hlavní navigace" className="hidden items-center gap-1 lg:flex">
            {links((active) => `rounded-lg px-3 py-2 text-sm font-semibold ${active ? "text-[#117c84]" : "text-[#49616e] hover:text-[#117c84]"}`)}
            <span className="ml-2">{bookingButton}</span>
          </nav>

          <button
            type="button"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#e6f4f2] text-[#123247] lg:hidden"
            aria-label={menuOpen ? "Zavřít menu" : "Otevřít menu"}
            aria-expanded={menuOpen}
            aria-controls="main-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>

        <nav
          id="main-nav"
          aria-label="Hlavní navigace"
          className={`mobile-navigation-panel safe-area-inline absolute inset-x-0 top-full flex-col gap-1 overflow-y-auto border-t border-[#e1ebe9] bg-white py-3 shadow-xl lg:hidden ${menuOpen ? "flex" : "hidden"}`}
        >
          {links((active) => `flex min-h-12 items-center rounded-lg px-4 text-base font-semibold ${active ? "bg-[#e6f4f2] text-[#096269]" : "hover:bg-[#e6f4f2]"}`)}
          <div className="mt-2 px-4">{bookingButton}</div>
        </nav>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="mt-12 bg-[#112d3e] text-sm text-slate-300">
        <div className="safe-area-inline mx-auto flex w-full max-w-7xl flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between">
          <span>MUDr. Miloš Barna, Ph.D. · Informace na webu nenahrazují vyšetření lékařem.</span>
          <Link href="/ochrana-osobnich-udaju" className="underline underline-offset-4 hover:text-white">Ochrana osobních údajů</Link>
        </div>
      </footer>

      <Assistant />
    </div>
  );
}
