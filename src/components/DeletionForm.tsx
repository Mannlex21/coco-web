"use client";

import { useState } from "react";
import { DELETION_APPS, MAX_REASON } from "@/lib/deletion";

type State = "idle" | "sending" | "done" | "error";

export function DeletionForm() {
  const [state, setState] = useState<State>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/eliminar-cuenta", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: form.get("email"),
          app: form.get("app"),
          reason: form.get("reason"),
          website: form.get("website"),
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (res.ok && data.ok) setState("done");
      else {
        setError(data.error ?? "No pudimos registrar la solicitud.");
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
        <strong>Solicitud recibida.</strong> Te escribiremos al correo indicado para confirmar que eres el titular de la cuenta antes de eliminarla.
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <label>
        Correo de tu cuenta
        <input type="email" name="email" autoComplete="email" required maxLength={254} placeholder="tucorreo@ejemplo.com" />
      </label>
      <label>
        App de tu cuenta
        <select name="app" required defaultValue="">
          <option value="" disabled>
            Elige una app
          </option>
          {DELETION_APPS.map((a) => (
            <option key={a.value} value={a.value}>
              {a.label}
            </option>
          ))}
        </select>
      </label>
      <label>
        Motivo (opcional)
        <textarea name="reason" rows={3} maxLength={MAX_REASON} />
      </label>
      {/* Campo trampa contra bots: las personas no lo ven. */}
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
        {state === "sending" ? "Enviando…" : "Solicitar eliminación"}
      </button>
    </form>
  );
}
