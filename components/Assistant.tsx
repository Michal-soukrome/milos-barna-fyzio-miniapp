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
    el.style.boxShadow = "0 0 0 3px #0e6b66";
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
    <div className="fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-50 flex flex-col items-end gap-3 print:hidden">
      {open && (
        <section
          aria-label="Asistent"
          onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
          className="flex h-[min(36rem,calc(100dvh-7rem))] w-[min(25rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-[1.5rem] border border-line bg-paper shadow-[0_24px_60px_-20px_rgb(22_36_46/0.45)]"
        >
          <header className="flex items-center justify-between bg-ink px-5 py-4 text-paper">
            <div>
              <p className="font-display text-lg font-semibold">Máte dotaz?</p>
              <p className="text-sm text-paper/70">Najdu odpověď na tomto webu</p>
            </div>
            <button type="button" aria-label="Zavřít asistenta" onClick={() => setOpen(false)} className="rounded-full p-2 hover:bg-paper/10">
              <X aria-hidden="true" size={20} />
            </button>
          </header>

          <div aria-live="polite" className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((m, i) =>
              m.from === "user" ? (
                <p key={i} className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-brand px-4 py-2 text-white">{m.text}</p>
              ) : (
                <div key={i} className="max-w-[94%] space-y-2">
                  <p className="w-fit rounded-2xl rounded-bl-md bg-surface px-4 py-2.5 shadow-sm ring-1 ring-line">{m.answer.text}</p>
                  {m.answer.kind === "results" ? (
                    <ul className="space-y-1.5">
                      {m.answer.links.map((l) => (
                        <li key={l.href}>
                          <Link href={l.href} onClick={() => { setOpen(false); highlightTarget(l.href); }} className="block rounded-xl border border-line bg-surface px-3.5 py-2.5 hover:border-brand">
                            <span className="block font-bold text-brand">{l.title}</span>
                            <span className="block text-sm text-ink-soft">{l.subtitle}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : i === 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {SUGGESTIONS.map((s) => (
                        <button key={s} type="button" onClick={() => ask(s)} className="rounded-full border border-brand/40 bg-surface px-3.5 py-1.5 text-sm font-bold text-brand hover:bg-brand-tint">
                          {s}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      <Link href="/kontakt" onClick={() => setOpen(false)} className="rounded-full border border-line bg-surface px-4 py-2 text-sm font-bold hover:border-ink/30">Kontakt</Link>
                      <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-full bg-cta px-4 py-2 text-sm font-bold text-white hover:bg-cta-strong">
                        Objednat se <ArrowUpRight aria-hidden="true" size={15} />
                      </a>
                    </div>
                  )}
                </div>
              ),
            )}
            <div ref={endRef} />
          </div>

          <p className="border-t border-alert/20 bg-alert-tint px-4 py-2 text-sm text-alert">
            Akutní stav? Volejte <a href="tel:155" className="font-bold underline">155</a> nebo <a href="tel:112" className="font-bold underline">112</a>.
          </p>
          <form onSubmit={(e) => { e.preventDefault(); ask(input); }} className="flex gap-2 border-t border-line bg-surface p-3">
            <label htmlFor="assistant-input" className="sr-only">Váš dotaz</label>
            <input
              ref={inputRef}
              id="assistant-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={200}
              autoComplete="off"
              placeholder="Např. vykloubené rameno"
              className="min-w-0 flex-1 rounded-full border border-line bg-paper px-4 py-2.5"
            />
            <button type="submit" aria-label="Odeslat" className="grid size-11 shrink-0 place-items-center rounded-full bg-brand text-white hover:bg-brand-strong">
              <Send aria-hidden="true" size={18} />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        aria-label={open ? "Zavřít asistenta" : "Otevřít asistenta"}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flex h-14 items-center gap-2 rounded-full bg-brand pr-5 pl-4 font-bold text-white shadow-[0_12px_28px_-10px_rgb(14_107_102/0.7)] transition hover:bg-brand-strong max-sm:size-14 max-sm:justify-center max-sm:p-0"
      >
        {open ? <X aria-hidden="true" /> : <MessageCircle aria-hidden="true" />}
        <span className="max-sm:sr-only">{open ? "Zavřít" : "Máte dotaz?"}</span>
      </button>
    </div>
  );
}