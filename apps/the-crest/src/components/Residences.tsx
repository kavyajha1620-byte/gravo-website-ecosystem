import { ArrowUpRight, BedDouble, Bath, Maximize } from 'lucide-react'
import { Reveal, RevealImage } from './Reveal'
import { brand } from '../config'

const residences = [
  {
    name: '2 BHK Residence',
    tag: '2 BHK',
    description:
      'A well-proportioned home designed for comfort and ease — with light-filled living spaces, thoughtful separation of private and social zones, and a layout that feels naturally balanced.',
    image: brand.media.livingPhoto,
    imageAlt: 'GRAVO THE CREST living and dining interior (project visual)',
    points: ['Living & dining', 'Comfortable bedrooms', 'Planned kitchen', 'Balcony / light'],
  },
  {
    name: '3 BHK Residence',
    tag: '3 BHK',
    description:
      'A generous residence for families who want room to grow — offering expansive living areas, refined private spaces, and a sense of openness that elevates everyday life.',
    image: brand.images.interiorBedroom,
    imageAlt: 'Representative bedroom interior (artist\'s impression)',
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
        <div className="max-w-[760px] mb-14 sm:mb-16">
          <Reveal>
            <p className="label flex items-center gap-4 mb-6">
              <span className="inline-block h-px w-8 bg-[#AFA79D]" />
              Residences
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-serif text-[clamp(36px,5.2vw,72px)] leading-[0.96] tracking-[-0.02em] text-ink">
              Thoughtful homes.
              <span className="block italic text-[#6E665E]">Comfortable living.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-[15px] sm:text-[16px] leading-[1.9] text-[#4E4945] max-w-[600px]">
              GRAVO THE CREST offers well-planned 2 and 3 BHK residences designed around light, proportion, and the simple comfort of everyday living.
            </p>
          </Reveal>
        </div>

        <div className="space-y-8 lg:space-y-0 lg:grid lg:grid-cols-2 lg:gap-8">
          {residences.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.08}>
              <article className="group bg-[#FBF8F5] border border-[#DDD5CA] rounded-[6px] overflow-hidden hover:shadow-card transition-shadow duration-500">
                <RevealImage className="overflow-hidden">
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#D9D1C8]">
                    <img
                      src={r.image}
                      alt={r.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="inline-flex bg-white/92 backdrop-blur-sm text-ink text-[10px] font-semibold tracking-[0.18em] uppercase px-3 py-2 rounded-[3px]">
                        {r.tag}
                      </span>
                    </div>
                  </div>
                </RevealImage>

                <div className="p-6 sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-serif text-[34px] sm:text-[40px] leading-[1.05] text-ink">{r.name}</h3>
                    <span className="hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D3CAC0] text-stone">
                      <BedDouble className="h-4 w-4" strokeWidth={1.4} />
                    </span>
                  </div>

                  <p className="mt-4 text-[14px] sm:text-[15px] leading-[1.85] text-[#56514C] max-w-[480px]">
                    {r.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
                    {r.points.map((p) => (
                      <span key={p} className="inline-flex items-center gap-2 text-[11px] tracking-[0.08em] text-stone">
                        <span className="h-1 w-1 rounded-full bg-[#B8AEA3]" />
                        {p}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 pt-5 border-t border-[#E3DBD1] flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-5 text-[11px] tracking-[0.12em] uppercase text-[#7A746D]">
                      <span className="inline-flex items-center gap-2"><Maximize className="h-3.5 w-3.5" /> Well-planned</span>
                      <span className="inline-flex items-center gap-2"><Bath className="h-3.5 w-3.5" /> Refined comfort</span>
                    </div>
                    <button
                      onClick={() => go('#floor-plans')}
                      className="inline-flex items-center gap-2 text-[13px] font-medium text-ink hover:gap-3 transition-all"
                    >
                      View floor plan
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-8">
          <p className="text-[11px] text-stone">* Images shown are project/representative visuals (artist's impression where applicable). For actual layouts and specifications, refer to official plans and RERA details.</p>
        </Reveal>
      </div>
    </section>
  )
}
