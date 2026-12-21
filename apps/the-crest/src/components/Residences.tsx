import { ArrowUpRight, BedDouble, Bath, Maximize } from 'lucide-react'
import { Reveal, RevealImage } from './Reveal'
import { brand } from '../config'

const residences = [
  {
    name: '2 BHK Residence',
    tag: '2 BHK',
    description:
      'A well-proportioned home designed for comfort and ease — with light-filled living spaces, thoughtful separation of private and social zones, and a layout that feels naturally balanced.',
    image: brand.images.interiorLiving,
    imageAlt: 'Representative 2 BHK living space interior',
    points: ['Living & dining', 'Comfortable bedrooms', 'Planned kitchen', 'Balcony / light'],
  },
  {
    name: '3 BHK Residence',
    tag: '3 BHK',
    description:
      'A generous residence for families who want room to grow — offering expansive living areas, refined private spaces, and a sense of openness that elevates everyday life.',
    image: brand.images.interiorBedroom,
    imageAlt: 'Representative 3 BHK bedroom interior',
    points: ['Spacious living', 'Private bedrooms', 'Family comfort', 'Refined finishes'],
  },
]

export function Residences() {
  const go = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="residences" className="bg-ivory section-pad">
      <div className="container-wide">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14">
          <div>
            <Reveal>
              <p className="label flex items-center gap-4 mb-6">
                <span className="inline-block h-px w-8 bg-[#AFA79D]" />
                Residences
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-serif text-[clamp(34px,4.8vw,64px)] leading-[1] tracking-[-0.02em] text-ink">
                Spaces made
                <span className="block italic text-[#6E665E]">for living well.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-[420px] text-[15px] leading-[1.9] text-[#4E4945]">
              Choose from two thoughtfully planned configurations, each designed to bring light, comfort, and quiet elegance into everyday life.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {residences.map((r, i) => (
            <Reveal key={r.tag} delay={i * 0.1}>
              <article className="group bg-[#FBF8F5] border border-[#DDD5CA] rounded-[6px] overflow-hidden hover:shadow-card transition-shadow duration-500">
                <RevealImage className="aspect-[4/3] bg-[#D9D1C8]">
                  <div className="relative h-full w-full overflow-hidden">
                    <img
                      src={r.image}
                      alt={r.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="inline-flex items-center bg-white/90 backdrop-blur-sm text-ink text-[10px] font-semibold tracking-[0.18em] uppercase px-4 py-2 rounded-[3px]">
                        {r.tag}
                      </span>
                    </div>
                    <div className="absolute bottom-4 right-4">
                      <span className="inline-flex items-center bg-black/30 backdrop-blur-sm text-white/90 text-[10px] tracking-[0.1em] px-3 py-1.5 rounded-[3px]">
                        Representative image
                      </span>
                    </div>
                  </div>
                </RevealImage>
                <div className="p-6 sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-serif text-[32px] sm:text-[36px] leading-[1.1] text-ink">{r.name}</h3>
                      <p className="mt-2 text-[12px] tracking-[0.1em] text-stone uppercase">Gravo The Crest</p>
                    </div>
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D6CDC2] text-stone shrink-0">
                      <BedDouble className="h-4 w-4" strokeWidth={1.5} />
                    </span>
                  </div>
                  <p className="mt-5 text-[14px] leading-[1.85] text-[#4E4945] max-w-[480px]">
                    {r.description}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
                    {r.points.map((pt) => (
                      <span key={pt} className="inline-flex items-center gap-2 text-[12px] text-stone">
                        <span className="h-1 w-1 rounded-full bg-[#B8AEA2]" />
                        {pt}
                      </span>
                    ))}
                  </div>
                  <div className="mt-8 pt-6 border-t border-[#E3DBD0] flex flex-wrap items-center justify-between gap-4">
                    <p className="text-[12px] text-stone">
                      Floor plan: <span className="text-ink/70">Official plan to be integrated</span>
                    </p>
                    <button
                      onClick={() => go('#floor-plans')}
                      className="inline-flex items-center gap-2 text-[13px] font-medium text-ink border-b border-ink/25 pb-0.5 hover:border-ink transition-colors"
                    >
                      View floor plan
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-8">
          <p className="text-[11px] text-stone leading-relaxed">
            * Images shown are representative interiors for visual reference. Apartment areas, dimensions, and floor-specific details will be shared upon official plan release.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
