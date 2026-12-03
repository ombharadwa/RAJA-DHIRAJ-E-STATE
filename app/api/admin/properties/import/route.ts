import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { parsePropertyWorkbook } from "@/lib/property-import-parse";

const MAX_FILE_BYTES = 5 * 1024 * 1024;

/**
 * `POST /api/admin/properties/import`
 *
 * Without `?commit=1` this only validates the file and returns a preview.
 * With `?commit=1` it upserts every valid row, keyed on slug, so re-uploading
 * a corrected sheet updates listings instead of duplicating them.
 */
export async function POST(request: Request) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  const commit = new URL(request.url).searchParams.get("commit") === "1";

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ error: "Expected a multipart form upload." }, { status: 400 });
  }

  const file = form.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Attach an .xlsx file in the 'file' field." }, { status: 400 });
  }

  if (file.size === 0) {
    return NextResponse.json({ error: "The uploaded file is empty." }, { status: 400 });
  }

  if (file.size > MAX_FILE_BYTES) {
    return NextResponse.json({ error: "File is larger than 5 MB." }, { status: 413 });
  }

  if (!file.name.toLowerCase().endsWith(".xlsx")) {
    return NextResponse.json(
      { error: "Only .xlsx files are supported. Re-save the sheet as Excel Workbook." },
      { status: 415 },
    );
  }

  let preview;
  try {
    const buffer = Buffer.from(await file.arrayBuffer());
    const existing = await prisma.property.findMany({ select: { slug: true } });
    preview = await parsePropertyWorkbook(buffer, new Set(existing.map((row) => row.slug)));
  } catch (error) {
    console.error("Failed to read import file", error);
    return NextResponse.json(
      { error: "Could not read that spreadsheet. Check that it is a valid .xlsx file." },
      { status: 422 },
    );
  }

  if (!commit) {
    return NextResponse.json({
      committed: false,
      rows: preview.rows.map((row) => ({
        row: row.row,
        title: row.title,
        slug: row.slug,
        category: row.category,
        status: row.status,
        region: row.region,
        village: row.village,
        surveyNo: row.surveyNo,
        fpNo: row.fpNo,
        areaLabel: row.areaLabel,
        priceLabel: row.priceLabel,
        action: row.action,
      })),
      errors: preview.errors,
      ignoredHeaders: preview.ignoredHeaders,
    });
  }

  if (preview.rows.length === 0) {
    return NextResponse.json(
      {
        committed: false,
        error: "Nothing to import — fix the reported rows and try again.",
        errors: preview.errors,
      },
      { status: 422 },
    );
  }

  let created = 0;
  let updated = 0;
  const failures: { row: number; message: string }[] = [];

  for (const row of preview.rows) {
    try {
      const existing = await prisma.property.findUnique({
        where: { slug: row.slug },
        select: { id: true },
      });

      if (existing) {
        await prisma.property.update({ where: { id: existing.id }, data: row.data });
        updated += 1;
      } else {
        await prisma.property.create({ data: row.data });
        created += 1;
      }
    } catch (error) {
      console.error(`Failed to import row ${row.row}`, error);
      failures.push({ row: row.row, message: "Database rejected this row." });
    }
  }

  return NextResponse.json({
    committed: true,
    created,
    updated,
    skipped: preview.errors.length,
    errors: [...preview.errors, ...failures],
    ignoredHeaders: preview.ignoredHeaders,
  });
}
