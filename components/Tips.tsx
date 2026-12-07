import { Download } from "lucide-react";
import type { Tip } from "@/content/data";
import { slugify } from "@/lib/assistant";
import { publicFileExists, renderMarkdown } from "@/lib/markdown";

export default function Tips({ tips }: { tips: Tip[] }) {
  if (tips.length === 0) return null;

  return (
    <ul className="grid gap-4">
      {tips.map((tip) => (
        <li
          key={tip.title}
          id={slugify(tip.title)}
          className={`scroll-mt-28 target:ring-2 target:ring-[#117c84] ${
            tip.important
              ? "rounded-[20px] border border-rose-300 bg-rose-50 p-6 sm:p-7"
              : "reference-card p-6 sm:p-7"
          }`}
        >
          <h3 className="text-xl font-bold">{tip.title}</h3>
          <div
            className="md mt-3 overflow-x-auto"
            dangerouslySetInnerHTML={{ __html: renderMarkdown(tip.text) }}
          />
          {tip.pdf && publicFileExists(tip.pdf) && (
            <a href={tip.pdf} download className="btn-primary mt-5">
              <Download aria-hidden="true" size={16} /> Stáhnout PDF
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}
