import { company, projects } from '@gravo/shared-config'

export const brand = {
  company,
  projects,
  assets: {
    // Official GRAVO logo supplied by client.
    gravoLogo: '/assets/images/gravo-logo.png',
  },
  images: {
    // Official GRAVO THE CREST render (supplied). Used as the main hero visual.
    hero: '/assets/images/building.jpeg',
    // Representative architectural/interior imagery (internet-sourced, local). Not actual GRAVO site photos.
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
