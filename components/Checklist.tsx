"use client";

import { useEffect, useState } from "react";
import { Check, PartyPopper, Printer, RotateCcw } from "lucide-react";

/**
 * Tick-off list. Progress is remembered in this browser only (localStorage) –
 * nothing is sent anywhere. Ticks are stored by item text, so editing or
 * reordering items in data.ts never ticks the wrong line.
 */
/** Print only the card marked data-print-area (see @media print in globals.css). */
function printChecklist() {
  document.body.dataset.printArea = "";
  window.addEventListener("afterprint", () => delete document.body.dataset.printArea, { once: true });
  window.print();
}

export default function Checklist({ id, items, tone }: { id: string; items: string[]; tone: { bg: string; text: string } }) {
  const storageKey = `checklist:v1:${id}`;
  const [done, setDone] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
      if (Array.isArray(saved)) setDone(saved.filter((s) => items.includes(s)));
    } catch {
      // Storage unavailable (private mode…): the list still works, it just isn't remembered.
    }
  }, [storageKey, items]);

  function save(next: string[]) {
    setDone(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {}
  }

  const toggle = (item: string) => save(done.includes(item) ? done.filter((d) => d !== item) : [...done, item]);
  const count = done.length;
  const complete = count === items.length;

  return (
    <div className="mt-5">
      <div className="flex items-center gap-3" aria-live="polite">
        <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-ink/10">
          <div className={`h-full rounded-full transition-all duration-500 ${tone.bg}`} style={{ width: `${(count / items.length) * 100}%` }} />
        </div>
        <span className="shrink-0 text-sm font-bold text-ink-soft">
          {count} z {items.length} hotovo
        </span>
      </div>

      <ul className="mt-4 grid gap-2">
        {items.map((item) => {
          const checked = done.includes(item);
          return (
            <li key={item}>
              <label className={`flex min-h-14 cursor-pointer items-center gap-4 rounded-2xl border px-4 py-3 transition ${checked ? "border-transparent bg-ink/5" : "border-line bg-surface hover:border-ink/30"}`}>
                <input type="checkbox" checked={checked} onChange={() => toggle(item)} className="peer sr-only" />
                <span
                  aria-hidden="true"
                  className={`grid size-7 shrink-0 place-items-center rounded-lg border-2 transition peer-focus-visible:outline-3 peer-focus-visible:outline-brand ${checked ? `border-transparent ${tone.bg} text-white` : "border-ink/25 bg-surface"}`}
                >
                  {checked && <Check size={18} strokeWidth={3} />}
                </span>
                <span className={checked ? "text-ink-soft line-through decoration-ink/30" : "text-ink"}>{item}</span>
              </label>
            </li>
          );
        })}
      </ul>

      {complete && (
        <div role="status" className="mt-4 flex items-start gap-4 rounded-2xl bg-post-tint p-5 text-post">
          <PartyPopper aria-hidden="true" className="mt-0.5 shrink-0" />
          <div>
            <p className="font-display text-xl font-semibold">Máte vše připraveno!</p>
            <p className="text-ink">Ať operace dobře dopadne. Kdyby se cokoli změnilo, ozvěte se svému operačnímu pracovišti.</p>
          </div>
        </div>
      )}

      <div className="print-hidden mt-5 flex flex-wrap gap-3">
        <button type="button" onClick={printChecklist} className="btn-secondary">
          <Printer aria-hidden="true" size={18} /> Vytisknout seznam
        </button>
        {count > 0 && (
          <button type="button" onClick={() => save([])} className="inline-flex min-h-12 items-center gap-2 rounded-full px-4 font-bold text-ink-soft hover:text-ink">
            <RotateCcw aria-hidden="true" size={16} /> Začít znovu
          </button>
        )}
      </div>
    </div>
  );
}
