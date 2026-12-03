import { readSheet } from "read-excel-file/node";
import { slugify } from "@/lib/format";
import { parsePropertyInput, type PropertyInput } from "@/lib/property-input";
import {
  categoryValues,
  fieldForHeader,
  matchEnum,
  parseBoolean,
  splitHighlights,
  statusValues,
} from "@/lib/property-import";

export type ImportRowError = { row: number; message: string };

export type ImportPreviewRow = {
  /** 1-based row number in the spreadsheet, so errors point at the right line. */
  row: number;
  title: string;
  slug: string;
  category: string;
  status: string;
  region: string;
  village: string | null;
  surveyNo: string | null;
  fpNo: string | null;
  areaLabel: string | null;
  priceLabel: string | null;
  /** "create" for new slugs, "update" when the slug already exists. */
  action: "create" | "update";
  data: PropertyInput;
};

export type ImportPreview = {
  rows: ImportPreviewRow[];
  errors: ImportRowError[];
  /** Headers present in the file that we do not recognise. */
  ignoredHeaders: string[];
};

const MAX_ROWS = 500;

function cellText(value: unknown) {
  if (value === null || value === undefined) return "";
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return String(value).trim();
}

/**
 * Reads the first sheet of an .xlsx file and maps it onto property fields.
 *
 * Rows are validated with the same `parsePropertyInput` used by the admin form,
 * so an imported listing can never be in a state the manual form would reject.
 */
export async function parsePropertyWorkbook(
  buffer: Buffer,
  existingSlugs: Set<string>,
): Promise<ImportPreview> {
  const sheet = await readSheet(buffer);

  if (sheet.length === 0) {
    return { rows: [], errors: [{ row: 0, message: "The spreadsheet is empty." }], ignoredHeaders: [] };
  }

  const [headerRow, ...dataRows] = sheet;

  const columnMap = new Map<number, string>();
  const ignoredHeaders: string[] = [];

  headerRow.forEach((cell, index) => {
    const header = cellText(cell);
    if (!header) return;
    const field = fieldForHeader(header);
    if (field) {
      columnMap.set(index, field);
    } else {
      ignoredHeaders.push(header);
    }
  });

  if (columnMap.size === 0) {
    return {
      rows: [],
      errors: [
        {
          row: 1,
          message:
            "No recognised columns found. Download the template and keep the header row as-is.",
        },
      ],
      ignoredHeaders,
    };
  }

  const rows: ImportPreviewRow[] = [];
  const errors: ImportRowError[] = [];
  const seenSlugs = new Set<string>();

  for (const [index, dataRow] of dataRows.entries()) {
    const rowNumber = index + 2;

    const record: Record<string, string> = {};
    for (const [columnIndex, field] of columnMap) {
      record[field] = cellText(dataRow[columnIndex]);
    }

    // Skip fully blank rows rather than reporting them as errors.
    if (Object.values(record).every((value) => !value)) continue;

    if (rows.length >= MAX_ROWS) {
      errors.push({ row: rowNumber, message: `Import is limited to ${MAX_ROWS} rows per file.` });
      break;
    }

    const category = matchEnum(record.category ?? "", categoryValues);
    if (!category) {
      errors.push({
        row: rowNumber,
        message: `Category "${record.category ?? ""}" is not one of LAND, PLOTS, COMMERCIAL, INDUSTRIAL.`,
      });
      continue;
    }

    const status = record.status ? matchEnum(record.status, statusValues) : "DRAFT";
    if (!status) {
      errors.push({
        row: rowNumber,
        message: `Status "${record.status}" is not one of DRAFT, AVAILABLE, RESERVED, SOLD.`,
      });
      continue;
    }

    const parsed = parsePropertyInput({
      title: record.title,
      category,
      status,
      region: record.region,
      district: record.district,
      location: record.location,
      village: record.village,
      surveyNo: record.surveyNo,
      fpNo: record.fpNo,
      zone: record.zone,
      roadWidth: record.roadWidth,
      tpScheme: record.tpScheme,
      areaValue: record.areaValue,
      areaUnit: record.areaUnit,
      priceInr: record.priceInr,
      priceLabel: record.priceLabel,
      summary: record.summary,
      description: record.description,
      highlights: splitHighlights(record.highlights ?? ""),
      featured: parseBoolean(record.featured ?? ""),
      slug: record.slug || slugify(record.title ?? ""),
    });

    if (!parsed.ok) {
      errors.push({ row: rowNumber, message: parsed.error });
      continue;
    }

    if (seenSlugs.has(parsed.data.slug)) {
      errors.push({
        row: rowNumber,
        message: `Duplicate slug "${parsed.data.slug}" — another row in this file already uses it.`,
      });
      continue;
    }
    seenSlugs.add(parsed.data.slug);

    rows.push({
      row: rowNumber,
      title: parsed.data.title,
      slug: parsed.data.slug,
      category: parsed.data.category,
      status: parsed.data.status,
      region: parsed.data.region,
      village: parsed.data.village,
      surveyNo: parsed.data.surveyNo,
      fpNo: parsed.data.fpNo,
      areaLabel:
        parsed.data.areaValue === null
          ? null
          : `${parsed.data.areaValue} ${parsed.data.areaUnit ?? "sq.yd"}`,
      priceLabel: parsed.data.priceLabel,
      action: existingSlugs.has(parsed.data.slug) ? "update" : "create",
      data: parsed.data,
    });
  }

  if (rows.length === 0 && errors.length === 0) {
    errors.push({ row: 0, message: "No data rows found below the header." });
  }

  return { rows, errors, ignoredHeaders };
}
