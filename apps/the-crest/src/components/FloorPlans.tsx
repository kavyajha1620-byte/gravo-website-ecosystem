import { useState } from 'react'
import { X, ZoomIn, FileImage, ArrowUpRight, Play } from 'lucide-react'
import { Reveal } from './Reveal'
import { brand } from '../config'

type Plan = {
  id: string
  label: string
  title: string
  note: string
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

const walkthroughs = [
  {
    title: 'Flat 01 | 3 BHK',
    src: brand.media.flat01,
    poster: brand.media.heroPoster,
    note: 'Full walkthrough of Flat 01 (3 BHK).',
  },
  {
    title: 'Flat 02 | 3 BHK',
    src: brand.media.flat02,
    poster: brand.media.heroPoster,
    note: 'Full walkthrough of Flat 02 (3 BHK).',
  },
]

export function FloorPlans() {
  const [active, setActive] = useState<Plan['id']>('2bhk')
  const [lightbox, setLightbox] = useState<string | null>(null)
  const [playing, setPlaying] = useState<Record<string, boolean>>({})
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
                Spaces that
                <span className="block italic text-[#6E665E]">make sense.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 text-[15px] leading-[1.9] text-[#4E4945] max-w-[360px]">
                Explore the planning behind each residence. Official floor plan drawings will be added from the client brochure, alongside walkthrough videos of sample flats.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-8 flex gap-3">
                {plans.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setActive(p.id)}
                    className={`px-6 py-3 rounded-[4px] text-[13px] font-medium tracking-[0.02em] border transition-all duration-300 ${
                      active === p.id
                        ? 'bg-ink text-white border-ink'
                        : 'bg-transparent text-ink border-[#CFC6BB] hover:border-ink'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-10 pt-8 border-t border-[#D8D0C5]">
                <p className="font-serif text-[28px] text-ink">{current.title}</p>
                <p className="mt-3 text-[14px] leading-[1.85] text-stone max-w-[340px]">{current.note}</p>
                <a
                  href="#enquire"
                  onClick={(e) => {
                    e.preventDefault()
                    document.querySelector('#enquire')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }}
                  className="mt-6 inline-flex items-center gap-2 text-[13px] font-medium text-ink border-b border-ink/30 pb-1 hover:border-ink transition-colors"
                >
                  Request detailed plan
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <Reveal delay={0.1}>
              <div className="relative bg-ivory border border-[#D8D0C5] rounded-[6px] overflow-hidden min-h-[420px] sm:min-h-[560px] flex items-center justify-center">
                {current.image ? (
                  <>
                    <img
                      src={current.image}
                      alt={`${current.title} - GRAVO THE CREST`}
                      className="w-full h-full object-contain bg-white"
                      loading="lazy"
                    />
                    <button
                      onClick={() => setLightbox(current.image)}
                      className="absolute top-4 right-4 h-10 w-10 inline-flex items-center justify-center rounded-full bg-white/90 border border-[#DDD5CA] text-ink hover:bg-white transition-colors"
                      aria-label="Zoom floor plan"
                    >
                      <ZoomIn className="h-4 w-4" />
                    </button>
                  </>
                ) : (
                  <div className="text-center px-8 py-16 max-w-[360px]">
                    <div className="mx-auto h-14 w-14 rounded-full bg-taupe flex items-center justify-center text-stone mb-5">
                      <FileImage className="h-6 w-6" strokeWidth={1.2} />
                    </div>
                    <p className="font-serif text-[28px] text-ink">{current.label} Plan</p>
                    <p className="mt-3 text-[13px] leading-[1.8] text-stone">
                      Official {current.label} floor plan image will be placed here once provided by the client.
                    </p>
                    <p className="mt-6 inline-flex items-center gap-2 text-[10px] tracking-[0.18em] uppercase text-[#8A847D] border border-[#D6CDC2] px-3 py-2 rounded-[3px]">
                      Awaiting official plan
                    </p>
                  </div>
                )}
                <div className="absolute bottom-4 left-4">
                  <span className="inline-flex bg-white/90 border border-[#DDD5CA] text-[#5E5852] text-[10px] tracking-[0.14em] uppercase px-3 py-2 rounded-[3px]">
                    {current.label} &middot; GRAVO THE CREST
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 sm:mt-20 border-t border-[#D8D0C5] pt-12">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
              <div>
                <p className="label flex items-center gap-4 mb-5">
                  <span className="inline-block h-px w-8 bg-[#AFA79D]" />
                  Flat Walkthroughs
                </p>
                <h3 className="font-serif text-[clamp(30px,4vw,48px)] leading-[1.05] tracking-[-0.02em] text-ink">
                  Walk through the <span className="italic text-[#6E665E]">space.</span>
                </h3>
              </div>
              <p className="max-w-[420px] text-[14px] leading-[1.85] text-[#4E4945]">
                Explore sample flat walkthrough videos. Tap play to view. Videos are shown in their original vertical format.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {walkthroughs.map((w, i) => (
              <Reveal key={w.title} delay={i * 0.06}>
                <article className="bg-ivory border border-[#D8D0C5] rounded-[6px] overflow-hidden">
                  <div className="relative bg-[#141312] aspect-[9/16] max-h-[72vh] mx-auto flex items-center justify-center">
                    <video
                      className="h-full w-full object-contain bg-[#141312]"
                      controls
                      playsInline
                      preload="metadata"
                      poster={w.poster}
                      aria-label={`${w.title} walkthrough video`}
                      onPlay={() => setPlaying((p) => ({ ...p, [w.title]: true }))}
                    >
                      <source src={w.src} type="video/mp4" />
                    </video>
                    {!playing[w.title] && (
                      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                        <div className="h-14 w-14 rounded-full bg-black/35 border border-white/40 backdrop-blur-sm flex items-center justify-center text-white">
                          <Play className="h-5 w-5 ml-0.5" />
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-[10px] tracking-[0.18em] uppercase text-stone mb-2">Walkthrough Video</p>
                        <h4 className="font-serif text-[28px] leading-none text-ink">{w.title}</h4>
                        <p className="mt-2 text-[13px] leading-[1.75] text-stone">{w.note}</p>
                      </div>
                      <span className="inline-flex shrink-0 text-[9px] tracking-[0.14em] uppercase text-[#7A746D] border border-[#D6CDC2] px-2.5 py-1.5 rounded-[3px]">3 BHK</span>
                    </div>
                    <p className="mt-4 text-[10px] tracking-[0.12em] uppercase text-[#A29A90]">Project walkthrough (artist's impression / sample flat video)</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-[100] bg-[#1A1816]/95 flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Floor plan preview"
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 h-11 w-11 inline-flex items-center justify-center rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={lightbox}
            alt="Floor plan enlarged view"
            className="max-w-6xl w-full max-h-[88vh] object-contain bg-white rounded-[4px]"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  )
}
