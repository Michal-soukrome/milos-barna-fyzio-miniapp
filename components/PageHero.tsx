import Link from "next/link";
import { Check } from "lucide-react";
import Container from "@/components/Container";
import { BRAND_TONE, type Tone } from "@/lib/theme";

type Crumb = { label: string; href: string };

/**
 * Light, tinted page header. `tone` carries the situation colour; `step` shows
 * where the visitor is in the 1-2-3 flow (situation → body part → advice).
 */
export default function PageHero({
  crumbs,
  title,
  description,
  tone = BRAND_TONE,
  step,
  actions,
}: {
  crumbs: [...Crumb[], { label: string; href?: never }];
  title: string;
  description?: string;
  tone?: Tone;
  step?: { current: 1 | 2 | 3; situation?: string };
  actions?: React.ReactNode;
}) {
  const Icon = tone.icon;
  return (
    <header className={`full-bleed relative overflow-hidden ${tone.tint}`}>
      <Icon aria-hidden="true" strokeWidth={1} className={`pointer-events-none absolute -right-10 -bottom-16 size-72 opacity-[0.07] sm:size-96 ${tone.text}`} />
      <Container className="relative py-8 sm:py-12">
        <nav aria-label="Drobečková navigace" className="text-sm text-ink-soft">
          {[{ label: "Úvod", href: "/" }, ...crumbs].map((crumb, i, all) => (
            <span key={crumb.label}>
              {i > 0 && <span aria-hidden="true" className="mx-1.5 opacity-50">/</span>}
              {crumb.href && i < all.length - 1 ? (
                <Link href={crumb.href} className="underline-offset-2 hover:underline">{crumb.label}</Link>
              ) : (
                <span aria-current="page" className="font-bold text-ink">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        {step && <Stepper {...step} tone={tone} />}

        <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-3xl">
            <h1 className="text-[2.25rem] leading-[1.1] font-semibold sm:text-5xl">{title}</h1>
            {description && <p className="mt-4 text-lg text-ink-soft">{description}</p>}
          </div>
          {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
        </div>
      </Container>
    </header>
  );
}

const STEPS = ["Situace", "Oblast", "Doporučení"] as const;

function Stepper({ current, situation, tone }: { current: 1 | 2 | 3; situation?: string; tone: Tone }) {
  const hrefs = ["/", situation ? `/${situation}` : undefined];
  return (
    <ol aria-label="Kde se nacházíte" className="mt-5 flex flex-wrap items-center gap-2 text-sm font-bold">
      {STEPS.map((label, i) => {
        const n = i + 1;
        const done = n < current;
        const active = n === current;
        const badge = (
          <span className={`grid size-6 place-items-center rounded-full text-xs ${active || done ? `${tone.bg} text-white` : "bg-surface text-ink-soft ring-1 ring-line"}`}>
            {done ? <Check aria-hidden="true" size={14} strokeWidth={3} /> : n}
          </span>
        );
        const content = (
          <>
            {badge}
            <span className={active ? "text-ink" : "text-ink-soft"}>{label}</span>
          </>
        );
        return (
          <li key={label} className="flex items-center gap-2" aria-current={active ? "step" : undefined}>
            {i > 0 && <span aria-hidden="true" className="h-px w-5 bg-ink/20" />}
            {done && hrefs[i] ? (
              <Link href={hrefs[i]!} className="flex items-center gap-2 rounded-full pr-1 hover:underline">{content}</Link>
            ) : (
              <span className="flex items-center gap-2">{content}</span>
            )}
          </li>
        );
      })}
    </ol>
  );
}
