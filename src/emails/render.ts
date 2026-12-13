import { EMAIL_TEMPLATES } from "./generated";

type Name = keyof typeof EMAIL_TEMPLATES;

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const fill = (tpl: string, vars: Record<string, string>, escape: boolean) =>
  tpl.replace(/\{\{(\w+)\}\}/g, (_, k: string) => (k in vars ? (escape ? esc(vars[k]) : vars[k]) : ""));

/** Rellena una plantilla: el HTML escapa los valores; el asunto va en texto plano. */
export function renderEmail(name: Name, vars: Record<string, string>): { subject: string; html: string } {
  const t = EMAIL_TEMPLATES[name];
  return { subject: fill(t.subject, vars, false), html: fill(t.html, vars, true) };
}
