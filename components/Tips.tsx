import { AlertTriangle, Download, Phone } from "lucide-react";
import Checklist from "@/components/Checklist";
import type { Tip } from "@/content/data";
import { slugify } from "@/lib/assistant";
import { publicFileExists, renderMarkdown } from "@/lib/markdown";
import { BRAND_TONE, type Tone } from "@/lib/theme";

export default function Tips({ tips, tone = BRAND_TONE }: { tips: Tip[]; tone?: Tone }) {
  if (tips.length === 0) return null;

  return (
    <ul className="grid gap-4">
      {tips.map((tip) =>
        tip.important ? (
          <li key={tip.title} id={slugify(tip.title)} className="scroll-mt-28 rounded-[1.25rem] border-2 border-alert/40 bg-alert-tint p-6 sm:p-8">
            <h3 className="flex items-center gap-3 text-2xl font-semibold text-alert">
              <AlertTriangle aria-hidden="true" className="shrink-0" /> {tip.title}
            </h3>
            <div className="md mt-3 overflow-x-auto text-ink [&_a]:text-alert" dangerouslySetInnerHTML={{ __html: renderMarkdown(tip.text) }} />
            <div className="mt-5 flex flex-wrap gap-3">
              <a href="tel:155" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-alert px-6 font-bold text-white hover:brightness-110">
                <Phone aria-hidden="true" size={18} /> Volat 155
              </a>
              <a href="tel:112" className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-alert/40 bg-surface px-6 font-bold text-alert">
                <Phone aria-hidden="true" size={18} /> Volat 112
              </a>
            </div>
          </li>
        ) : (
          <li
            key={tip.title}
            id={slugify(tip.title)}
            data-print-area={tip.checklist ? "" : undefined}
            className={`card scroll-mt-28 border-l-[6px] p-6 sm:p-8 ${tone.edge}`}
          >
            <h3 className="text-2xl font-semibold">{tip.title}</h3>
            <div className="md mt-3 overflow-x-auto" dangerouslySetInnerHTML={{ __html: renderMarkdown(tip.text) }} />
            {tip.checklist && <Checklist id={slugify(tip.title)} items={tip.checklist} tone={{ bg: tone.bg, text: tone.text }} />}
            {tip.pdf && publicFileExists(tip.pdf) && (
              <a href={tip.pdf} download className="btn-primary mt-6">
                <Download aria-hidden="true" size={18} /> Stáhnout PDF
              </a>
            )}
          </li>
        ),
      )}
    </ul>
  );
}
