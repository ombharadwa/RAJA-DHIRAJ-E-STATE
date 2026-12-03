import { PropertyManager, type AdminProperty } from "@/components/property-manager";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminPropertiesPage() {
  const properties = await prisma.property.findMany({ orderBy: [{ updatedAt: "desc" }] });

  const initialProperties: AdminProperty[] = properties.map((property) => ({
    id: property.id,
    slug: property.slug,
    title: property.title,
    category: property.category,
    status: property.status,
    region: property.region,
    district: property.district,
    location: property.location,
    village: property.village,
    surveyNo: property.surveyNo,
    fpNo: property.fpNo,
    zone: property.zone,
    roadWidth: property.roadWidth,
    tpScheme: property.tpScheme,
    areaValue: property.areaValue,
    areaUnit: property.areaUnit,
    priceInr: property.priceInr,
    priceLabel: property.priceLabel,
    summary: property.summary,
    description: property.description,
    highlights: property.highlights,
    featured: property.featured,
  }));

  return <PropertyManager initialProperties={initialProperties} />;
}
