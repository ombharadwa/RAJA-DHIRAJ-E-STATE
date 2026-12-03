import { LandPlot } from "lucide-react";

type LandRecordData = {
  village: string | null;
  surveyNo: string | null;
  fpNo: string | null;
  zone: string | null;
  roadWidth: string | null;
  tpScheme: string | null;
};

const fields: { key: keyof LandRecordData; label: string }[] = [
  { key: "village", label: "Village" },
  { key: "surveyNo", label: "Survey No." },
  { key: "fpNo", label: "FP No." },
  { key: "zone", label: "Zone" },
  { key: "roadWidth", label: "Road" },
  { key: "tpScheme", label: "TP" },
];

/**
 * Renders the land-record block (village, survey, FP, zone, road, TP).
 * Returns nothing when the listing has none of those fields filled in.
 */
export function LandRecord({ property }: { property: LandRecordData }) {
  const entries = fields.filter((field) => property[field.key]);

  if (entries.length === 0) return null;

  return (
    <div className="mt-12">
      <div className="flex items-center gap-2.5">
        <LandPlot className="size-4 text-gold" aria-hidden="true" />
        <h2 className="font-display text-[15px] tracking-[0.08em] text-ivory">Land record</h2>
      </div>

      <dl className="mt-5 grid gap-px overflow-hidden rounded-[10px] border border-line-soft bg-line-soft sm:grid-cols-2 lg:grid-cols-3">
        {entries.map((field) => (
          <div key={field.key} className="bg-ink-2 px-5 py-4">
            <dt className="text-[9.5px] uppercase tracking-[0.2em] text-gold-deep">
              {field.label}
            </dt>
            <dd className="mt-1.5 text-[13.5px] text-ivory">{property[field.key]}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
