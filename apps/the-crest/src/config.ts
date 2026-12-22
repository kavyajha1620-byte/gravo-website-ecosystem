import { company, getProject } from '@gravo/shared-config'

export const project = getProject('the-crest')!

export const brand = {
  company,
  project,
  // Official asset slots. Replace these paths with official client-supplied files when available.
  assets: {
    // OFFICIAL: use the actual project building render supplied by the client.
    heroBuilding: '/assets/images/building.jpeg',
    // Official logos (supplied by client).
    gravoLogo: '/assets/images/gravo-logo.png',
    crestLogo: '', // e.g. '/assets/images/crest-logo.svg' (official Crest logo not supplied)
    // Official RERA assets (QR supplied by client). Poster/brochure still pending.
    reraQr: '/assets/images/rera-qr.jpeg', // EXACT client-supplied QR image. Do not regenerate/replace.
    reraPoster: '', // e.g. '/assets/images/rera-poster.jpg'
    brochure: '', // e.g. '/assets/documents/crest-brochure.pdf'
  },
  // Representative imagery sourced from the internet for initial UI.
  // These are NOT actual photographs of GRAVO THE CREST. Replace via this config.
  images: {
    heroExterior: '/assets/images/hero-exterior.jpg',
    arch1: '/assets/images/arch-1.jpg',
    arch2: '/assets/images/arch-2.jpg',
    interiorLiving: '/assets/images/interior-1.jpg',
    interiorBedroom: '/assets/images/interior-2.jpg',
    interiorDining: '/assets/images/interior-3.jpg',
    interiorDetail: '/assets/images/interior-4.jpg',
    kitchen: '/assets/images/kitchen.jpg',
    balcony: '/assets/images/balcony.jpg',
    gallery: [
      '/assets/images/building.jpeg',
      '/assets/images/interior-1.jpg',
      '/assets/images/hero-exterior.jpg',
      '/assets/images/interior-3.jpg',
      '/assets/images/interior-2.jpg',
      '/assets/images/kitchen.jpg',
      '/assets/images/balcony.jpg',
      '/assets/images/interior-4.jpg',
    ],
    amenities: {
      Parking: '/assets/images/amenity-parking.jpg',
      Gym: '/assets/images/amenity-gym.jpg',
      'Community Hall': '/assets/images/amenity-hall.jpg',
      'Reception Waiting Area': '/assets/images/amenity-reception.jpg',
      'Green Area': '/assets/images/amenity-green.jpg',
      Terrace: '/assets/images/amenity-terrace.jpg',
      Lift: '/assets/images/amenity-lift.jpg',
    } as Record<string, string>,
    construction: [
      '/assets/images/construction.jpg',
    ],
    locationMap: '/assets/images/location-map.jpg',
  },
  links: {
    corporate: 'https://gravo-corporate.vercel.app/',
    crest: 'https://gravo-the-crest.vercel.app/',
    // Local dev convenience: when running separately, corporate may be on a different port.
    // The actual deployed URL is in shared config.
    corporateLocal: 'http://localhost:5173',
  },
} as const

export type Brand = typeof brand
