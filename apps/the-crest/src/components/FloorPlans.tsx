import { useState } from 'react'
import { X, ZoomIn, FileImage, ArrowUpRight } from 'lucide-react'
import { Reveal } from './Reveal'
import { brand } from '../config'

type Plan = {
  id: string
  label: string
  title: string
  note: string
  // When official plans are provided, set image to the asset path.
  image: string
}

const plans: Plan[] = [
  {
    id: '2bhk',
    label: '2 BHK',
    title: '2 BHK Floor Plan',
    note: 'Official 2 BHK floor plan will be integrated from the client brochure.',
    image: '',
  },
  {
    id: '3bhk',
    label: '3 BHK',
    title: '3 BHK Floor Plan',
    note: 'Official 3 BHK floor plan will be integrated from the client brochure.',
    image: '',
  },
]

export function FloorPlans() {
  const [active, setActive] = useState<Plan['id']>('2bhk')
  const [lightbox, setLightbox] = useState<string | null>(null)
  const current = plans.find((p) => p.id === active)!

  return (
    <section id="floor-plans" className="bg-sand section-pad">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="label flex items-center gap-4 mb-6">
                <span className="inline-block h-px w-8 bg-[#AFA79D]" />
                Floor Plans
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-serif text-[clamp(34px,4.5vw,60px)] leading-[1] tracking-[-0.02em] text-ink">
                Planned with
                <span className="block italic text-[#6E665E]">purpose.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 text-[15px] leading-[1.9] text-[#4E4945] max-w-[360px]">
                Explore the layout of each residence. Official floor plans will be added here as soon as they are released by the developer.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-10 flex flex-col gap-3">
                {plans.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setActive(p.id)}
                    className={[
                      'flex items-center justify-between gap-4 px-5 py-4 rounded-[4px] border text-left transition-all duration-250',
                      active === p.id
                        ? 'bg-ink text-white border-ink'
                        : 'bg-transparent text-ink border-[#CFC6BB] hover:border-[#AFA79D]',
                    ].join(' ')}
                  >
                    <span>
                      <span className="block text-[14px] font-medium">{p.title}</span>
                      <span className={`block text-[11px] mt-1 ${active === p.id ? 'text-white/65' : 'text-stone'}`}>
                        Gravo The Crest
                      </span>
                    </span>
                    <ArrowUpRight className={`h-4 w-4 shrink-0 ${active === p.id ? 'text-white/70' : 'text-stone'}`} />
                  </button>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="mt-8 text-[12px] leading-[1.8] text-stone">
                Note: This section is ready for official floor-plan integration. No dimensions or layouts are invented.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <Reveal delay={0.1}>
              <div className="bg-[#FBF8F5] border border-[#D9D1C7] rounded-[6px] overflow-hidden shadow-soft">
                <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 border-b border-[#E3DBD0]">
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-stone">Configuration</p>
                    <p className="mt-1 font-serif text-[24px] text-ink">{current.title}</p>
                  </div>
                  {current.image && (
                    <button
                      onClick={() => setLightbox(current.image)}
                      className="inline-flex items-center gap-2 text-[12px] text-stone hover:text-ink transition-colors px-3 py-2 border border-[#D9D1C7] rounded-[4px]"
                    >
                      <ZoomIn className="h-4 w-4" />
                      <span className="hidden sm:inline">View larger</span>
                    </button>
                  )}
                </div>

                <div className="aspect-[4/3] sm:aspect-[5/4] bg-[#F1EBE4] flex items-center justify-center p-6 sm:p-10 relative">
                  {current.image ? (
                    <button
                      onClick={() => setLightbox(current.image)}
                      className="w-full h-full cursor-zoom-in"
                      aria-label={`Open ${current.title} in lightbox`}
                    >
                      <img src={current.image} alt={current.title} className="w-full h-full object-contain" />
                    </button>
                  ) : (
                    <div className="text-center max-w-[420px] mx-auto">
                      <div className="mx-auto mb-6 h-20 w-20 rounded-full border border-[#D3CABF] bg-[#F7F3EE] flex items-center justify-center">
                        <FileImage className="h-8 w-8 text-[#A8A096]" strokeWidth={1.2} />
                      </div>
                      <p className="font-serif text-[28px] sm:text-[32px] text-ink leading-[1.2]">
                        {current.label} Floor Plan
                      </p>
                      <p className="mt-4 text-[14px] leading-[1.8] text-stone">
                        {current.note}
                      </p>
                      <div className="mt-8 inline-flex items-center gap-3 px-5 py-3 border border-dashed border-[#CFC6BB] rounded-[4px] text-[11px] tracking-[0.12em] uppercase text-stone">
                        <span className="h-1.5 w-1.5 rounded-full bg-champagne" />
                        Official plan coming soon
                      </div>
                    </div>
                  )}
                </div>

                <div className="px-5 sm:px-6 py-4 border-t border-[#E3DBD0] flex flex-wrap items-center justify-between gap-3">
                  <p className="text-[11px] text-stone">GRAVO THE CREST &bull; {brand.project.status}</p>
                  <a
                    href={`https://wa.me/${brand.company.whatsapp}?text=${encodeURIComponent(`Hello, I would like to request the ${current.label} floor plan for GRAVO THE CREST.`)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-[12px] font-medium text-ink hover:text-stone transition-colors"
                  >
                    Request floor plan on WhatsApp
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Lightbox for when real plan image is set */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[80] bg-black/85 flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Floor plan viewer"
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-5 right-5 h-11 w-11 inline-flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={lightbox}
            alt="Floor plan"
            className="max-w-full max-h-full object-contain rounded-[4px]"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  )
}
