import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { buildPropertyTemplate } from "@/lib/property-template";

export async function GET() {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const buffer = await buildPropertyTemplate();
    return new NextResponse(new Uint8Array(buffer), {
      headers: {
        "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "Content-Disposition": 'attachment; filename="raja-dhiraj-properties-template.xlsx"',
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("Failed to build import template", error);
    return NextResponse.json({ error: "Could not build the template." }, { status: 500 });
  }
}
