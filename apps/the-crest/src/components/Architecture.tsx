import { Reveal, RevealImage } from './Reveal'
import { brand } from '../config'

export function Architecture() {
  return (
    <section id="architecture" className="bg-[#1F1D1B] text-[#F3EEEA] section-pad overflow-hidden">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end mb-14">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#B9B1A8] flex items-center gap-4 mb-6">
                <span className="inline-block h-px w-8 bg-[#8A8279]" />
                Architecture
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-serif text-[clamp(34px,4.8vw,64px)] leading-[1] tracking-[-0.02em] text-[#F6F2ED]">
                A form that
                <span className="block italic text-[#D5CABB]">belongs.</span>
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <Reveal delay={0.1}>
              <p className="text-[15px] leading-[1.9] text-[#C9C1B8] max-w-[460px]">
                GRAVO THE CREST is composed with clean lines, balanced proportions, and a contemporary residential character &mdash; an address that feels both modern and enduring.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6">
          <RevealImage className="lg:col-span-7">
            <div className="relative aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5] rounded-[6px] overflow-hidden bg-[#3A3734]">
              <img
                src={brand.assets.heroBuilding}
                alt="GRAVO THE CREST official building render - contemporary residential facade"
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/55 to-transparent" />
              <div className="absolute bottom-5 left-5 sm:bottom-7 sm:left-7">
                <p className="text-[10px] tracking-[0.2em] uppercase text-white/70 mb-1">Official Project Render</p>
                <p className="font-serif text-[24px] sm:text-[30px] text-white">Gravo The Crest</p>
              </div>
            </div>
          </RevealImage>

          <div className="lg:col-span-5 flex flex-col gap-5 lg:gap-6">
            <RevealImage delay={0.1} className="flex-1">
              <div className="relative aspect-[4/5] sm:aspect-[4/3] lg:aspect-auto lg:h-full min-h-[320px] rounded-[6px] overflow-hidden bg-[#121110]">
                <img src={brand.media.heroPoster} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover blur-xl opacity-35 scale-110" />
                <video className="relative h-full w-full object-contain" autoPlay muted loop playsInline preload="metadata" poster={brand.media.heroPoster} aria-label="GRAVO THE CREST facade with oval windows">
                  <source src={brand.media.exteriorFacade} type="video/mp4" />
                </video>
                <div className="absolute bottom-4 left-4">
                  <span className="inline-flex bg-black/30 backdrop-blur-sm text-white/85 text-[10px] tracking-[0.14em] uppercase px-3 py-1.5 rounded-[3px]">
                    Project media (artist's impression)
                  </span>
                </div>
              </div>
            </RevealImage>
            <RevealImage delay={0.15} className="flex-1">
              <div className="relative aspect-[4/5] sm:aspect-[4/3] lg:aspect-auto lg:h-full min-h-[320px] rounded-[6px] overflow-hidden bg-[#121110]">
                <img src={brand.media.heroPoster} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover blur-xl opacity-35 scale-110" />
                <video className="relative h-full w-full object-contain" autoPlay muted loop playsInline preload="metadata" poster={brand.media.heroPoster} aria-label="Arrival and entrance view at GRAVO THE CREST">
                  <source src={brand.media.entrance} type="video/mp4" />
                </video>
                <div className="absolute bottom-4 left-4">
                  <span className="inline-flex bg-black/30 backdrop-blur-sm text-white/85 text-[10px] tracking-[0.14em] uppercase px-3 py-1.5 rounded-[3px]">
                    Project media (artist's impression)
                  </span>
                </div>
              </div>
            </RevealImage>
          </div>
        </div>
      </div>
    </section>
  )
}
