import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { parsePropertyInput } from "@/lib/property-input";

type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: RouteContext) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  const { id } = await params;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = parsePropertyInput(body);
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: 422 });
  }

  try {
    const existing = await prisma.property.findUnique({
      where: { id },
      select: { slug: true },
    });

    if (!existing) {
      return NextResponse.json({ error: "Property not found." }, { status: 404 });
    }

    // Keep the published URL stable unless the editor explicitly changes the slug.
    const requestedSlug = (body as Record<string, unknown>).slug;
    const slug =
      typeof requestedSlug === "string" && requestedSlug.trim()
        ? parsed.data.slug
        : existing.slug;

    const property = await prisma.property.update({
      where: { id },
      data: { ...parsed.data, slug },
    });
    return NextResponse.json({ property });
  } catch (error) {
    if (isNotFound(error)) {
      return NextResponse.json({ error: "Property not found." }, { status: 404 });
    }
    if (isUniqueViolation(error)) {
      return NextResponse.json(
        { error: "A property with that slug already exists." },
        { status: 409 },
      );
    }
    console.error("Failed to update property", error);
    return NextResponse.json({ error: "Could not update the property." }, { status: 500 });
  }
}

export async function DELETE(_request: Request, { params }: RouteContext) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  const { id } = await params;

  try {
    await prisma.property.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (error) {
    if (isNotFound(error)) {
      return NextResponse.json({ error: "Property not found." }, { status: 404 });
    }
    console.error("Failed to delete property", error);
    return NextResponse.json({ error: "Could not delete the property." }, { status: 500 });
  }
}

function isNotFound(error: unknown) {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    (error as { code?: string }).code === "P2025"
  );
}

function isUniqueViolation(error: unknown) {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    (error as { code?: string }).code === "P2002"
  );
}
