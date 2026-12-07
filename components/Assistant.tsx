"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, MessageCircle, Send, X } from "lucide-react";
import { BOOKING_URL } from "@/content/data";
import { answer, type AssistantAnswer } from "@/lib/assistant";

type Message = { from: "user"; text: string } | { from: "bot"; answer: AssistantAnswer };

const WELCOME: Message = {
  from: "bot",
  answer: { kind: "none", text: "Dobrý den, s čím vám mohu pomoci? Napište, co vás trápí, nebo vyberte:" },
};
const SUGGESTIONS = ["Bolí mě koleno", "Co potřebuji před operací?", "Jsem po operaci a mám otok"];

/**
 * Briefly outline the card a link points to (#anchor). CSS :target doesn't
 * update on client-side navigation, so wait for the element and style it here.
 */
function highlightTarget(href: string) {
  const id = href.split("#")[1];
  if (!id) return;
  let tries = 0;
  const timer = window.setInterval(() => {
    const el = document.getElementById(decodeURIComponent(id));
    if (!el && ++tries < 40) return;
    window.clearInterval(timer);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    el.style.transition = "box-shadow 0.4s";
    el.style.boxShadow = "0 0 0 3px #117c84";
    window.setTimeout(() => (el.style.boxShadow = ""), 2200);
  }, 50);
}

/**
 * Floating site assistant. Answers come from lib/assistant.ts and are computed
 * in the browser – questions are never sent anywhere.
 */
export default function Assistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([WELCOME]);
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [messages, open]);

  function ask(question: string) {
    const text = question.trim();
    if (!text) return;
    setMessages((m) => [...m, { from: "user", text }, { from: "bot", answer: answer(text) }]);
    setInput("");
  }

  return (
    <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] z-50 flex flex-col items-end gap-3 print:hidden">
      {open && (
        <section
          aria-label="Asistent"
          onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
          className="flex h-[min(34rem,calc(100dvh-7rem))] w-[min(24rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-[#dfe9e8] bg-white shadow-2xl"
        >
          <header className="flex items-center justify-between bg-[#123247] px-5 py-3 text-white">
            <div>
              <p className="font-bold">Asistent</p>
              <p className="text-xs text-teal-100">Najde informace na tomto webu</p>
            </div>
            <button type="button" aria-label="Zavřít asistenta" onClick={() => setOpen(false)} className="rounded-lg p-2 hover:bg-white/10">
              <X aria-hidden="true" size={18} />
            </button>
          </header>

          <div aria-live="polite" className="flex-1 space-y-3 overflow-y-auto bg-[#f6f9f8] p-4 text-sm">
            {messages.map((m, i) =>
              m.from === "user" ? (
                <p key={i} className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-[#117c84] px-4 py-2 text-white">{m.text}</p>
              ) : (
                <div key={i} className="max-w-[92%] space-y-2">
                  <p className="w-fit rounded-2xl rounded-bl-md bg-white px-4 py-2 leading-6 shadow-sm">{m.answer.text}</p>
                  {m.answer.kind === "results" ? (
                    <ul className="space-y-1.5">
                      {m.answer.links.map((l) => (
                        <li key={l.href}>
                          <Link href={l.href} onClick={() => { setOpen(false); highlightTarget(l.href); }} className="block rounded-xl border border-[#dfe9e8] bg-white px-3 py-2 hover:border-[#99d6d2]">
                            <span className="block font-semibold text-[#096269]">{l.title}</span>
                            <span className="block text-xs text-[#5d7380]">{l.subtitle}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : i === 0 ? (
                    <div className="flex flex-wrap gap-1.5">
                      {SUGGESTIONS.map((s) => (
                        <button key={s} type="button" onClick={() => ask(s)} className="rounded-full border border-[#99d6d2] bg-white px-3 py-1.5 text-xs font-semibold text-[#096269] hover:bg-[#e6f4f2]">
                          {s}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      <Link href="/kontakt" onClick={() => setOpen(false)} className="rounded-xl border border-[#ccdadd] bg-white px-3 py-2 text-xs font-bold hover:bg-[#e9f4f2]">Kontakt</Link>
                      <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-xl bg-[#117c84] px-3 py-2 text-xs font-bold text-white hover:bg-[#096269]">
                        Objednat se <ArrowUpRight aria-hidden="true" size={14} />
                      </a>
                    </div>
                  )}
                </div>
              ),
            )}
            <div ref={endRef} />
          </div>

          <p className="border-t border-rose-200 bg-rose-50 px-4 py-2 text-xs text-rose-950">
            Akutní stav? Volejte <a href="tel:155" className="font-bold underline">155</a> nebo <a href="tel:112" className="font-bold underline">112</a>.
          </p>
          <form onSubmit={(e) => { e.preventDefault(); ask(input); }} className="flex gap-2 border-t border-[#dfe9e8] p-3">
            <label htmlFor="assistant-input" className="sr-only">Váš dotaz</label>
            <input
              ref={inputRef}
              id="assistant-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={200}
              autoComplete="off"
              placeholder="Např. vykloubené rameno"
              className="min-w-0 flex-1 rounded-xl border border-[#ccdadd] px-3 py-2 text-sm"
            />
            <button type="submit" aria-label="Odeslat" className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#117c84] text-white hover:bg-[#096269]">
              <Send aria-hidden="true" size={16} />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        aria-label={open ? "Zavřít asistenta" : "Otevřít asistenta"}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="grid h-14 w-14 place-items-center rounded-full bg-[#117c84] text-white shadow-xl transition hover:scale-105 hover:bg-[#096269]"
      >
        {open ? <X aria-hidden="true" /> : <MessageCircle aria-hidden="true" />}
      </button>
    </div>
  );
}
