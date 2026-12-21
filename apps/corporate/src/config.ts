import { company, projects } from '@gravo/shared-config'

export const brand = {
  company,
  projects,
  assets: {
    gravoLogo: '', // place official logo at /assets/images/gravo-logo.svg and set this
  },
  images: {
    hero: '/assets/images/arch-1.jpg',
    about: '/assets/images/hero-exterior.jpg',
    vision: '/assets/images/interior-4.jpg',
    mission: '/assets/images/arch-2.jpg',
    contact: '/assets/images/interior-2.jpg',
  },
  links: {
    crest: projects[0]?.projectUrl || 'https://thecrest.gravobuildcon.in',
  },
}
