import { PropertyCategory, PropertyStatus } from "@/lib/generated/prisma/enums";

/**
 * Single source of truth for the spreadsheet import format.
 *
 * The same column list drives the downloadable template, the parser and the
 * admin help text, so the three can never drift apart.
 */
export type ImportColumn = {
  /** Header text written to the template and matched on import. */
  header: string;
  /** Property field this column maps to. */
  field: string;
  required?: boolean;
  /** Extra header spellings accepted on import. */
  aliases?: string[];
  example: string;
  note?: string;
};

export const importColumns: ImportColumn[] = [
  {
    header: "Title",
    field: "title",
    required: true,
    aliases: ["property title", "name"],
    example: "Panchi – Dholera SIR | Residential Land",
    note: "At least 4 characters. Used to build the URL slug.",
  },
  {
    header: "Category",
    field: "category",
    required: true,
    aliases: ["type"],
    example: "PLOTS",
    note: "LAND, PLOTS, COMMERCIAL or INDUSTRIAL.",
  },
  {
    header: "Status",
    field: "status",
    example: "AVAILABLE",
    note: "DRAFT, AVAILABLE, RESERVED or SOLD. Defaults to DRAFT.",
  },
  {
    header: "Region",
    field: "region",
    required: true,
    aliases: ["district region"],
    example: "Dholera SIR",
    note: "One of the regions listed on the site.",
  },
  {
    header: "District",
    field: "district",
    example: "Ahmedabad",
  },
  {
    header: "Village",
    field: "village",
    aliases: ["village name"],
    example: "Panchi",
  },
  {
    header: "Survey No.",
    field: "surveyNo",
    aliases: ["survey", "survey number", "survey no"],
    example: "490",
  },
  {
    header: "FP No.",
    field: "fpNo",
    aliases: ["fp", "fp number", "fp no", "final plot no"],
    example: "363",
  },
  {
    header: "Zone",
    field: "zone",
    aliases: ["land use"],
    example: "Residential",
  },
  {
    header: "Road",
    field: "roadWidth",
    aliases: ["road width", "approach road"],
    example: "48 × 18 Mtr.",
  },
  {
    header: "TP",
    field: "tpScheme",
    aliases: ["tp scheme", "tp no", "town planning"],
    example: "4B1 / Linear",
  },
  {
    header: "Area",
    field: "areaValue",
    aliases: ["area value", "size"],
    example: "10647",
    note: "Numeric only. Put the unit in the next column.",
  },
  {
    header: "Area Unit",
    field: "areaUnit",
    aliases: ["unit", "area unit"],
    example: "sq.yd",
    note: "Defaults to sq.yd.",
  },
  {
    header: "Price (INR)",
    field: "priceInr",
    aliases: ["price", "price inr", "amount"],
    example: "18500",
    note: "Plain number, no commas or currency symbol.",
  },
  {
    header: "Price Label",
    field: "priceLabel",
    aliases: ["price label", "price text"],
    example: "₹18,500 / sq.yd",
    note: "Shown instead of the numeric price when set.",
  },
  {
    header: "Location",
    field: "location",
    aliases: ["address"],
    example: "Panchi, Dholera SIR",
  },
  {
    header: "Summary",
    field: "summary",
    required: true,
    aliases: ["short description"],
    example: "Residential land at Panchi with 48 mtr road access and clear title.",
    note: "At least 10 characters.",
  },
  {
    header: "Description",
    field: "description",
    aliases: ["details", "long description"],
    example: "Survey 490, FP 363 in TP 4B1. Residential zone with 48 × 18 mtr road.",
  },
  {
    header: "Highlights",
    field: "highlights",
    aliases: ["features", "usps"],
    example: "Clear title | Residential zone | 48 mtr road",
    note: "Separate each highlight with a pipe ( | ) or a semicolon.",
  },
  {
    header: "Featured",
    field: "featured",
    aliases: ["feature on home"],
    example: "No",
    note: "Yes or No.",
  },
  {
    header: "Slug",
    field: "slug",
    aliases: ["url"],
    example: "panchi-dholera-sir-residential-land",
    note: "Optional. Leave blank to generate from the title.",
  },
];

export const importHeaders = importColumns.map((column) => column.header);

/** Normalises a header cell so "Survey No." and "survey no" match. */
export function normaliseHeader(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

const headerLookup = new Map<string, string>();
for (const column of importColumns) {
  headerLookup.set(normaliseHeader(column.header), column.field);
  for (const alias of column.aliases ?? []) {
    headerLookup.set(normaliseHeader(alias), column.field);
  }
}

export function fieldForHeader(header: string) {
  return headerLookup.get(normaliseHeader(header)) ?? null;
}

export const categoryValues = new Set<string>(Object.values(PropertyCategory));
export const statusValues = new Set<string>(Object.values(PropertyStatus));

/** Accepts "PLOTS", "plots" and "Plots" alike. */
export function matchEnum(value: string, allowed: Set<string>) {
  const upper = value.trim().toUpperCase();
  return allowed.has(upper) ? upper : null;
}

export function splitHighlights(value: string) {
  return value
    .split(/[|;\n]/)
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 12);
}

export function parseBoolean(value: string) {
  const normalised = value.trim().toLowerCase();
  return ["yes", "y", "true", "1", "x"].includes(normalised);
}
