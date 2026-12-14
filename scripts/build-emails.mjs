// Genera src/emails/generated.ts a partir de las plantillas HTML de ../templates emails (fuente única).
// Ejecutar con `npm run emails` cada vez que cambies una plantilla, y commitear el resultado.
import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const dir = join(here, "..", "..", "marca", "correos");
const names = ["deletion-request", "deletion-notice", "contact-message"];

const out = {};
for (const name of names) {
  const html = readFileSync(join(dir, `${name}.html`), "utf8").replace(/\r\n/g, "\n");
  const subject = html.match(/<!-- Asunto: (.+?) -->/)?.[1];
  if (!subject) throw new Error(`${name}.html: falta el comentario <!-- Asunto: ... -->`);
  out[name] = { subject, html };
}

const body =
  "// ARCHIVO GENERADO por scripts/build-emails.mjs desde «templates emails». No editar a mano.\n" +
  `export const EMAIL_TEMPLATES = ${JSON.stringify(out, null, 2)} as const;\n`;
writeFileSync(join(here, "..", "src", "emails", "generated.ts"), body);
console.log("OK:", names.join(", "));
