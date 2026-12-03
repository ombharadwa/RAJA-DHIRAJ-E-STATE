"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FileSpreadsheet, LoaderCircle, Plus, Trash, X } from "lucide-react";
import { categories } from "@/lib/site";
import { statusLabels } from "@/lib/format";
import { PropertyImport } from "@/components/property-import";

export type AdminProperty = {
  id: string;
  slug: string;
  title: string;
  category: string;
  status: string;
  region: string;
  district: string | null;
  location: string | null;
  village: string | null;
  surveyNo: string | null;
  fpNo: string | null;
  zone: string | null;
  roadWidth: string | null;
  tpScheme: string | null;
  areaValue: number | null;
  areaUnit: string | null;
  priceInr: number | null;
  priceLabel: string | null;
  summary: string;
  description: string | null;
  highlights: string[];
  featured: boolean;
};

const emptyProperty: AdminProperty = {
  id: "",
  slug: "",
  title: "",
  category: "PLOTS",
  status: "DRAFT",
  region: "",
  district: "",
  location: "",
  village: "",
  surveyNo: "",
  fpNo: "",
  zone: "",
  roadWidth: "",
  tpScheme: "",
  areaValue: null,
  areaUnit: "sq.yd",
  priceInr: null,
  priceLabel: "",
  summary: "",
  description: "",
  highlights: [],
  featured: false,
};

const inputClass =
  "w-full rounded-[4px] border border-line-soft bg-ink-2 px-3 py-2.5 text-sm text-ivory placeholder:text-ivory-mute/70 focus:border-gold focus:outline-none";
const labelClass = "mb-1.5 block text-[10px] uppercase tracking-[0.14em] text-gold";

