"use client";

import { useEffect, useRef, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { Share, X } from "lucide-react";

type SendState = "idle" | "sending" | "sent" | "error";

/**
 * "Sdílet" button → dialog with a QR code of the page and, when Resend is
 * configured, a form that e-mails the link (see app/api/send/route.ts).
 */
export default function ShareButton({ path, title, emailEnabled }: { path: string; title: string; emailEnabled: boolean }) {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<"qr" | "email">("qr");
  const [url, setUrl] = useState(path);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => setUrl(`${window.location.origin}${path}`), [path]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && dialog && !dialog.open) dialog.showModal();
  }, [open]);

  return (
    <>
      <button type="button" aria-haspopup="dialog" onClick={() => setOpen(true)} className="btn-secondary gap-2">
        <Share aria-hidden="true" size={16} /> Sdílet
      </button>

      {open && (
        <dialog
          ref={dialogRef}
          aria-label={`Sdílet: ${title}`}
          onClose={() => setOpen(false)}
          onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
          className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl p-0 shadow-2xl backdrop:bg-slate-950/60"
        >
          <div className="relative p-6">
            <button type="button" aria-label="Zavřít" onClick={() => dialogRef.current?.close()} className="absolute right-3 top-3 rounded-lg p-2 hover:bg-slate-100">
              <X aria-hidden="true" size={18} />
            </button>
            <h2 className="pr-10 text-xl font-bold">{title}</h2>

            {emailEnabled && (
              <div className="mt-5 flex gap-1 rounded-xl bg-slate-100 p-1">
                {(["qr", "email"] as const).map((t) => (
                  <button key={t} type="button" onClick={() => setTab(t)} className={`flex-1 rounded-lg py-2 text-sm font-semibold ${tab === t ? "bg-white text-[#117c84] shadow-sm" : "text-slate-500"}`}>
                    {t === "qr" ? "QR kód" : "Poslat e-mailem"}
                  </button>
                ))}
              </div>
            )}

            <div className="mt-5">
              {tab === "qr" ? (
                <div className="flex flex-col items-center rounded-2xl bg-[#f4f8f7] px-4 py-8">
                  <QRCodeSVG value={url} size={200} level="M" fgColor="#123247" bgColor="transparent" />
                  <p className="mt-3 break-all text-center text-xs text-slate-500">{url}</p>
                </div>
              ) : (
                <EmailForm path={path} />
              )}
            </div>
          </div>
        </dialog>
      )}
    </>
  );
}

function EmailForm({ path }: { path: string }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<SendState>("idle");
  const [error, setError] = useState("");

  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    try {
      const res = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, path, website: String(new FormData(e.currentTarget).get("website") ?? "") }),
      });
      if (res.ok) return setState("sent");
      setError((await res.json().catch(() => null))?.error ?? "Odeslání se nepodařilo.");
    } catch {
      setError("Nepodařilo se spojit se serverem.");
    }
    setState("error");
  }

  if (state === "sent") {
    return (
      <div className="rounded-2xl bg-[#e6f4f2] px-4 py-6 text-center">
        <p className="font-semibold text-[#096269]">Odesláno na {email}</p>
        <button type="button" onClick={() => { setState("idle"); setEmail(""); }} className="mt-3 text-sm underline">
          Poslat dalšímu pacientovi
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={send} className="rounded-2xl bg-[#f4f8f7] p-4">
      <label htmlFor="share-email" className="text-sm font-semibold">E-mail pacienta</label>
      <input id="share-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="pacient@example.com" className="mt-1 w-full rounded-lg border border-[#ccdadd] bg-white px-3 py-2.5 text-sm" />
      {/* Honeypot: hidden from people, bots fill it in. */}
      <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
        <input name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <p className="mt-3 text-xs leading-5 text-slate-500">
        E-mail doručí služba Resend (USA), která uvidí adresu i odkaz – z odkazu může být patrné zdravotní téma.
        Nechcete-li to, použijte QR kód. <a href="/ochrana-osobnich-udaju" className="underline">Více o zpracování údajů</a>
      </p>
      <button type="submit" disabled={state === "sending"} className="btn-primary mt-3 w-full disabled:opacity-60">
        {state === "sending" ? "Odesílám…" : "Odeslat"}
      </button>
      {state === "error" && <p className="mt-2 text-sm text-rose-700">{error}</p>}
    </form>
  );
}
