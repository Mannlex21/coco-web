import { NextResponse } from "next/server";
import { MX_STATES } from "@/data/mexicoGeo";
import postalCodes from "@/data/mexicoPostalCodes.json";

// Datos fijos copiados de la app (coco-app/shared/data). Se quedan en el servidor: pesan ~3 MB.
const table = postalCodes as unknown as Record<string, [number, number, string]>;

export async function GET(_req: Request, { params }: { params: Promise<{ cp: string }> }) {
  const { cp } = await params;
  const row = /^\d{5}$/.test(cp) ? table[cp] : undefined;
  if (!row) return NextResponse.json({ error: "No encontramos ese código postal." }, { status: 404 });
  const [state, municipalities] = MX_STATES[row[0]];
  return NextResponse.json(
    { city: `${municipalities[row[1]]}, ${state}`, localities: row[2].split("|") },
    { headers: { "Cache-Control": "public, max-age=86400" } },
  );
}
