"use client";

import { useState } from "react";
import { CONTACT_TOPICS, MAX_MESSAGE } from "@/lib/contact";

type State = "idle" | "sending" | "done" | "error";

export function ContactForm() {
  const [state, setState] = useState<State>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: f.get("name"), email: f.get("email"), topic: f.get("topic"), message: f.get("message"), website: f.get("website") }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (res.ok && data.ok) setState("done");
      else {
        setError(data.error ?? "No pudimos enviar tu mensaje.");
        setState("error");
      }
    } catch {
      setError("Sin conexión. Intenta de nuevo.");
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <div className="notice notice--ok" role="status">
        <strong>Mensaje enviado.</strong> Te responderemos al correo que indicaste.
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <label>
        Tu nombre
        <input type="text" name="name" autoComplete="name" required maxLength={100} />
      </label>
      <label>
        Tu correo
        <input type="email" name="email" autoComplete="email" required maxLength={254} placeholder="tucorreo@ejemplo.com" />
      </label>
      <label>
        ¿Sobre qué es?
        <select name="topic" required defaultValue="">
          <option value="" disabled>
            Elige un tema
          </option>
          {CONTACT_TOPICS.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      </label>
      <label>
        Mensaje
        <textarea name="message" rows={5} required maxLength={MAX_MESSAGE} />
      </label>
      <div className="hp" aria-hidden="true">
        <label>
          No llenar
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {state === "error" && (
        <p className="notice notice--err" role="alert">
          {error}
        </p>
      )}
      <button className="btn" type="submit" disabled={state === "sending"}>
        {state === "sending" ? "Enviando…" : "Enviar mensaje"}
      </button>
    </form>
  );
}
