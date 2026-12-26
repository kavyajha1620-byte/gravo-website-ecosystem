import { useState } from 'react'
import { X, ZoomIn, ArrowUpRight, Play } from 'lucide-react'
import { Reveal } from './Reveal'
import { brand } from '../config'

type Room = { no: number; name: string; size: string }
type Plan = {
  id: string
  label: string
  title: string
  area: string
  image: string
  imageAlt: string
  rooms: Room[]
}

const plans: Plan[] = [
  {
    id: '2bhk',
    label: '2 BHK',
    title: '2 BHK',
    area: 'Built-up Area 848.77 sq ft',
    image: '/assets/media/plan-2bhk.jpeg',
    imageAlt: '2 BHK floor plan - GRAVO THE CREST (built-up area 848.77 sq ft)',
    rooms: [
      { no: 1, name: 'Drawing/Dining', size: `19'-10" x 10'-6"` },
      { no: 2, name: 'Kitchen', size: `10'-5" x 11'-0"` },
      { no: 3, name: 'Balcony', size: `4'-0" wide` },
      { no: 4, name: 'Bedroom', size: `10'-0" x 12'-0"` },
      { no: 5, name: 'Toilet', size: `4'-6" x 8'-7"` },
      { no: 6, name: 'Toilet', size: `4'-6" x 8'-7"` },
      { no: 7, name: 'Bedroom', size: `10'-0" x 13'-0"` },
    ],
  },
  {
    id: '3bhk',
    label: '3 BHK',
    title: '3 BHK',
    area: 'Built-up Area 1159.55 sq ft',
    image: '/assets/media/plan-3bhk.jpeg',
    imageAlt: '3 BHK floor plan - GRAVO THE CREST (built-up area 1159.55 sq ft)',
    rooms: [
      { no: 1, name: 'Drawing', size: `10'-0" x 15'-0"` },
      { no: 2, name: 'Dining', size: `13'-2" x 9'-0"` },
      { no: 3, name: 'Bedroom', size: `13'-2" x 10'-0"` },
      { no: 4, name: 'Balcony', size: `4'-0" wide` },
      { no: 5, name: 'Kitchen', size: `9'-6" x 6'-0"` },
      { no: 6, name: 'Bedroom', size: `13'-2" x 10'-0"` },
      { no: 7, name: 'Balcony', size: `5'-0" wide` },
      { no: 8, name: 'Toilet', size: `4'-7" x 7'-6"` },
      { no: 9, name: 'Balcony', size: `5'-0" wide` },
      { no: 10, name: 'Bedroom', size: `10'-0" x 13'-0"` },
      { no: 11, name: 'Toilet', size: `6'-0" x 6'-0"` },
    ],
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
  const [lightbox, setLightbox] = useState<Plan | null>(null)
  const [zoom, setZoom] = useState(1)
  const [playing, setPlaying] = useState<Record<string, boolean>>({})
  const current = plans.find((p) => p.id === active)!

  const openLightbox = (plan: Plan) => {
    setLightbox(plan)
    setZoom(1)
  }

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
                Explore the planning behind each residence. View the floor plan, room layout, and walkthrough videos for GRAVO THE CREST.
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
                <p className="font-serif text-[28px] text-ink">{current.title} Plan</p>
                <p className="mt-2 text-[14px] leading-[1.85] text-stone">{current.area}</p>
                <p className="mt-4 text-[14px] leading-[1.85] text-stone max-w-[340px]">
                  Tap the plan to open it full screen and zoom in for details.
                </p>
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
              <div className="bg-ivory border border-[#D8D0C5] rounded-[6px] overflow-hidden">
                <div className="relative bg-white">
                  <button
                    type="button"
                    onClick={() => openLightbox(current)}
                    className="block w-full cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
                    aria-label={`Open ${current.label} floor plan full screen`}
                  >
                    <img
                      src={current.image}
                      alt={current.imageAlt}
                      className="block w-auto max-w-full h-auto max-h-[70vh] lg:max-h-[78vh] object-contain bg-white mx-auto"
                      loading="lazy"
                    />
                  </button>
                  <button
                    onClick={() => openLightbox(current)}
                    className="absolute top-4 right-4 h-10 w-10 inline-flex items-center justify-center rounded-full bg-white/92 border border-[#DDD5CA] text-ink hover:bg-white transition-colors shadow-soft"
                    aria-label="Zoom floor plan"
                  >
                    <ZoomIn className="h-4 w-4" />
                  </button>
                  <div className="absolute bottom-4 left-4">
                    <span className="inline-flex bg-white/92 border border-[#DDD5CA] text-[#5E5852] text-[10px] tracking-[0.14em] uppercase px-3 py-2 rounded-[3px]">
                      {current.label} &middot; GRAVO THE CREST
                    </span>
                  </div>
                </div>

                <div className="px-5 sm:px-7 py-6 border-t border-[#DDD5CA] bg-[#FBF8F5]">
                  <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-5">
                    <div>
                      <p className="font-serif text-[30px] leading-none text-ink">{current.title}</p>
                      <p className="mt-2 text-[13px] text-stone">{current.area}</p>
                    </div>
                    <p className="text-[10px] tracking-[0.14em] uppercase text-[#8A847D]">Room details</p>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[320px]">
                      <thead>
                        <tr className="border-b border-[#D8D0C5] text-[10px] tracking-[0.16em] uppercase text-stone">
                          <th className="py-3 pr-4 font-semibold w-14">No.</th>
                          <th className="py-3 pr-4 font-semibold">Room</th>
                          <th className="py-3 font-semibold">Size</th>
                        </tr>
                      </thead>
                      <tbody>
                        {current.rooms.map((room) => (
                          <tr key={`${current.id}-${room.no}-${room.name}`} className="border-b border-[#E7E0D7] last:border-b-0">
                            <td className="py-3 pr-4 text-[13px] text-stone align-top">{room.no}</td>
                            <td className="py-3 pr-4 text-[14px] text-ink align-top">{room.name}</td>
                            <td className="py-3 text-[14px] text-[#4E4945] align-top whitespace-nowrap">{room.size}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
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
          className="fixed inset-0 z-[100] bg-[#1A1816]/95 flex flex-col p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Floor plan preview"
          onClick={() => setLightbox(null)}
        >
          <div className="flex items-center justify-between gap-4 text-white mb-4">
            <div>
              <p className="text-[10px] tracking-[0.2em] uppercase text-white/60">{lightbox.label} Floor Plan</p>
              <p className="font-serif text-[24px] leading-tight">{lightbox.title} <span className="text-white/70 text-[16px] font-sans">{lightbox.area}</span></p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={(e) => { e.stopPropagation(); setZoom((z) => Math.max(1, +(z - 0.25).toFixed(2))) }}
                className="h-10 px-3 inline-flex items-center justify-center rounded-full text-white/85 hover:text-white hover:bg-white/10 transition-colors border border-white/15 text-sm"
                aria-label="Zoom out"
              >
                −
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); setZoom(1) }}
                className="h-10 px-3 inline-flex items-center justify-center rounded-full text-white/85 hover:text-white hover:bg-white/10 transition-colors border border-white/15 text-[11px] tracking-[0.08em] uppercase"
                aria-label="Reset zoom"
              >
                {Math.round(zoom * 100)}%
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); setZoom((z) => Math.min(3, +(z + 0.25).toFixed(2))) }}
                className="h-10 px-3 inline-flex items-center justify-center rounded-full text-white/85 hover:text-white hover:bg-white/10 transition-colors border border-white/15 text-sm"
                aria-label="Zoom in"
              >
                +
              </button>
              <button
                onClick={() => setLightbox(null)}
                className="h-10 w-10 inline-flex items-center justify-center rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>
          <div className="flex-1 overflow-auto rounded-[4px] bg-[#F7F4EF]" onClick={(e) => e.stopPropagation()}>
            <div className="w-full min-h-full flex items-start justify-center p-2 sm:p-4">
              <img
                src={lightbox.image}
                alt={lightbox.imageAlt}
                className="max-w-none shrink-0 bg-white shadow-soft"
                style={{ width: `${zoom * 100}%`, height: 'auto' }}
                draggable={false}
              />
            </div>
          </div>
          <p className="mt-3 text-[11px] text-white/55 text-center">Tap + / − to zoom. Scroll to pan when zoomed.</p>
        </div>
      )}
    </section>
  )
}
