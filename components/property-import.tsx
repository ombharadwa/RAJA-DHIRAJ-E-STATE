"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { CircleCheck, Download, FileSpreadsheet, LoaderCircle, TriangleAlert, Upload, X } from "lucide-react";

type PreviewRow = {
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
  action: "create" | "update";
};

type RowError = { row: number; message: string };

type PreviewResponse = {
  committed: false;
  rows: PreviewRow[];
  errors: RowError[];
  ignoredHeaders: string[];
};

type CommitResponse = {
  committed: true;
  created: number;
  updated: number;
  skipped: number;
  errors: RowError[];
  ignoredHeaders: string[];
};

const panelClass = "rounded-[10px] border border-line-soft bg-ink-2/40 p-5";

export function PropertyImport({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<PreviewResponse | null>(null);
  const [result, setResult] = useState<CommitResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState<"preview" | "commit" | null>(null);

  function reset() {
    setFile(null);
    setPreview(null);
    setResult(null);
    setError(null);
    if (inputRef.current) inputRef.current.value = "";
  }

  async function upload(commit: boolean) {
    if (!file) {
      setError("Choose an .xlsx file first.");
      return;
    }

    setBusy(commit ? "commit" : "preview");
    setError(null);

    try {
      const body = new FormData();
      body.append("file", file);

      const response = await fetch(
        `/api/admin/properties/import${commit ? "?commit=1" : ""}`,
        { method: "POST", body },
      );

      const payload = (await response.json()) as
        | PreviewResponse
        | CommitResponse
        | { error?: string; errors?: RowError[] };

      if (!response.ok) {
        const message =
          "error" in payload && payload.error
            ? payload.error
            : "Could not process that file.";
        throw new Error(message);
      }

      if (commit) {
        setResult(payload as CommitResponse);
        setPreview(null);
        router.refresh();
      } else {
        setPreview(payload as PreviewResponse);
        setResult(null);
      }
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : "Upload failed.");
    } finally {
      setBusy(null);
    }
  }

  const creatable = preview?.rows.filter((row) => row.action === "create").length ?? 0;
  const updatable = preview?.rows.filter((row) => row.action === "update").length ?? 0;

  return (
    <div className="fixed inset-0 z-200 flex items-start justify-center overflow-y-auto bg-black/70 p-4 py-10">
      <div className="w-full max-w-3xl rounded-[10px] border border-line-soft bg-ink-2 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-lg">Import from Excel</h2>
            <p className="mt-1 text-[13px] text-ivory-dim">
              Upload an .xlsx sheet to create or update listings in bulk.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-ivory-dim hover:text-gold-light"
            aria-label="Close"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        <div className={`mt-6 ${panelClass}`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <FileSpreadsheet className="size-4 text-gold" aria-hidden="true" />
              <div>
                <p className="text-sm text-ivory">1. Start from the template</p>
                <p className="text-[12px] text-ivory-dim">
                  Keep the header row exactly as provided.
                </p>
              </div>
            </div>
            {/* Route handler, not a page — a plain anchor is correct for a file download. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a
              href="/api/admin/properties/template"
              className="flex items-center gap-2 rounded-[4px] border border-gold px-4 py-2 text-xs uppercase tracking-[0.1em] text-gold-light hover:bg-gold hover:text-[#14100a]"
            >
              <Download className="size-3.5" aria-hidden="true" />
              Download template
            </a>
          </div>
        </div>

        <div className={`mt-4 ${panelClass}`}>
          <p className="text-sm text-ivory">2. Upload your filled sheet</p>
          <p className="mt-1 text-[12px] text-ivory-dim">
            .xlsx only, up to 5 MB and 500 rows. Rows are matched on slug, so
            re-uploading a corrected sheet updates instead of duplicating.
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <input
              ref={inputRef}
              type="file"
              accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
              onChange={(event) => {
                setFile(event.target.files?.[0] ?? null);
                setPreview(null);
                setResult(null);
                setError(null);
              }}
              className="block w-full max-w-sm text-[13px] text-ivory-dim file:mr-3 file:rounded-[4px] file:border file:border-line-soft file:bg-ink-2 file:px-3 file:py-2 file:text-xs file:uppercase file:tracking-[0.1em] file:text-ivory-dim hover:file:border-gold hover:file:text-gold-light"
            />
            <button
              type="button"
              onClick={() => upload(false)}
              disabled={!file || busy !== null}
              className="flex items-center gap-2 rounded-[4px] border border-line-soft px-4 py-2 text-xs uppercase tracking-[0.1em] text-ivory-dim hover:border-gold hover:text-gold-light disabled:opacity-50"
            >
              {busy === "preview" ? (
                <LoaderCircle className="size-3.5 animate-spin" aria-hidden="true" />
              ) : (
                <Upload className="size-3.5" aria-hidden="true" />
              )}
              {busy === "preview" ? "Checking…" : "Check file"}
            </button>
            {file ? (
              <button
                type="button"
                onClick={reset}
                className="text-[11px] uppercase tracking-[0.1em] text-ivory-dim hover:text-gold-light"
              >
                Clear
              </button>
            ) : null}
          </div>
        </div>

        {error ? (
          <p role="alert" className="mt-4 flex items-start gap-2 text-sm text-[#e8a5a7]">
            <TriangleAlert className="mt-0.5 size-4 flex-none" aria-hidden="true" />
            {error}
          </p>
        ) : null}

        {preview ? (
          <div className="mt-4">
            <div className="flex flex-wrap items-center gap-3 text-[13px]">
              <span className="flex items-center gap-1.5 text-[#8fd3b6]">
                <CircleCheck className="size-4" aria-hidden="true" />
                {creatable} to create
              </span>
              <span className="text-gold-light">{updatable} to update</span>
              {preview.errors.length > 0 ? (
                <span className="text-[#e8a5a7]">{preview.errors.length} with problems</span>
              ) : null}
            </div>

            {preview.ignoredHeaders.length > 0 ? (
              <p className="mt-2 text-[12px] text-ivory-dim">
                Ignored columns: {preview.ignoredHeaders.join(", ")}
              </p>
            ) : null}

            {preview.errors.length > 0 ? (
              <ul className="mt-3 max-h-40 space-y-1 overflow-y-auto rounded-[4px] border border-maroon/40 bg-maroon/10 p-3 text-[12px] text-[#e8a5a7]">
                {preview.errors.map((rowError, index) => (
                  <li key={`${rowError.row}-${index}`}>
                    {rowError.row > 0 ? `Row ${rowError.row}: ` : ""}
                    {rowError.message}
                  </li>
                ))}
              </ul>
            ) : null}

            {preview.rows.length > 0 ? (
              <div className="mt-3 max-h-72 overflow-auto rounded-[4px] border border-line-soft">
                <table className="w-full min-w-[640px] text-left text-[12px]">
                  <thead className="sticky top-0 bg-ink-2 text-[10px] uppercase tracking-[0.12em] text-gold">
                    <tr>
                      <th className="px-3 py-2 font-medium">Row</th>
                      <th className="px-3 py-2 font-medium">Title</th>
                      <th className="px-3 py-2 font-medium">Village</th>
                      <th className="px-3 py-2 font-medium">Survey</th>
                      <th className="px-3 py-2 font-medium">FP</th>
                      <th className="px-3 py-2 font-medium">Area</th>
                      <th className="px-3 py-2 font-medium">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {preview.rows.map((row) => (
                      <tr key={row.slug} className="border-t border-line-soft">
                        <td className="px-3 py-2 text-ivory-dim">{row.row}</td>
                        <td className="px-3 py-2 text-ivory">{row.title}</td>
                        <td className="px-3 py-2 text-ivory-dim">{row.village ?? "—"}</td>
                        <td className="px-3 py-2 text-ivory-dim">{row.surveyNo ?? "—"}</td>
                        <td className="px-3 py-2 text-ivory-dim">{row.fpNo ?? "—"}</td>
                        <td className="px-3 py-2 text-ivory-dim">{row.areaLabel ?? "—"}</td>
                        <td className="px-3 py-2">
                          <span
                            className={
                              row.action === "create" ? "text-[#8fd3b6]" : "text-gold-light"
                            }
                          >
                            {row.action === "create" ? "Create" : "Update"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}

            <div className="mt-4 flex justify-end gap-3">
              <button
                type="button"
                onClick={reset}
                className="rounded-[4px] border border-line-soft px-4 py-2 text-xs uppercase tracking-[0.1em] text-ivory-dim hover:border-gold hover:text-gold-light"
              >
                Choose another file
              </button>
              <button
                type="button"
                onClick={() => upload(true)}
                disabled={preview.rows.length === 0 || busy !== null}
                className="flex items-center gap-2 rounded-[4px] bg-[linear-gradient(135deg,var(--color-gold-light),var(--color-gold))] px-5 py-2 text-xs font-medium uppercase tracking-[0.1em] text-[#14100a] disabled:opacity-60"
              >
                {busy === "commit" ? (
                  <LoaderCircle className="size-3.5 animate-spin" aria-hidden="true" />
                ) : null}
                {busy === "commit"
                  ? "Importing…"
                  : `Import ${preview.rows.length} ${preview.rows.length === 1 ? "row" : "rows"}`}
              </button>
            </div>
          </div>
        ) : null}

        {result ? (
          <div className="mt-4 rounded-[4px] border border-peacock/40 bg-peacock/10 p-4">
            <p className="flex items-center gap-2 text-sm text-[#8fd3b6]">
              <CircleCheck className="size-4" aria-hidden="true" />
              Import finished — {result.created} created, {result.updated} updated
              {result.skipped > 0 ? `, ${result.skipped} skipped` : ""}.
            </p>
            {result.errors.length > 0 ? (
              <ul className="mt-2 max-h-32 space-y-1 overflow-y-auto text-[12px] text-[#e8a5a7]">
                {result.errors.map((rowError, index) => (
                  <li key={`${rowError.row}-${index}`}>
                    {rowError.row > 0 ? `Row ${rowError.row}: ` : ""}
                    {rowError.message}
                  </li>
                ))}
              </ul>
            ) : null}
            <div className="mt-3 flex gap-3">
              <button
                type="button"
                onClick={reset}
                className="rounded-[4px] border border-line-soft px-4 py-2 text-xs uppercase tracking-[0.1em] text-ivory-dim hover:border-gold hover:text-gold-light"
              >
                Import another file
              </button>
              <button
                type="button"
                onClick={onClose}
                className="rounded-[4px] border border-gold px-4 py-2 text-xs uppercase tracking-[0.1em] text-gold-light hover:bg-gold hover:text-[#14100a]"
              >
                Done
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
