import { company, projects } from '@gravo/shared-config'

export const brand = {
  company,
  projects,
  assets: {
    // Official GRAVO logo supplied by client.
    gravoLogo: '/assets/images/gravo-logo.png',
  },
  media: {
    heroVideo: '/assets/media/vid3.mp4',
    heroPoster: '/assets/images/building.jpeg',
    exteriorFacade: '/assets/media/vid5.mp4',
    entrance: '/assets/media/vid9.mp4',
    livingPhoto: '/assets/media/pic1.jpeg',
    distances: '/assets/media/pic6.jpeg',
  },
  images: {
    // Official GRAVO THE CREST render (supplied). Kept as poster/fallback (not removed).
    hero: '/assets/images/building.jpeg',
    // Representative architectural/interior imagery (kept as fallback where no new media fits).
    heroDetail: '/assets/images/interior-1.jpg',
    heroExterior: '/assets/images/hero-exterior.jpg',
    about: '/assets/images/arch-1.jpg',
    vision: '/assets/images/interior-4.jpg',
    mission: '/assets/images/arch-2.jpg',
    contact: '/assets/images/interior-2.jpg',
    project: '/assets/images/building.jpeg',
  },
  links: {
    crest: projects[0]?.projectUrl || 'https://gravo-the-crest.vercel.app/',
  },
}