export function PropertyManager({ initialProperties }: { initialProperties: AdminProperty[] }) {
  const router = useRouter();
  const [editing, setEditing] = useState<AdminProperty | null>(null);
  const [importing, setImporting] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  function openNew() {
    setError(null);
    setNotice(null);
    setEditing({ ...emptyProperty });
  }

  function openEdit(property: AdminProperty) {
    setError(null);
    setNotice(null);
    setEditing({ ...property, highlights: [...property.highlights] });
  }

  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!editing) return;

    setPending(true);
    setError(null);

    const isNew = !editing.id;
    const endpoint = isNew ? "/api/admin/properties" : `/api/admin/properties/${editing.id}`;

    try {
      const response = await fetch(endpoint, {
        method: isNew ? "POST" : "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editing),
      });

      const payload = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(payload.error ?? "Could not save the property.");

      setEditing(null);
      setNotice(isNew ? "Property created." : "Property updated.");
      router.refresh();
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Could not save the property.");
    } finally {
      setPending(false);
    }
  }

  async function remove(property: AdminProperty) {
    if (!window.confirm(`Delete "${property.title}"? This cannot be undone.`)) return;

    setError(null);
    setNotice(null);

    try {
      const response = await fetch(`/api/admin/properties/${property.id}`, { method: "DELETE" });
      const payload = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(payload.error ?? "Could not delete the property.");

      setNotice("Property deleted.");
      router.refresh();
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : "Could not delete.");
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-ivory-dim">
          {initialProperties.length} {initialProperties.length === 1 ? "listing" : "listings"}
        </p>
        <button
          type="button"
          onClick={openNew}
          className="flex items-center gap-2 rounded-[4px] border border-gold px-4 py-2 text-xs uppercase tracking-[0.1em] text-gold-light hover:bg-gold hover:text-[#14100a]"
        >
          <Plus className="size-3.5" aria-hidden="true" />
          New property
        </button>
        <button
          type="button"
          onClick={() => {
            setError(null);
            setNotice(null);
            setImporting(true);
          }}
          className="flex items-center gap-2 rounded-[4px] border border-line-soft px-4 py-2 text-xs uppercase tracking-[0.1em] text-ivory-dim hover:border-gold hover:text-gold-light"
        >
          <FileSpreadsheet className="size-3.5" aria-hidden="true" />
          Import Excel
        </button>
      </div>

      {notice ? <p className="mt-4 text-sm text-[#8fd3b6]">{notice}</p> : null}
      {error && !editing ? <p className="mt-4 text-sm text-[#e8a5a7]">{error}</p> : null}

      <div className="mt-6 overflow-x-auto rounded-[10px] border border-line-soft">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="bg-ink-2 text-[10px] uppercase tracking-[0.14em] text-gold">
            <tr>
              <th className="px-4 py-3 font-medium">Title</th>
              <th className="px-4 py-3 font-medium">Category</th>
              <th className="px-4 py-3 font-medium">Region</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Featured</th>
              <th className="px-4 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {initialProperties.map((property) => (
              <tr key={property.id} className="border-t border-line-soft">
                <td className="px-4 py-3">
                  <div className="text-ivory">{property.title}</div>
                  <div className="text-[11px] text-ivory-dim">/{property.slug}</div>
                </td>
                <td className="px-4 py-3 text-ivory-dim">{property.category}</td>
                <td className="px-4 py-3 text-ivory-dim">{property.region}</td>
                <td className="px-4 py-3 text-ivory-dim">
                  {statusLabels[property.status] ?? property.status}
                </td>
                <td className="px-4 py-3 text-ivory-dim">{property.featured ? "Yes" : "—"}</td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => openEdit(property)}
                      className="rounded-[4px] border border-line-soft px-3 py-1.5 text-[11px] uppercase tracking-[0.1em] text-ivory-dim hover:border-gold hover:text-gold-light"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => remove(property)}
                      className="rounded-[4px] border border-line-soft px-2 py-1.5 text-ivory-dim hover:border-maroon hover:text-[#e8a5a7]"
                      aria-label={`Delete ${property.title}`}
                    >
                      <Trash className="size-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {initialProperties.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-ivory-dim">
                  No properties yet. Create your first listing.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>

      {editing ? (
        <div className="fixed inset-0 z-200 flex items-start justify-center overflow-y-auto bg-black/70 p-4 py-10">
          <form
            onSubmit={save}
            className="w-full max-w-2xl rounded-[10px] border border-line-soft bg-ink-2 p-6"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg">{editing.id ? "Edit property" : "New property"}</h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="text-ivory-dim hover:text-gold-light"
                aria-label="Close"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="p-title" className={labelClass}>
                  Title
                </label>
                <input
                  id="p-title"
                  required
                  className={inputClass}
                  value={editing.title}
                  onChange={(event) => setEditing({ ...editing, title: event.target.value })}
                />
              </div>

              <div>
                <label htmlFor="p-slug" className={labelClass}>
                  Slug (optional)
                </label>
                <input
                  id="p-slug"
                  className={inputClass}
                  placeholder="auto from title"
                  value={editing.slug}
                  onChange={(event) => setEditing({ ...editing, slug: event.target.value })}
                />
              </div>

              <div>
                <label htmlFor="p-region" className={labelClass}>
                  Region
                </label>
                <input
                  id="p-region"
                  required
                  className={inputClass}
                  value={editing.region}
                  onChange={(event) => setEditing({ ...editing, region: event.target.value })}
                />
              </div>

              <div>
                <label htmlFor="p-category" className={labelClass}>
                  Category
                </label>
                <select
                  id="p-category"
                  className={inputClass}
                  value={editing.category}
                  onChange={(event) => setEditing({ ...editing, category: event.target.value })}
                >
                  {categories.map((category) => (
                    <option key={category.value} value={category.value}>
                      {category.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="p-status" className={labelClass}>
                  Status
                </label>
                <select
                  id="p-status"
                  className={inputClass}
                  value={editing.status}
                  onChange={(event) => setEditing({ ...editing, status: event.target.value })}
                >
                  {Object.entries(statusLabels).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="p-district" className={labelClass}>
                  District
                </label>
                <input
                  id="p-district"
                  className={inputClass}
                  value={editing.district ?? ""}
                  onChange={(event) => setEditing({ ...editing, district: event.target.value })}
                />
              </div>

              <div>
                <label htmlFor="p-location" className={labelClass}>
                  Location
                </label>
                <input
                  id="p-location"
                  className={inputClass}
                  value={editing.location ?? ""}
                  onChange={(event) => setEditing({ ...editing, location: event.target.value })}
                />
              </div>

              <div>
                <label htmlFor="p-village" className={labelClass}>
                  Village
                </label>
                <input
                  id="p-village"
                  className={inputClass}
                  value={editing.village ?? ""}
                  onChange={(event) => setEditing({ ...editing, village: event.target.value })}
                />
              </div>

              <div>
                <label htmlFor="p-survey" className={labelClass}>
                  Survey No.
                </label>
                <input
                  id="p-survey"
                  className={inputClass}
                  value={editing.surveyNo ?? ""}
                  onChange={(event) => setEditing({ ...editing, surveyNo: event.target.value })}
                />
              </div>

              <div>
                <label htmlFor="p-fp" className={labelClass}>
                  FP No.
                </label>
                <input
                  id="p-fp"
                  className={inputClass}
                  value={editing.fpNo ?? ""}
                  onChange={(event) => setEditing({ ...editing, fpNo: event.target.value })}
                />
              </div>

              <div>
                <label htmlFor="p-zone" className={labelClass}>
                  Zone
                </label>
                <input
                  id="p-zone"
                  className={inputClass}
                  placeholder="Residential"
                  value={editing.zone ?? ""}
                  onChange={(event) => setEditing({ ...editing, zone: event.target.value })}
                />
              </div>

              <div>
                <label htmlFor="p-road" className={labelClass}>
                  Road
                </label>
                <input
                  id="p-road"
                  className={inputClass}
                  placeholder="48 × 18 Mtr."
                  value={editing.roadWidth ?? ""}
                  onChange={(event) => setEditing({ ...editing, roadWidth: event.target.value })}
                />
              </div>

              <div>
                <label htmlFor="p-tp" className={labelClass}>
                  TP
                </label>
                <input
                  id="p-tp"
                  className={inputClass}
                  placeholder="4B1 / Linear"
                  value={editing.tpScheme ?? ""}
                  onChange={(event) => setEditing({ ...editing, tpScheme: event.target.value })}
                />
              </div>

              <div>
                <label htmlFor="p-area" className={labelClass}>
                  Area value
                </label>
                <input
                  id="p-area"
                  type="number"
                  min="0"
                  step="any"
                  className={inputClass}
                  value={editing.areaValue ?? ""}
                  onChange={(event) =>
                    setEditing({
                      ...editing,
                      areaValue: event.target.value === "" ? null : Number(event.target.value),
                    })
                  }
                />
              </div>

              <div>
                <label htmlFor="p-unit" className={labelClass}>
                  Area unit
                </label>
                <input
                  id="p-unit"
                  className={inputClass}
                  value={editing.areaUnit ?? ""}
                  onChange={(event) => setEditing({ ...editing, areaUnit: event.target.value })}
                />
              </div>

              <div>
                <label htmlFor="p-price" className={labelClass}>
                  Price (INR)
                </label>
                <input
                  id="p-price"
                  type="number"
                  min="0"
                  step="1"
                  className={inputClass}
                  value={editing.priceInr ?? ""}
                  onChange={(event) =>
                    setEditing({
                      ...editing,
                      priceInr: event.target.value === "" ? null : Number(event.target.value),
                    })
                  }
                />
              </div>

              <div>
                <label htmlFor="p-price-label" className={labelClass}>
                  Price label (overrides)
                </label>
                <input
                  id="p-price-label"
                  className={inputClass}
                  placeholder="₹18,500 / sq.yd"
                  value={editing.priceLabel ?? ""}
                  onChange={(event) => setEditing({ ...editing, priceLabel: event.target.value })}
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="p-summary" className={labelClass}>
                  Summary
                </label>
                <textarea
                  id="p-summary"
                  required
                  rows={2}
                  className={inputClass}
                  value={editing.summary}
                  onChange={(event) => setEditing({ ...editing, summary: event.target.value })}
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="p-description" className={labelClass}>
                  Description
                </label>
                <textarea
                  id="p-description"
                  rows={4}
                  className={inputClass}
                  value={editing.description ?? ""}
                  onChange={(event) => setEditing({ ...editing, description: event.target.value })}
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="p-highlights" className={labelClass}>
                  Highlights (one per line)
                </label>
                <textarea
                  id="p-highlights"
                  rows={3}
                  className={inputClass}
                  value={editing.highlights.join("\n")}
                  onChange={(event) =>
                    setEditing({
                      ...editing,
                      highlights: event.target.value.split("\n").filter((line) => line.trim()),
                    })
                  }
                />
              </div>

              <label className="flex items-center gap-2 text-sm text-ivory-dim sm:col-span-2">
                <input
                  type="checkbox"
                  checked={editing.featured}
                  onChange={(event) => setEditing({ ...editing, featured: event.target.checked })}
                  className="size-4 accent-[var(--color-gold)]"
                />
                Feature on the home page
              </label>
            </div>

            {error ? (
              <p role="alert" className="mt-4 text-sm text-[#e8a5a7]">
                {error}
              </p>
            ) : null}

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-[4px] border border-line-soft px-4 py-2 text-xs uppercase tracking-[0.1em] text-ivory-dim hover:border-gold hover:text-gold-light"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={pending}
                className="flex items-center gap-2 rounded-[4px] bg-[linear-gradient(135deg,var(--color-gold-light),var(--color-gold))] px-5 py-2 text-xs font-medium uppercase tracking-[0.1em] text-[#14100a] disabled:opacity-60"
              >
                {pending ? <LoaderCircle className="size-3.5 animate-spin" aria-hidden="true" /> : null}
                {pending ? "Saving…" : "Save property"}
              </button>
            </div>
          </form>
        </div>
      ) : null}

      {importing ? <PropertyImport onClose={() => setImporting(false)} /> : null}
    </div>
  );
}
