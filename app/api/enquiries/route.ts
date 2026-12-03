import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { parseEnquiryInput } from "@/lib/validation";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = parseEnquiryInput(body);
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: 422 });
  }

  const { propertyId, ...rest } = parsed.data;

  try {
    if (propertyId) {
      const property = await prisma.property.findUnique({
        where: { id: propertyId },
        select: { id: true },
      });

      if (!property) {
        return NextResponse.json({ error: "That property is no longer listed." }, { status: 404 });
      }
    }

    const enquiry = await prisma.enquiry.create({
      data: { ...rest, propertyId },
      select: { id: true, createdAt: true },
    });

    return NextResponse.json({ id: enquiry.id, createdAt: enquiry.createdAt }, { status: 201 });
  } catch (error) {
    console.error("Failed to create enquiry", error);
    return NextResponse.json(
      { error: "We could not save your enquiry. Please call or WhatsApp us instead." },
      { status: 500 },
    );
  }
}
