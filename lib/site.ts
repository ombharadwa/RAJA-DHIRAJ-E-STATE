export const siteConfig = {
  name: "Raja Dhiraj",
  legalName: "Raja Dhiraj Real Estate Service",
  tagline: "Your Trust, Our Commitment",
  promise: "We find the right property for you — all over Gujarat.",
  description:
    "Raja Dhiraj Real Estate Service — trusted land, plot, commercial and industrial real estate consultancy serving all over Gujarat.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919265786549",
  email: "rajdhirajrealestate@gmail.com",
  instagram: "https://www.instagram.com/rajadhiraj.realestate/",
  instagramHandle: "@rajadhiraj.realestate",
  office: "Ahmedabad, Gujarat",
  contacts: [
    { name: "Om Bharadwa", phone: "92657 86549", tel: "+919265786549" },
    { name: "Gopal Bharvad", phone: "89805 38750", tel: "+918980538750" },
    { name: "Pradip Patel", phone: "96627 81821", tel: "+919662781821" },
  ],
} as const;

export const categories = [
  {
    value: "LAND",
    label: "Land",
    blurb:
      "Agricultural and open land parcels with clear titles, checked boundaries and honest yield expectations.",
  },
  {
    value: "PLOTS",
    label: "Plots",
    blurb:
      "Residential and layout plots in developing pockets, matched to how you actually plan to use the land.",
  },
  {
    value: "COMMERCIAL",
    label: "Commercial",
    blurb:
      "Shops, showrooms and office space in locations chosen for footfall, access and long-term value.",
  },
  {
    value: "INDUSTRIAL",
    label: "Industrial",
    blurb:
      "Warehouses, sheds and industrial land in and around Gujarat's manufacturing and logistics corridors.",
  },
] as const;

export const regions = [
  "Ahmedabad",
  "Gandhinagar",
  "Dholera SIR",
  "Dwarka",
  "Rajkot",
  "Vadodara",
  "Surat",
  "Mehsana",
  "Bhavnagar",
  "Jamnagar",
  "Kutch",
  "Anand",
] as const;

export const processSteps = [
  {
    title: "Share your requirement",
    body: "Tell us the category, budget and region — we listen before we suggest anything.",
  },
  {
    title: "We shortlist verified options",
    body: "Only properties that pass our own document and title checks make the list.",
  },
  {
    title: "Site visits & due diligence",
    body: "We walk the plot with you and confirm access, boundaries and zoning on the ground.",
  },
  {
    title: "Deal closure & documentation",
    body: "We stay through registration and paperwork, so nothing is left to chase later.",
  },
] as const;

export const trustPoints = [
  {
    title: "Verified documentation.",
    body: "Every property is checked for clear title and legal standing before it reaches you.",
  },
  {
    title: "Transparent dealing.",
    body: "Pricing, terms and commission are discussed upfront — no surprises at closing.",
  },
  {
    title: "End-to-end support.",
    body: "From the first site visit to registration, we stay involved through the whole process.",
  },
  {
    title: "Personalised matching.",
    body: "We match properties to your actual purpose, not just your budget.",
  },
] as const;

export const navLinks = [
  { href: "/#about", label: "About" },
  { href: "/properties", label: "Properties" },
  { href: "/#regions", label: "Where We Work" },
  { href: "/#process", label: "Process" },
  { href: "/#contact", label: "Contact" },
] as const;

export function whatsappLink(message: string) {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
