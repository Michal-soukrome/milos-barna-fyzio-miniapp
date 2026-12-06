"use client";

export default function PrintButton() {
  return <button type="button" onClick={() => window.print()} className="no-print inline-flex min-h-12 items-center rounded-xl bg-[#117c84] px-5 text-sm font-bold text-white hover:bg-[#096269]">Vytisknout / uložit jako PDF ↗</button>;
}
