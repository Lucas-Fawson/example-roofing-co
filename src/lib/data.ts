export const company = {
  name: "Example Roofing Co.",
  tagline: "The roofers your neighbors trust.",
  phone: "(828) 555-7663",
  phoneShort: "(828) 555-ROOF",
  phoneHref: "tel:+18285557663",
  email: "info@exampleroofingco.com",
  address: "456 Ridge Road, Boone, NC 28607",
  hours: "Mon–Fri 7am–6pm · Sat 8am–2pm",
  trustLine: "Licensed · Insured · GAF Certified · BBB A+ Rated",
};

export const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export const heroImage =
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=2000&q=85&auto=format&fit=crop";

export const whyChooseUsImage =
  "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1400&q=85&auto=format&fit=crop";

export const trustStats = [
  { value: 15, suffix: "+", label: "Years in Business", decimals: 0 },
  { value: 500, suffix: "+", label: "Roofs Completed", decimals: 0 },
  { value: 4.9, suffix: "", label: "Google Rating", decimals: 1, badge: "★" },
  { value: 50, suffix: "+", label: "Five-Star Reviews", decimals: 0 },
];

export const trustBadges = [
  "GAF Certified",
  "BBB A+ Rated",
  "Owens Corning Preferred",
  "5-Star Google Reviews",
];

export type ServiceIcon =
  | "Home"
  | "Wrench"
  | "ClipboardCheck"
  | "CloudLightning"
  | "Building2"
  | "Droplets";

export const services: {
  icon: ServiceIcon;
  title: string;
  description: string;
}[] = [
  {
    icon: "Home",
    title: "Roof Replacement",
    description:
      "Complete tear-off and replacement with premium materials and manufacturer-backed warranties. We handle everything from permits to final inspection.",
  },
  {
    icon: "Wrench",
    title: "Roof Repair",
    description:
      "Storm damage, leaks, missing shingles, or wear and tear. We diagnose the problem and fix it right the first time — no band-aid solutions.",
  },
  {
    icon: "ClipboardCheck",
    title: "Roof Inspection",
    description:
      "Comprehensive inspection with detailed photo documentation and a written report. Know exactly what your roof needs before you spend a dollar.",
  },
  {
    icon: "CloudLightning",
    title: "Storm Damage",
    description:
      "Emergency response for hail, wind, and storm damage. We work directly with your insurance company to make the claims process painless.",
  },
  {
    icon: "Building2",
    title: "Commercial Roofing",
    description:
      "Flat roofs, TPO, EPDM, metal — we handle commercial properties of all sizes. Minimal disruption to your business operations.",
  },
  {
    icon: "Droplets",
    title: "Gutter Installation",
    description:
      "Seamless aluminum gutters and gutter guards to protect your roof, foundation, and landscaping from water damage.",
  },
];

export const projects = [
  {
    type: "Complete Roof Replacement",
    location: "Boone, NC",
    material: "Architectural Shingles",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1400&q=85&auto=format&fit=crop",
  },
  {
    type: "Storm Damage Repair",
    location: "Banner Elk, NC",
    material: "Standing Seam Metal",
    image:
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1400&q=85&auto=format&fit=crop",
  },
  {
    type: "Commercial Flat Roof",
    location: "Blowing Rock, NC",
    material: "TPO Membrane",
    image:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1400&q=85&auto=format&fit=crop",
  },
  {
    type: "Cedar Shake Restoration",
    location: "Valle Crucis, NC",
    material: "Cedar Shake",
    image:
      "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=1400&q=85&auto=format&fit=crop",
  },
  {
    type: "New Construction",
    location: "West Jefferson, NC",
    material: "Metal Roofing",
    image:
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=1400&q=85&auto=format&fit=crop",
  },
  {
    type: "Gutter & Soffit Replacement",
    location: "Beech Mountain, NC",
    material: "Aluminum",
    image:
      "https://images.unsplash.com/photo-1592595896616-c37162298647?w=1400&q=85&auto=format&fit=crop",
  },
];

export type ValueIcon = "BadgeDollarSign" | "MapPin" | "ShieldCheck" | "FileText";

export const whyChooseUs: {
  icon: ValueIcon;
  title: string;
  description: string;
}[] = [
  {
    icon: "BadgeDollarSign",
    title: "Honest Pricing, No Surprises",
    description:
      "You get a detailed written estimate before any work starts. The price we quote is the price you pay. No hidden fees, no change orders, no 'we found something else' upsells.",
  },
  {
    icon: "MapPin",
    title: "Local & Accountable",
    description:
      "We live and work in the High Country. Our trucks are on your roads, our kids go to your schools. Our reputation is everything — and we protect it on every job.",
  },
  {
    icon: "ShieldCheck",
    title: "Manufacturer-Backed Warranties",
    description:
      "GAF-certified installation means your roof comes with a manufacturer warranty that actually means something. Not just our word — the manufacturer's guarantee.",
  },
  {
    icon: "FileText",
    title: "We Handle Your Insurance",
    description:
      "Storm damage? We work directly with your insurance company, handle the paperwork, and make sure you get every dollar you're owed. You focus on your family, we'll handle the roof.",
  },
];

export const reviews = [
  {
    quote:
      "Called on a Monday, estimate by Wednesday, new roof by Friday. These guys don't mess around. The crew was professional, cleaned up everything, and the roof looks incredible.",
    name: "Mark & Jennifer T.",
    location: "Boone, NC",
  },
  {
    quote:
      "After the storm in March, three different roofers came out. Example Roofing was the only one who showed me photos of the actual damage and walked me through the insurance process step by step. No pressure, just honest work.",
    name: "Patricia S.",
    location: "Banner Elk, NC",
  },
  {
    quote:
      "We've used Example Roofing twice now — once for our home and once for our rental property. Same quality both times. Fair price, great communication, and they actually show up when they say they will.",
    name: "Chris & Amanda L.",
    location: "Blowing Rock, NC",
  },
];

export const serviceAreas = [
  "Boone",
  "Blowing Rock",
  "Banner Elk",
  "Beech Mountain",
  "Sugar Mountain",
  "West Jefferson",
  "Jefferson",
  "Todd",
  "Valle Crucis",
  "Vilas",
  "Newland",
  "Linville",
  "Deep Gap",
  "Seven Devils",
  "Fleetwood",
];

export const serviceOptions = [
  "Roof Replacement",
  "Roof Repair",
  "Roof Inspection",
  "Storm Damage / Insurance Claim",
  "Commercial Roofing",
  "Gutter Installation",
  "Not Sure — I Need an Assessment",
];
