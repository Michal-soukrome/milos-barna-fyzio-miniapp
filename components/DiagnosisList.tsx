import Link from "next/link";
import type { Diagnosis } from "@/content/data";

export default function DiagnosisList({ diagnoses }: { diagnoses: Diagnosis[] }) {
  return (
    <ul className="grid gap-3 md:grid-cols-2">
      {diagnoses.map((d) => {
        const body = (
          <>
            <h3 className="font-bold">{d.title}</h3>
            <p className="mt-1 text-sm leading-6 text-[#5d7380]">{d.summary}</p>
            {d.page && (
              <span className="mt-3 inline-block text-sm font-bold text-[#117c84]">
                Podrobně: je nutná operace? ↗
              </span>
            )}
          </>
        );
        return (
          <li key={d.title}>
            {d.page ? (
              <Link href={`/diagnozy/${d.page}`} className="reference-card card-link block h-full p-5">
                {body}
              </Link>
            ) : (
              <div className="reference-card h-full p-5">{body}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
