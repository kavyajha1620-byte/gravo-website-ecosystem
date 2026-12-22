# GRAVO Website Ecosystem

Fresh, independently deployable frontend websites for:

1. **GRAVO BUILDCON INDIA PRIVATE LIMITED** — parent corporate site (`apps/corporate`)
2. **GRAVO THE CREST** — dedicated residential project site (`apps/the-crest`)

Built with React, Vite, TypeScript, Tailwind CSS, Framer Motion, and Lucide icons.

## Live Deployment & Repository

- GitHub: https://github.com/kavyajha1620-byte/gravo-website-ecosystem
- Corporate website: https://gravo-corporate.vercel.app
- GRAVO THE CREST website: https://gravo-the-crest.vercel.app

Both Vercel projects are connected to the GitHub repository and auto-deploy from `main`:

| Vercel Project | Build Command | Output Directory |
| --- | --- | --- |
| `gravo-corporate` | `npm run build:corporate` | `apps/corporate/dist` |
| `gravo-the-crest` | `npm run build:crest` | `apps/the-crest/dist` |

## Structure

```text
apps/
  corporate/       # Corporate website
  the-crest/       # GRAVO THE CREST project website
packages/
  shared-config/   # Company, project registry, contacts, metadata
  shared-ui/       # Reserved shared UI package for future reusable components
```

## Commands

From the repository root:

```powershell
npm install
npm run dev:corporate      # http://localhost:5173
npm run dev:crest          # http://localhost:5174
npm run build              # builds both apps
npm run build:corporate
npm run build:crest
```

The two apps have no runtime dependency on each other and can be deployed independently.

## Official Asset Integration

Central asset configuration lives in:

- `apps/the-crest/src/config.ts`
- `apps/corporate/src/config.ts`
- `packages/shared-config/src/index.ts`

### Already integrated

- `apps/the-crest/public/assets/images/building.jpeg` — official GRAVO THE CREST building render supplied by the client. Used as the project hero, overview/introduction image, architecture showcase, gallery, corporate project card, and Open Graph image reference.

### Pending official assets

Add the exact client-supplied files and set the corresponding config value:

- `brand.assets.gravoLogo`
- `brand.assets.crestLogo`
- `brand.assets.reraQr` — exact standalone QR image; do not regenerate, crop, recolor, or replace.
- `brand.assets.reraPoster`
- `brand.assets.brochure`
- official floor plans
- official interior renders
- official construction photographs

The UI already has ready slots for all of these assets.

## Verification Notes

- The office address is shown as the company office, not the project location.
- Project locality is displayed as “to be verified”.
- RERA-poster coordinates are stored in config but not presented as a verified location.
- No founding year, completion counts, awards, customer counts, unsupported amenities, fabricated prices, invented dimensions, fake milestones, or fake booking confirmations have been added.
- Enquiry forms validate inputs and construct WhatsApp messages. No fake backend confirmation is claimed.
- Representative internet photographs are labelled where appropriate and centrally configured for replacement.

## Deployment Domains (Suggested)

- Corporate: `gravobuildcon.in`
- Project: `thecrest.gravobuildcon.in`

These are suggestions only and are not assumed to be purchased.

Robots and sitemap files are included with these suggested canonical URLs; update them if different domains are used.
