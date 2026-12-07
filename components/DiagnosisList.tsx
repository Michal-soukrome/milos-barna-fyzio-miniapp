"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import type { Diagnosis } from "@/content/data";
import { normalize, slugify } from "@/lib/assistant";

type Group = { title?: string; diagnoses: Diagnosis[] };
/** Colour classes only – functions (icons) can't be passed to a client component. */
type ToneClasses = { text: string; tint: string };

/** Diagnosis cards, grouped by body part, with a search box once the list gets long. */
export default function DiagnosisList({ groups, tone }: { groups: Group[]; tone: ToneClasses }) {
  const [query, setQuery] = useState("");
  const total = groups.reduce((n, g) => n + g.diagnoses.length, 0);
  const q = normalize(query.trim());
  const filtered = groups
    .map((g) => ({ ...g, diagnoses: q ? g.diagnoses.filter((d) => normalize(`${d.title} ${d.summary}`).includes(q)) : g.diagnoses }))
    .filter((g) => g.diagnoses.length > 0);

  return (
    <div>
      {total > 6 && (
        <label className="relative mt-6 block max-w-md">
          <span className="sr-only">Hledat v diagnózách</span>
          <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-ink-soft" size={20} />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Hledat mezi ${total} diagnózami…`}
            className="min-h-13 w-full rounded-full border border-line bg-surface pr-4 pl-12 text-ink placeholder:text-ink-soft/70"
          />
        </label>
      )}

      {filtered.length === 0 && (
        <p role="status" className="mt-6 text-ink-soft">
          Nic jsme nenašli. Zkuste jiné slovo, zeptejte se asistenta vpravo dole, nebo{" "}
          <Link href="/kontakt" className="font-bold text-brand underline">nás kontaktujte</Link>.
        </p>
      )}

      {filtered.map((group) => (
        <div key={group.title ?? "all"} className="mt-8">
          {group.title && <h3 className={`mb-4 text-2xl font-semibold ${tone.text}`}>{group.title}</h3>}
          <ul className="grid gap-3 md:grid-cols-2">
            {group.diagnoses.map((d) => {
              const body = (
                <>
                  <span className="block font-bold text-ink">{d.title}</span>
                  <span className="mt-1 block text-[0.95rem] text-ink-soft">{d.summary}</span>
                  {d.page && (
                    <span className={`mt-4 inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-bold ${tone.tint} ${tone.text}`}>
                      {d.afterSurgery ? "Rehabilitace a návrat – podrobně" : "Je nutná operace? Přečtěte si víc"}
                      <ArrowRight aria-hidden="true" size={16} />
                    </span>
                  )}
                </>
              );
              return (
                <li key={d.title} id={slugify(d.title)} className="scroll-mt-28 rounded-[1.25rem] target:ring-3 target:ring-brand">
                  {d.page ? (
                    <Link href={`/diagnozy/${d.page}`} className="card card-link block h-full p-5">{body}</Link>
                  ) : (
                    <div className="card h-full p-5">{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}
