import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, MapPin, ChevronDown } from 'lucide-react'
import { brand } from '../config'

export function Hero() {
  const reduce = useReducedMotion()
  const p = brand.project

  const go = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const fadeUp = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1], delay },
        }

  const fadeIn = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          transition: { duration: 1.1, ease: [0.16, 1, 0.3, 1], delay },
        }

  return (
    <section id="home" className="bg-taupe px-3 sm:px-5 md:px-8 pt-3 sm:pt-5 md:pt-6 pb-3 sm:pb-5">
      {/* Framed hero canvas */}
      <div className="relative mx-auto w-full max-w-[1680px] min-h-[760px] sm:min-h-[820px] lg:min-h-[900px] rounded-[18px] sm:rounded-[22px] overflow-hidden border border-white/35 shadow-[0_20px_80px_rgba(26,24,22,0.18)] bg-[#A89B8E]">
        {/* Main building image */}
        <div className="absolute inset-0">
          <motion.img
            src={brand.assets.heroBuilding}
            alt="GRAVO THE CREST - contemporary residential building exterior"
            className="h-full w-full object-cover object-[center_38%]"
            {...(reduce
              ? {}
              : {
                  initial: { scale: 1.04 },
                  animate: { scale: 1 },
                  transition: { duration: 1.8, ease: [0.16, 1, 0.3, 1] },
                })}
            fetchPriority="high"
            decoding="async"
          />
          {/* Top veil for nav readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/10 to-transparent" style={{ height: '42%' }} />
          {/* Bottom gradient for text readability */}
          <div className="absolute inset-x-0 bottom-0 h-[48%] bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
          {/* Soft overall vignette */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.18)_100%)]" />
        </div>

        {/* Oversized background typography behind/around building */}
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden" aria-hidden="true">
          <motion.div
            className="absolute left-1/2 top-[19%] sm:top-[17%] lg:top-[15%] -translate-x-1/2 whitespace-nowrap"
            {...fadeIn(0.15)}
          >
            <span
              className="serif block text-white/[0.28] leading-[0.82] tracking-[-0.02em]"
              style={{ fontSize: 'clamp(72px, 14.5vw, 290px)', fontWeight: 400 }}
            >
              THE CREST
            </span>
          </motion.div>
          {/* Subtle secondary line */}
          <motion.div
            className="absolute left-1/2 top-[34%] sm:top-[33%] lg:top-[34%] -translate-x-1/2"
            {...fadeIn(0.35)}
          >
            <span className="block text-white/30 text-[10px] sm:text-[11px] tracking-[0.55em] uppercase font-medium">
              Gravo Buildcon India Private Limited
            </span>
          </motion.div>
        </div>

        {/* Main content layout */}
        <div className="relative z-10 flex flex-col justify-between min-h-[760px] sm:min-h-[820px] lg:min-h-[900px] px-5 sm:px-8 md:px-10 lg:px-14 pt-28 sm:pt-32 lg:pt-36 pb-6 sm:pb-8">
          {/* Upper row: headline left + floating cards right */}
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8 lg:gap-6">
            {/* Left: project headline */}
            <div className="max-w-[640px] pt-4 sm:pt-8 lg:pt-16">
              <motion.p
                className="text-[11px] sm:text-[12px] font-semibold tracking-[0.32em] uppercase text-white/80 mb-5"
                {...fadeUp(0.25)}
              >
                A Gravo Buildcon Address
              </motion.p>
              <motion.h1
                className="font-serif text-white leading-[0.95] tracking-[-0.02em]"
                style={{ fontSize: 'clamp(42px, 6.2vw, 96px)', fontWeight: 400 }}
                {...fadeUp(0.35)}
              >
                <span className="block">A new crest</span>
                <span className="block italic text-white/90">of living.</span>
              </motion.h1>
              <motion.p
                className="mt-7 max-w-[440px] text-[14px] sm:text-[15px] leading-[1.85] text-white/80 font-light"
                {...fadeUp(0.5)}
              >
                Premium 2 &amp; 3 BHK residences shaped by contemporary architecture, thoughtful planning, and a quiet sense of distinction.
              </motion.p>
              <motion.div className="mt-8 flex flex-wrap items-center gap-4" {...fadeUp(0.6)}>
                <button
                  onClick={() => go('#residences')}
                  className="inline-flex items-center gap-2 rounded-full bg-white text-ink px-7 py-3.5 text-[13px] font-semibold tracking-[0.01em] hover:bg-ivory transition-colors duration-300 shadow-[0_8px_24px_rgba(0,0,0,0.12)]"
                >
                  Explore Residences
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <button
                  onClick={() => go('#about')}
                  className="inline-flex items-center gap-2 text-[13px] text-white/85 hover:text-white transition-colors border-b border-white/35 hover:border-white/70 pb-0.5"
                >
                  Discover the project
                </button>
              </motion.div>
            </div>

            {/* Right: floating cards (desktop/tablet) */}
            <motion.div
              className="hidden md:flex flex-col items-end gap-4 lg:gap-5 lg:pt-6 shrink-0"
              {...fadeIn(0.55)}
            >
              <div className="flex flex-col gap-4 lg:gap-5">
                {/* Card 1 - exterior */}
                <div className="group relative w-[220px] lg:w-[260px] xl:w-[290px] aspect-[4/3] rounded-[10px] overflow-hidden border border-white/50 shadow-[0_14px_40px_rgba(0,0,0,0.22)] bg-[#D9D1C8]">
                  <img
                    src={brand.images.heroExterior}
                    alt="Contemporary residential building exterior"
                    className="h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent opacity-60" />
                  <span className="absolute bottom-3 left-3 text-[9px] font-semibold tracking-[0.2em] uppercase text-white/90">
                    Architecture
                  </span>
                </div>
                {/* Card 2 - interior */}
                <div className="group relative w-[220px] lg:w-[260px] xl:w-[290px] aspect-[4/3] rounded-[10px] overflow-hidden border border-white/50 shadow-[0_14px_40px_rgba(0,0,0,0.22)] bg-[#D9D1C8] ml-6 lg:ml-10">
                  <img
                    src={brand.images.interiorLiving}
                    alt="Luxury apartment interior living space"
                    className="h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent opacity-60" />
                  <span className="absolute bottom-3 left-3 text-[9px] font-semibold tracking-[0.2em] uppercase text-white/90">
                    Interiors
                  </span>
                </div>

                {/* White property info card */}
                <motion.div
                  className="w-[250px] lg:w-[290px] xl:w-[320px] self-end bg-[#FBF9F7] text-ink rounded-[10px] p-5 lg:p-6 shadow-[0_18px_50px_rgba(0,0,0,0.18)] border border-white/80"
                  {...fadeUp(0.75)}
                >
                  <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-stone mb-3">
                    The Project
                  </p>
                  <h2 className="font-serif text-[28px] lg:text-[32px] leading-[1.05] tracking-[-0.01em] text-ink">
                    Gravo <span className="italic">The Crest</span>
                  </h2>
                  <div className="mt-4 space-y-1.5 text-[13px] text-[#4A4642]">
                    <p className="flex items-center justify-between gap-4">
                      <span className="text-stone">Residences</span>
                      <span className="font-medium text-ink">2 &amp; 3 BHK</span>
                    </p>
                    <p className="flex items-center justify-between gap-4">
                      <span className="text-stone">Starting at</span>
                      <span className="font-medium text-ink">{p.startingPrice}</span>
                    </p>
                    <p className="flex items-center justify-between gap-4">
                      <span className="text-stone">Status</span>
                      <span className="font-medium text-ink">{p.status}</span>
                    </p>
                  </div>
                  <p className="mt-4 flex items-start gap-2 text-[11px] text-stone leading-relaxed">
                    <MapPin className="h-3.5 w-3.5 mt-0.5 shrink-0 text-[#8A847D]" />
                    <span>Location to be verified before publishing.</span>
                  </p>
                  <button
                    onClick={() => go('#overview')}
                    className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-[4px] bg-ink text-white px-5 py-3 text-[12px] font-semibold tracking-[0.04em] hover:bg-[#33302D] transition-colors duration-300"
                  >
                    Explore Property
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Bottom row: description left + indicator center + scroll */}
          <div className="mt-10 lg:mt-6 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
            <motion.div className="max-w-[340px]" {...fadeUp(0.7)}>
              <p className="text-[14px] sm:text-[15px] leading-[1.85] text-white/85 font-light">
                <span className="text-white/60 font-serif text-[28px] leading-none align-[-4px] mr-1">&ldquo;</span>
                Discover thoughtfully designed residences where contemporary architecture meets elevated everyday living.
              </p>
            </motion.div>

            <motion.div className="hidden md:flex flex-col items-center gap-3 text-white/70" {...fadeIn(0.9)}>
              <div className="flex items-center gap-5 text-[10px] tracking-[0.24em] uppercase">
                <span className="flex items-center gap-2">
                  <span className="inline-block h-px w-6 bg-white/40" />
                  G+4
                </span>
                <span className="h-1 w-1 rounded-full bg-white/40" />
                <span>1 Tower</span>
                <span className="h-1 w-1 rounded-full bg-white/40" />
                <span>RERA Registered</span>
                <span className="inline-block h-px w-6 bg-white/40" />
              </div>
              <button
                onClick={() => go('#about')}
                aria-label="Scroll to content"
                className="mt-1 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white/70 hover:text-white hover:border-white/60 transition-all"
              >
                <ChevronDown className="h-4 w-4" />
              </button>
            </motion.div>

            <motion.div className="hidden lg:block text-right" {...fadeUp(0.8)}>
              <p className="text-[10px] tracking-[0.24em] uppercase text-white/55 mb-1">RERA Registered</p>
              <p className="text-[12px] tracking-[0.06em] text-white/80 font-light">BRERAP207035031226120531E00</p>
            </motion.div>
          </div>

          {/* Mobile floating info card (shown below hero content on small screens) */}
          <motion.div className="md:hidden mt-8" {...fadeUp(0.75)}>
            <div className="bg-[#FBF9F7] text-ink rounded-[10px] p-5 shadow-[0_18px_50px_rgba(0,0,0,0.18)] border border-white/80 max-w-[420px]">
              <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-stone mb-3">The Project</p>
              <h2 className="font-serif text-[30px] leading-[1.05] tracking-[-0.01em] text-ink">
                Gravo <span className="italic">The Crest</span>
              </h2>
              <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-[13px]">
                <div>
                  <p className="text-stone text-[11px] uppercase tracking-[0.12em]">Residences</p>
                  <p className="font-medium text-ink mt-0.5">2 &amp; 3 BHK</p>
                </div>
                <div>
                  <p className="text-stone text-[11px] uppercase tracking-[0.12em]">Starting at</p>
                  <p className="font-medium text-ink mt-0.5">{p.startingPrice}</p>
                </div>
              </div>
              <p className="mt-4 flex items-start gap-2 text-[11px] text-stone leading-relaxed">
                <MapPin className="h-3.5 w-3.5 mt-0.5 shrink-0 text-[#8A847D]" />
                <span>Location to be verified before publishing.</span>
              </p>
              <button
                onClick={() => go('#overview')}
                className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-[4px] bg-ink text-white px-5 py-3 text-[12px] font-semibold tracking-[0.04em]"
              >
                Explore Property
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Mobile floating image strip (peeks) */}
        <div className="md:hidden absolute right-4 top-28 flex flex-col gap-3 z-10 pointer-events-none opacity-90">
          <div className="w-[110px] aspect-[4/3] rounded-[8px] overflow-hidden border border-white/50 shadow-lg rotate-[3deg] translate-x-2">
            <img src={brand.images.heroExterior} alt="" className="h-full w-full object-cover" loading="lazy" />
          </div>
          <div className="w-[110px] aspect-[4/3] rounded-[8px] overflow-hidden border border-white/50 shadow-lg -rotate-[2deg]">
            <img src={brand.images.interiorLiving} alt="" className="h-full w-full object-cover" loading="lazy" />
          </div>
        </div>
      </div>

      {/* The floating cards on mobile also shown as a proper row below the frame for clarity */}
      <div className="md:hidden mx-auto w-full max-w-[1680px] mt-4 px-1">
        <div className="grid grid-cols-2 gap-3">
          <div className="group relative aspect-[4/3.5] rounded-[10px] overflow-hidden border border-white/60 shadow-soft bg-[#D9D1C8]">
            <img src={brand.images.heroExterior} alt="Contemporary residential building exterior" className="h-full w-full object-cover" loading="lazy" />
            <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/40 to-transparent" />
            <span className="absolute bottom-2.5 left-3 text-[9px] font-semibold tracking-[0.18em] uppercase text-white/90">Architecture</span>
          </div>
          <div className="group relative aspect-[4/3.5] rounded-[10px] overflow-hidden border border-white/60 shadow-soft bg-[#D9D1C8]">
            <img src={brand.images.interiorLiving} alt="Luxury apartment interior" className="h-full w-full object-cover" loading="lazy" />
            <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/40 to-transparent" />
            <span className="absolute bottom-2.5 left-3 text-[9px] font-semibold tracking-[0.18em] uppercase text-white/90">Interiors</span>
          </div>
        </div>
      </div>
    </section>
  )
}
