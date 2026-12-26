import { useEffect, useState, useCallback } from 'react'
import { X, ChevronLeft, ChevronRight, Play } from 'lucide-react'
import { Reveal } from './Reveal'
import { brand } from '../config'

type GItem = { src?: string; video?: string; poster?: string; alt: string; tag: string; kind: 'image' | 'video'; note?: string }

const items: GItem[] = [
  { kind: 'image', src: brand.assets.heroBuilding, alt: 'GRAVO THE CREST official building render', tag: 'Official Render', note: "Official project render (artist's impression)." },
  { kind: 'video', video: brand.media.living, poster: brand.media.heroPoster, alt: 'Living room video', tag: 'Living', note: "Project video (artist's impression)." },
  { kind: 'image', src: brand.media.livingPhoto, alt: 'Living and dining interior', tag: 'Living & Dining', note: "Project photo / artist's impression." },
  { kind: 'video', video: brand.media.kitchen, poster: brand.media.heroPoster, alt: 'Kitchen video', tag: 'Kitchen', note: "Project video (artist's impression)." },
  { kind: 'video', video: brand.media.bedroom, poster: brand.media.heroPoster, alt: 'Bedroom video', tag: 'Bedroom', note: "Project video (artist's impression)." },
  { kind: 'image', src: brand.media.posters.night, alt: 'GRAVO THE CREST night poster - Creating Legacies', tag: 'Project Poster', note: 'Project poster (artist\'s impression).' },
  { kind: 'image', src: brand.media.posters.amenitiesPrice, alt: 'GRAVO THE CREST building, gym and parking poster', tag: 'Project Poster', note: 'Project poster (artist\'s impression).' },
  { kind: 'image', src: brand.media.posters.address, alt: 'GRAVO THE CREST daytime poster with project details', tag: 'Project Poster', note: 'Project poster (artist\'s impression).' },
  { kind: 'image', src: brand.media.posters.keyhole, alt: 'GRAVO THE CREST keyhole poster - Where Modern Living', tag: 'Project Poster', note: 'Project poster (artist\'s impression).' },
  { kind: 'image', src: brand.media.posters.newBeginnings, alt: 'GRAVO THE CREST door-hanger poster - New Beginnings', tag: 'Project Poster', note: 'Project poster (artist\'s impression).' },
  { kind: 'image', src: brand.images.balcony, alt: 'Balcony view - representative image', tag: 'Balcony', note: 'Representative image.' },
]

export function Gallery() {
  const [index, setIndex] = useState<number | null>(null)

  const close = useCallback(() => setIndex(null), [])
  const prev = useCallback(() => setIndex((i) => (i === null ? null : (i - 1 + items.length) % items.length)), [])
  const next = useCallback(() => setIndex((i) => (i === null ? null : (i + 1) % items.length)), [])

  useEffect(() => {
    if (index === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [index, close, prev, next])

  return (
    <section id="gallery" className="bg-sand section-pad">
      <div className="container-wide">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14">
          <div>
            <Reveal>
              <p className="label flex items-center gap-4 mb-6">
                <span className="inline-block h-px w-8 bg-[#AFA79D]" />
                Gallery
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-serif text-[clamp(34px,4.8vw,64px)] leading-[1] tracking-[-0.02em] text-ink">
                A closer
                <span className="block italic text-[#6E665E]">look.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-[420px] text-[15px] leading-[1.9] text-[#4E4945]">
              Project visuals, interior walkthrough moments, and official posters for GRAVO THE CREST. Posters are shown in full without cropping.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {items.map((item, i) => (
            <Reveal key={`${item.tag}-${i}`} delay={Math.min(i * 0.03, 0.2)}>
              <button
                onClick={() => setIndex(i)}
                className={`group relative w-full overflow-hidden rounded-[4px] bg-[#1A1816] border border-[#DDD5CA] focus:outline-none focus-visible:ring-2 focus-visible:ring-ink ${
                  i === 0 ? 'aspect-[4/5] md:aspect-[3/4]' : 'aspect-[4/5]'
                }`}
                aria-label={`Open ${item.tag}`}
              >
                {item.kind === 'video' ? (
                  <>
                    <video className="h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]" muted playsInline preload="metadata" poster={item.poster}>
                      <source src={item.video} type="video/mp4" />
                    </video>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/35 border border-white/40 text-white backdrop-blur-sm">
                        <Play className="h-4 w-4 ml-0.5" />
                      </span>
                    </div>
                  </>
                ) : (
                  <img
                    src={item.src}
                    alt={item.alt}
                    className={`h-full w-full transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] ${item.tag === 'Project Poster' ? 'object-contain bg-[#F3EEE8] p-2' : 'object-cover'}`}
                    loading="lazy"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-400">
                  <span className="text-[9px] tracking-[0.16em] uppercase text-white/90">{item.tag}</span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.05} className="mt-6">
          <p className="text-[11px] text-stone">* Videos/photos include project media and artist's impressions. Posters are shown in full (not cropped). Representative images are labeled.</p>
        </Reveal>
      </div>

      {index !== null && (
        <div
          className="fixed inset-0 z-[100] bg-[#1A1816]/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery lightbox"
          onClick={close}
        >
          <button onClick={close} className="absolute top-4 right-4 sm:top-6 sm:right-6 h-11 w-11 inline-flex items-center justify-center rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors" aria-label="Close">
            <X className="h-5 w-5" />
          </button>
          <button onClick={(e) => { e.stopPropagation(); prev() }} className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 h-11 w-11 inline-flex items-center justify-center rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors" aria-label="Previous image">
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button onClick={(e) => { e.stopPropagation(); next() }} className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 h-11 w-11 inline-flex items-center justify-center rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors" aria-label="Next image">
            <ChevronRight className="h-6 w-6" />
          </button>
          <div className="max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
            <div className="relative bg-[#0F0E0D] rounded-[4px] overflow-hidden border border-white/10">
              {items[index].kind === 'video' ? (
                <video key={items[index].video} className="w-full max-h-[78vh] object-contain bg-black" controls autoPlay playsInline preload="metadata" poster={items[index].poster}>
                  <source src={items[index].video} type="video/mp4" />
                </video>
              ) : (
                <img src={items[index].src} alt={items[index].alt} className="w-full max-h-[78vh] object-contain bg-black" />
              )}
            </div>
            <div className="mt-4 flex items-center justify-between gap-4 text-white/75">
              <div>
                <p className="text-[10px] tracking-[0.2em] uppercase">{items[index].tag}</p>
                <p className="text-[11px] text-white/45 mt-1">{items[index].note}</p>
              </div>
              <p className="text-[11px] tracking-[0.16em] text-white/45">{index + 1} / {items.length}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
