import { useEffect, useState, useCallback } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { Reveal } from './Reveal'
import { brand } from '../config'

type GItem = { src: string; alt: string; tag: string }

const items: GItem[] = [
  { src: brand.assets.heroBuilding, alt: 'GRAVO THE CREST official building render', tag: 'Official Render' },
  { src: brand.images.interiorLiving, alt: 'Luxury living room interior - representative', tag: 'Living' },
  { src: brand.images.heroExterior, alt: 'Contemporary residential exterior - representative', tag: 'Architecture' },
  { src: brand.images.interiorDining, alt: 'Dining space interior - representative', tag: 'Dining' },
  { src: brand.images.interiorBedroom, alt: 'Bedroom interior - representative', tag: 'Bedroom' },
  { src: brand.images.kitchen, alt: 'Modern kitchen interior - representative', tag: 'Kitchen' },
  { src: brand.images.balcony, alt: 'Balcony view - representative', tag: 'Balcony' },
  { src: brand.images.interiorDetail, alt: 'Interior design detail - representative', tag: 'Details' },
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
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [index, close, prev, next])

  return (
    <section id="gallery" className="bg-ivory section-pad">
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
              Explore the visual world of GRAVO THE CREST &mdash; from its architectural presence to the character of the spaces within.
            </p>
          </Reveal>
        </div>

        {/* Featured + grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
          {/* Featured large */}
          <Reveal className="md:col-span-7">
            <button
              onClick={() => setIndex(0)}
              className="group relative block w-full aspect-[4/5] sm:aspect-[4/4.5] rounded-[6px] overflow-hidden bg-[#D9D1C8] text-left"
              aria-label="Open image: GRAVO THE CREST official building render"
            >
              <img src={items[0].src} alt={items[0].alt} className="h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 sm:bottom-7 sm:left-7">
                <span className="inline-flex bg-white/90 text-ink text-[9px] font-semibold tracking-[0.16em] uppercase px-3 py-1.5 rounded-[3px] mb-3">{items[0].tag}</span>
                <p className="font-serif text-white text-[28px] sm:text-[34px] leading-none">The Crest</p>
              </div>
            </button>
          </Reveal>

          {/* Right column */}
          <div className="md:col-span-5 grid grid-cols-2 md:grid-cols-1 gap-4 sm:gap-5">
            {items.slice(1, 3).map((item, i) => (
              <Reveal key={item.src + i} delay={0.05 * (i + 1)} className="h-full">
                <button
                  onClick={() => setIndex(i + 1)}
                  className="group relative block w-full aspect-[4/3] md:aspect-auto md:h-full min-h-[180px] rounded-[6px] overflow-hidden bg-[#D9D1C8] text-left"
                  aria-label={`Open image: ${item.alt}`}
                >
                  <img src={item.src} alt={item.alt} className="h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-80" />
                  <span className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 text-white/90 text-[10px] font-medium tracking-[0.14em] uppercase">{item.tag}</span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Bottom grid */}
        <div className="mt-4 sm:mt-5 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
          {items.slice(3).map((item, i) => (
            <Reveal key={item.src + i} delay={Math.min(i * 0.04, 0.2)}>
              <button
                onClick={() => setIndex(i + 3)}
                className="group relative block w-full aspect-[4/5] rounded-[6px] overflow-hidden bg-[#D9D1C8] text-left"
                aria-label={`Open image: ${item.alt}`}
              >
                <img src={item.src} alt={item.alt} className="h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-70" />
                <span className="absolute bottom-3 left-3 text-white/90 text-[10px] font-medium tracking-[0.14em] uppercase">{item.tag}</span>
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-6">
          <p className="text-[11px] text-stone leading-relaxed">
            * Gallery includes the official GRAVO THE CREST building render and representative interior/architectural images for visual reference. Representative images do not depict actual project interiors.
          </p>
        </Reveal>
      </div>

      {/* Lightbox */}
      {index !== null && (
        <div
          className="fixed inset-0 z-[80] bg-[#141312]/95 flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery lightbox"
        >
          <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-4 text-white/80">
            <p className="text-[12px] tracking-[0.1em]">
              <span className="text-white">{index + 1}</span> / {items.length}
              <span className="ml-4 text-white/60 hidden sm:inline">{items[index].tag}</span>
            </p>
            <button
              onClick={close}
              className="h-10 w-10 inline-flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              aria-label="Close gallery"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="flex-1 relative flex items-center justify-center px-4 sm:px-16 pb-6 min-h-0">
            <button
              onClick={prev}
              className="absolute left-2 sm:left-5 top-1/2 -translate-y-1/2 h-11 w-11 sm:h-12 sm:w-12 inline-flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-10"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="max-w-[1400px] max-h-full w-full h-full flex items-center justify-center">
              <img
                src={items[index].src}
                alt={items[index].alt}
                className="max-w-full max-h-full object-contain rounded-[2px]"
              />
            </div>
            <button
              onClick={next}
              className="absolute right-2 sm:right-5 top-1/2 -translate-y-1/2 h-11 w-11 sm:h-12 sm:w-12 inline-flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-10"
              aria-label="Next image"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
          <div className="px-4 sm:px-6 pb-5 text-center">
            <p className="text-[12px] text-white/60">{items[index].alt}</p>
          </div>
        </div>
      )}
    </section>
  )
}
