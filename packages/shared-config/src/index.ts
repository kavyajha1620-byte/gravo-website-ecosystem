export const company = {
  name: "GRAVO BUILDCON INDIA PRIVATE LIMITED",
  shortName: "GRAVO BUILDCON",
  tagline: "Building contemporary landmarks with purpose.",
  address: {
    line1: "502 Kundan Complex",
    line2: "Colony Mod, Kankarbagh",
    city: "Patna",
    state: "Bihar",
    country: "India",
    full: "502 Kundan Complex, Colony Mod, Kankarbagh, Patna, Bihar, India",
  },
  phone: "9709969699",
  phoneDisplay: "+91 97099 69699",
  whatsapp: "919709969699",
  // Email intentionally omitted: client-supplied email was incomplete. Do not invent.
  email: "",
  website: "https://gravo-corporate.vercel.app/",
} as const;

export type Project = {
  slug: string;
  name: string;
  developer: string;
  tagline: string;
  propertyType: string;
  configurations: string[];
  startingPrice: string;
  status: string;
  towerCount: number;
  buildingStructure: string;
  reraNumber: string;
  reraRegistrationDate: string;
  projectEndDate: string;
  projectUrl: string;
  description: string;
  locationNote: string;
  coordinates: { lat: number; lng: number; verified: boolean; label: string };
  amenities: string[];
};

export const projects: Project[] = [
  {
    slug: "the-crest",
    name: "GRAVO THE CREST",
    developer: company.name,
    tagline: "CREATING LEGACIES",
    propertyType: "Residential Apartments",
    configurations: ["2 BHK", "3 BHK"],
    startingPrice: "₹65 Lakh Onwards",
    status: "Under Construction",
    towerCount: 1,
    buildingStructure: "G+4",
    reraNumber: "BRERAP207035031226120531E00",
    reraRegistrationDate: "03-12-2026",
    projectEndDate: "12-05-2031",
    projectUrl: "https://gravo-the-crest.vercel.app/",
    description:
      "A contemporary residential address offering thoughtfully planned 2 and 3 BHK residences, designed for elevated everyday living.",
    locationNote:
      "Exact project locality to be verified before publishing. Coordinates shown are as provided on the official RERA poster and are pending location verification.",
    coordinates: {
      lat: 24.790519,
      lng: 84.97152,
      verified: false,
      label: "Coordinates (as per RERA poster) — location verification pending",
    },
    amenities: [
      "Parking",
      "Gym",
      "Community Hall",
      "Reception Waiting Area",
      "Green Area",
      "Terrace",
      "Lift",
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
