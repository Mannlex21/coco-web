"use client";

import Link from "next/link";
import { useState } from "react";
import { VEHICLES, type SignupKind } from "@/lib/signup";

type State = "idle" | "sending" | "done" | "error";

const KINDS: { value: SignupKind; label: string }[] = [
  { value: "business", label: "Tengo un negocio" },
  { value: "driver", label: "Quiero repartir" },
];

export function SignupForm({ initial }: { initial: SignupKind }) {
  const [kind, setKind] = useState<SignupKind>(initial);
  const [state, setState] = useState<State>("idle");
  const [error, setError] = useState("");
  const business = kind === "business";

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/registro", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...Object.fromEntries(form),
          kind,
          adult: form.get("adult") === "on",
          consent: form.get("consent") === "on",
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (res.ok && data.ok) setState("done");
      else {
        setError(data.error ?? "No pudimos guardar tu registro.");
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
        <strong>¡Listo, quedaste apuntado!</strong> Te contactaremos por WhatsApp o teléfono antes de la apertura.
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div className="choice" role="group" aria-label="¿Cómo quieres registrarte?">
        {KINDS.map((k) => (
          <button
            key={k.value}
            type="button"
            className={kind === k.value ? "btn" : "btn btn--ghost"}
            aria-pressed={kind === k.value}
            onClick={() => {
              setKind(k.value);
              setState("idle");
            }}
          >
            {k.label}
          </button>
        ))}
      </div>
      {business && (
        <label>
          Nombre de tu negocio
          <input type="text" name="businessName" autoComplete="organization" required maxLength={100} />
        </label>
      )}
      <label>
        Tu nombre
        <input type="text" name="name" autoComplete="name" required maxLength={100} />
      </label>
      <label>
        Teléfono (de preferencia con WhatsApp)
        <input type="tel" name="phone" autoComplete="tel-national" inputMode="numeric" required maxLength={20} placeholder="10 dígitos" />
      </label>
      <label>
        Ciudad o municipio
        <input type="text" name="city" autoComplete="address-level2" required maxLength={100} />
      </label>
      <label>
        Colonia o localidad (opcional)
        <input type="text" name="locality" maxLength={100} />
      </label>
      {business ? (
        <label>
          ¿Qué vendes o qué servicio das? (opcional)
          <input type="text" name="offer" maxLength={200} placeholder="Ej. comida, ropa, cortes de cabello" />
        </label>
      ) : (
        <label>
          ¿Con qué repartirías?
          <select name="vehicle" required defaultValue="">
            <option value="" disabled>
              Elige tu vehículo
            </option>
            {VEHICLES.map((v) => (
              <option key={v.value} value={v.value}>
                {v.label}
              </option>
            ))}
          </select>
        </label>
      )}
      <label>
        Correo (opcional)
        <input type="email" name="email" autoComplete="email" maxLength={254} />
      </label>
      <label>
        ¿Algo que quieras contarnos? (opcional)
        <textarea name="comments" rows={3} maxLength={500} />
      </label>
      {!business && (
        <label className="check">
          <input type="checkbox" name="adult" />
          Soy mayor de edad
        </label>
      )}
      <label className="check">
        <input type="checkbox" name="consent" />
        <span>
          Acepto la <Link href="/privacidad">política de privacidad</Link> y que me contacten.
        </span>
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
        {state === "sending" ? "Enviando…" : business ? "Apuntar mi negocio" : "Apuntarme para repartir"}
      </button>
    </form>
  );
}
