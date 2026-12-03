import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../lib/generated/prisma/client";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

const properties = [
  {
    slug: "panchi-dholera-sir-residential-land",
    title: "Panchi – Dholera SIR | Residential Land",
    category: "PLOTS" as const,
    status: "AVAILABLE" as const,
    region: "Dholera SIR",
    district: "Ahmedabad",
    location: "Panchi, Dholera SIR",
    village: "Panchi",
    surveyNo: "490",
    fpNo: "363",
    zone: "Residential",
    roadWidth: "48 × 18 Mtr.",
    tpScheme: "4B1 / Linear",
    areaValue: 10647,
    areaUnit: "sq.yd",
    priceLabel: "Price on request",
    summary:
      "Residential land at Panchi in Dholera SIR with a 48 × 18 mtr road and clear land record.",
    description:
      "Survey No. 490, FP No. 363 in TP 4B1 (Linear). The plot sits in a residential zone with a 48 × 18 mtr road frontage. Land record details are shared above; call us for the 7/12 extract, title chain and site visit.",
    highlights: [
      "Residential zone",
      "48 × 18 mtr road",
      "TP 4B1 / Linear",
      "Clear land record",
    ],
    featured: true,
    publishedAt: new Date(),
  },
  {
    slug: "dholera-sir-residential-plot",
    title: "Dholera SIR Residential Plot",
    category: "PLOTS" as const,
    status: "AVAILABLE" as const,
    region: "Dholera SIR",
    district: "Ahmedabad",
    location: "Dholera Special Investment Region",
    areaValue: 500,
    areaUnit: "sq.yd",
    priceLabel: "₹18,500 / sq.yd",
    summary:
      "NA residential plot inside the Dholera SIR activation area with clear title and road access.",
    description:
      "A 500 sq.yd NA plot in a gated layout inside Dholera SIR. Approach road is 30 ft, drainage and electricity lines are already laid, and the title chain has been verified back to the original allotment.",
    highlights: ["NA / NOC clear", "30 ft approach road", "Gated layout", "Verified title chain"],
    featured: true,
    publishedAt: new Date(),
  },
  {
    slug: "sanand-industrial-land",
    title: "Sanand Industrial Land Parcel",
    category: "INDUSTRIAL" as const,
    status: "AVAILABLE" as const,
    region: "Ahmedabad",
    district: "Ahmedabad",
    location: "Sanand–Viramgam Highway",
    areaValue: 2,
    areaUnit: "acre",
    priceLabel: "₹1.35 Cr / acre",
    summary:
      "Two-acre industrial parcel on the Sanand corridor, suited to warehousing or light manufacturing.",
    description:
      "Flat, fenced industrial land with highway frontage and 3-phase power available at the boundary. Zoning permits warehousing and light manufacturing; we can share the 7/12 extract and NA order on request.",
    highlights: ["Highway frontage", "3-phase power", "Warehouse zoning", "7/12 available"],
    featured: true,
    publishedAt: new Date(),
  },
  {
    slug: "gandhinagar-commercial-showroom",
    title: "Gandhinagar Commercial Showroom",
    category: "COMMERCIAL" as const,
    status: "AVAILABLE" as const,
    region: "Gandhinagar",
    district: "Gandhinagar",
    location: "Sector 11, Gandhinagar",
    areaValue: 1800,
    areaUnit: "sq.ft",
    priceLabel: "₹2.4 Cr",
    summary:
      "Ground-floor showroom on a main sector road with steady footfall and dedicated parking.",
    description:
      "Corner ground-floor unit with 22 ft frontage on a main sector road. Suitable for retail, clinic or a brand showroom. Building has lift access, fire NOC and two dedicated parking bays.",
    highlights: ["Corner unit", "22 ft frontage", "Fire NOC", "2 parking bays"],
    featured: false,
    publishedAt: new Date(),
  },
  {
    slug: "rajkot-agricultural-land",
    title: "Rajkot Agricultural Land",
    category: "LAND" as const,
    status: "AVAILABLE" as const,
    region: "Rajkot",
    district: "Rajkot",
    location: "Near Gondal Road",
    areaValue: 6,
    areaUnit: "bigha",
    priceLabel: "₹42 L / bigha",
    summary:
      "Irrigated agricultural land with a borewell, approach road and honest yield history.",
    description:
      "Six bigha of irrigated farmland with an existing borewell and canal connection. Soil is suited to cotton and groundnut; the seller can share three years of yield records.",
    highlights: ["Borewell + canal", "Irrigated", "Motorable approach", "Yield records available"],
    featured: false,
    publishedAt: new Date(),
  },
  {
    slug: "surat-warehouse-shed",
    title: "Surat Warehouse Shed",
    category: "INDUSTRIAL" as const,
    status: "RESERVED" as const,
    region: "Surat",
    district: "Surat",
    location: "Kim–Olpad Road",
    areaValue: 12000,
    areaUnit: "sq.ft",
    priceLabel: "₹28 / sq.ft / month",
    summary:
      "Ready warehouse shed with 24 ft clear height, dock levellers and highway access.",
    description:
      "Pre-engineered warehouse with 24 ft clear height, two dock levellers and a 40 ft turning radius for trailers. Currently reserved; ask us about similar sheds in the same corridor.",
    highlights: ["24 ft clear height", "2 dock levellers", "Trailer access", "Ready to move"],
    featured: false,
    publishedAt: new Date(),
  },
  {
    slug: "mehsana-residential-layout-plot",
    title: "Mehsana Residential Layout Plot",
    category: "PLOTS" as const,
    status: "AVAILABLE" as const,
    region: "Mehsana",
    district: "Mehsana",
    location: "Radhanpur Road",
    areaValue: 250,
    areaUnit: "sq.yd",
    priceLabel: "₹9,200 / sq.yd",
    summary:
      "Budget-friendly residential plot in a developing layout with schools and a hospital nearby.",
    description:
      "A 250 sq.yd plot in a layout that is roughly 60% built out. Internal roads are paved, water lines are laid, and the layout has a primary school and hospital within 2 km.",
    highlights: ["Paved internal roads", "Water lines laid", "School + hospital nearby", "Clear title"],
    featured: false,
    publishedAt: new Date(),
  },
];

async function main() {
  for (const property of properties) {
    await prisma.property.upsert({
      where: { slug: property.slug },
      update: property,
      create: property,
    });
  }

  console.log(`Seeded ${properties.length} properties.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
