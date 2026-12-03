import writeXlsxFile from "write-excel-file/node";
import { importColumns } from "@/lib/property-import";

const HEADER_BACKGROUND = "#1B1A1F";
const HEADER_COLOR = "#CDA03E";
const REQUIRED_COLOR = "#E39A9C";

/**
 * Builds the .xlsx template admins download before filling in listings.
 *
 * The "Properties" sheet holds only the header row and one filled example, so
 * the importer never mistakes guidance text for data. Per-column hints live on
 * a separate "Instructions" sheet, which the importer ignores because it only
 * reads the first sheet.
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

  const instructionsHeader = [
    { value: "Column", fontWeight: "bold" as const, backgroundColor: HEADER_BACKGROUND, color: HEADER_COLOR },
    { value: "Required", fontWeight: "bold" as const, backgroundColor: HEADER_BACKGROUND, color: HEADER_COLOR },
    { value: "Notes", fontWeight: "bold" as const, backgroundColor: HEADER_BACKGROUND, color: HEADER_COLOR },
  ];

  const instructions = importColumns.map((column) => [
    { value: column.header, align: "left" as const },
    { value: column.required ? "Yes" : "No", align: "left" as const },
    { value: column.note ?? "", align: "left" as const, wrap: true },
  ]);

  const buffer = await writeXlsxFile(
    [
      {
        data: [header, example],
        sheet: "Properties",
        columns: importColumns.map((column) => ({
          width: Math.min(Math.max(column.header.length + 6, 14), 34),
        })),
      },
      {
        data: [instructionsHeader, ...instructions],
        sheet: "Instructions",
        columns: [{ width: 22 }, { width: 10 }, { width: 60 }],
      },
    ],
    {},
  );

  return buffer.toBuffer();
}
