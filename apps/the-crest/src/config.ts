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
  // Real project media supplied by client (Gravo Buildcon / Gravo The Crest).
  // Videos are vertical (9:16) and are displayed in framed containers (no stretching).
  media: {
    heroVideo: '/assets/media/vid3.mp4', // building exterior at dusk
    heroPoster: '/assets/images/building.jpeg', // official render fallback/poster
    exteriorFacade: '/assets/media/vid5.mp4', // facade with oval windows
    entrance: '/assets/media/vid9.mp4', // man walking to entrance
    entranceReception: '/assets/media/vid11.mp4', // entrance, reception visible
    gym: '/assets/media/vid1.mp4',
    hall: '/assets/media/vid4.mp4',
    kitchen: '/assets/media/vid6.mp4',
    living: '/assets/media/vid7.mp4',
    bedroom: '/assets/media/vid10.mp4',
    logoIntro: '/assets/media/vid12.mp4',
    flat01: '/assets/media/flat01-3bhk.mp4',
    flat02: '/assets/media/flat02-3bhk.mp4',
    livingPhoto: '/assets/media/pic1.jpeg',
    posters: {
      night: '/assets/media/pic2.jpeg',
      newBeginnings: '/assets/media/pic3.jpeg',
      amenitiesPrice: '/assets/media/pic4.jpeg',
      address: '/assets/media/pic5.jpeg',
      distances: '/assets/media/pic6.jpeg',
      keyhole: '/assets/media/pic7.jpeg',
    },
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
