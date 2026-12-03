export const categoryLabels: Record<string, string> = {
  LAND: "Land",
  PLOTS: "Plots",
  COMMERCIAL: "Commercial",
  INDUSTRIAL: "Industrial",
};

export const statusLabels: Record<string, string> = {
  DRAFT: "Draft",
  AVAILABLE: "Available",
  RESERVED: "Reserved",
  SOLD: "Sold",
};

export const enquiryStatusLabels: Record<string, string> = {
  NEW: "New",
  CONTACTED: "Contacted",
  QUALIFIED: "Qualified",
  CLOSED: "Closed",
  SPAM: "Spam",
};

export function formatPrice(priceInr: number | null, priceLabel: string | null) {
  if (priceLabel) return priceLabel;
  if (priceInr === null) return "Price on request";

  if (priceInr >= 10_000_000) {
    return `₹${(priceInr / 10_000_000).toFixed(2).replace(/\.00$/, "")} Cr`;
  }
  if (priceInr >= 100_000) {
    return `₹${(priceInr / 100_000).toFixed(2).replace(/\.00$/, "")} L`;
  }
  return `₹${priceInr.toLocaleString("en-IN")}`;
}

export function formatArea(areaValue: number | null, areaUnit: string | null) {
  if (areaValue === null) return null;
  const value = Number.isInteger(areaValue) ? areaValue : areaValue.toFixed(2);
  return `${value} ${areaUnit ?? "sq.yd"}`;
}

export function formatDate(date: Date | string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
}

export function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}
