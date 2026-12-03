import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { EnquiryStatus } from "@/lib/generated/prisma/enums";

type RouteContext = { params: Promise<{ id: string }> };

const statusValues = new Set<string>(Object.values(EnquiryStatus));

export async function PATCH(request: Request, { params }: RouteContext) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  const { id } = await params;

  let status: unknown;
  try {
    ({ status } = (await request.json()) as { status?: unknown });
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (typeof status !== "string" || !statusValues.has(status)) {
    return NextResponse.json({ error: "Invalid enquiry status." }, { status: 422 });
  }

  try {
    const enquiry = await prisma.enquiry.update({
      where: { id },
      data: { status: status as EnquiryStatus },
    });
    return NextResponse.json({ enquiry });
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      (error as { code?: string }).code === "P2025"
    ) {
      return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
    }
    console.error("Failed to update enquiry", error);
    return NextResponse.json({ error: "Could not update the enquiry." }, { status: 500 });
  }
}
