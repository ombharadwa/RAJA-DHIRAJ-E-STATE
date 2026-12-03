import writeXlsxFile from "write-excel-file/node";
import { importColumns } from "@/lib/property-import";

const HEADER_BACKGROUND = "#1B1A1F";
const HEADER_COLOR = "#CDA03E";
const REQUIRED_COLOR = "#E39A9C";

/**
 * Builds the .xlsx template admins download before filling in listings.
 *
 * Row 1 is the header the importer matches on, row 2 is a filled example, and
 * row 3 carries the per-column hint so the sheet is self-explanatory.
 */
export async function buildPropertyTemplate(): Promise<Buffer> {
  const header = importColumns.map((column) => ({
    value: column.header,
    fontWeight: "bold" as const,
    backgroundColor: HEADER_BACKGROUND,
    color: column.required ? REQUIRED_COLOR : HEADER_COLOR,
    align: "left" as const,
    wrap: true,
  }));

  const example = importColumns.map((column) => ({
    value: column.example,
    color: "#6B6B6B",
    align: "left" as const,
    wrap: true,
  }));

  const hint = importColumns.map((column) => ({
    value: column.note ?? "",
    color: "#9A9A9A",
    fontStyle: "italic" as const,
    align: "left" as const,
    wrap: true,
  }));

  const buffer = await writeXlsxFile([header, example, hint], {
    columns: importColumns.map((column) => ({
      width: Math.min(Math.max(column.header.length + 6, 14), 34),
    })),
    sheet: "Properties",
  });

  return buffer.toBuffer();
}
