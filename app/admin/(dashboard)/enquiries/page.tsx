import { EnquiryTable, type AdminEnquiry } from "@/components/enquiry-table";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminEnquiriesPage() {
  const enquiries = await prisma.enquiry.findMany({
    orderBy: [{ createdAt: "desc" }],
    take: 200,
    include: { property: { select: { title: true } } },
  });

  const initialEnquiries: AdminEnquiry[] = enquiries.map((enquiry) => ({
    id: enquiry.id,
    name: enquiry.name,
    phone: enquiry.phone,
    email: enquiry.email,
    interest: enquiry.interest,
    region: enquiry.region,
    message: enquiry.message,
    source: enquiry.source,
    status: enquiry.status,
    propertyTitle: enquiry.property?.title ?? null,
    createdAt: enquiry.createdAt.toISOString(),
  }));

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-ivory-dim">
          {initialEnquiries.length} {initialEnquiries.length === 1 ? "enquiry" : "enquiries"}
        </p>
      </div>
      <EnquiryTable initialEnquiries={initialEnquiries} />
    </div>
  );
}
