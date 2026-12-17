"use client";

import { useRef, useState } from "react";

const OTHER = "__other__";

/** Código postal → municipio y colonias. Si no existe o falla, todo se puede escribir a mano. */
export function LocationFields() {
  const [postalCode, setPostalCode] = useState("");
  const [city, setCity] = useState("");
  const [localities, setLocalities] = useState<string[]>([]);
  const [locality, setLocality] = useState("");
  const [notFound, setNotFound] = useState(false);
  const latest = useRef("");

  async function onPostalCode(value: string) {
    const cp = value.replace(/\D/g, "").slice(0, 5);
    setPostalCode(cp);
    latest.current = cp;
    setNotFound(false);
    setLocalities([]);
    setLocality("");
    if (cp.length !== 5) return;
    try {
      const res = await fetch(`/api/cp/${cp}`);
      // Si ya escribió otro código, esta respuesta llegó tarde.
      if (latest.current !== cp) return;
      if (!res.ok) return setNotFound(true);
      const data = (await res.json()) as { city: string; localities: string[] };
      setCity(data.city);
      setLocalities(data.localities);
      setLocality(data.localities.length === 1 ? data.localities[0] : "");
    } catch {
      setNotFound(true);
    }
  }

  const listed = localities.includes(locality);
  const writing = localities.length === 0 || (locality !== "" && !listed);

  return (
    <>
      <label>
        Código postal
        <input
          type="text"
          name="postalCode"
          inputMode="numeric"
          autoComplete="postal-code"
          placeholder="5 dígitos"
          value={postalCode}
          onChange={(e) => onPostalCode(e.target.value)}
        />
        {notFound && <small>No lo encontramos: escribe tu ciudad y colonia.</small>}
      </label>
      <label>
        Ciudad o municipio
        <input type="text" name="city" autoComplete="address-level2" required maxLength={100} value={city} onChange={(e) => setCity(e.target.value)} />
      </label>
      {localities.length > 0 && (
        <label>
          Colonia o localidad (opcional)
          <select value={listed ? locality : locality ? OTHER : ""} onChange={(e) => setLocality(e.target.value === OTHER ? " " : e.target.value)}>
            <option value="">Elige tu colonia</option>
            {localities.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
            <option value={OTHER}>Otra (escribirla)</option>
          </select>
        </label>
      )}
      {writing ? (
        <label>
          {localities.length > 0 ? "Escribe tu colonia" : "Colonia o localidad (opcional)"}
          <input type="text" name="locality" maxLength={100} value={locality.trimStart()} onChange={(e) => setLocality(e.target.value || (localities.length ? " " : ""))} />
        </label>
      ) : (
        <input type="hidden" name="locality" value={locality} />
      )}
    </>
  );
}
