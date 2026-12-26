import { MapPin, Navigation, Info } from 'lucide-react'
import { Reveal } from './Reveal'
import { brand } from '../config'

export function Location() {
  const p = brand.project

  return (
    <section id="location" className="bg-sand section-pad">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="label flex items-center gap-4 mb-6">
                <span className="inline-block h-px w-8 bg-[#AFA79D]" />
                Location
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-serif text-[clamp(34px,4.5vw,60px)] leading-[1] tracking-[-0.02em] text-ink">
                A place to
                <span className="block italic text-[#6E665E]">belong.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 text-[15px] leading-[1.9] text-[#4E4945] max-w-[360px]">
                GRAVO THE CREST is planned as a calm residential address with everyday conveniences within reach. Distances shown are from the project location visual supplied by the developer.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-8 space-y-5">
                <div className="flex gap-4">
                  <div className="mt-0.5 h-10 w-10 rounded-full bg-taupe flex items-center justify-center text-ink shrink-0">
                    <MapPin className="h-4 w-4" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-[11px] tracking-[0.16em] uppercase text-stone mb-1">Project</p>
                    <p className="text-[15px] text-ink leading-[1.7]">{p.name}</p>
                    <p className="text-[13px] text-stone mt-1 leading-[1.7]">Detailed address to be confirmed by the developer.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="mt-0.5 h-10 w-10 rounded-full bg-taupe flex items-center justify-center text-ink shrink-0">
                    <Navigation className="h-4 w-4" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-[11px] tracking-[0.16em] uppercase text-stone mb-1">Directions</p>
                    <p className="text-[13px] text-stone leading-[1.7]">
                      A verified Google Maps link will be added once the exact project location is confirmed.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-8 flex gap-3 p-4 bg-ivory border border-[#DDD5CA] rounded-[4px] text-[12px] leading-[1.75] text-stone">
                <Info className="h-4 w-4 mt-0.5 shrink-0 text-[#8A847D]" />
                <p>Location distances are based on the supplied project visual. Map/location details should be treated as indicative until verified.</p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <Reveal delay={0.1}>
              <div className="relative aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5] rounded-[6px] overflow-hidden bg-[#F3EEE8] border border-[#D8D0C5]">
                <img
                  src={brand.media.posters.distances}
                  alt="GRAVO THE CREST location distances to nearby places (project-supplied visual)"
                  className="absolute inset-0 h-full w-full object-contain bg-[#F3EEE8] p-2 sm:p-4"
                  loading="lazy"
                />
                <div className="absolute bottom-4 left-4">
                  <span className="inline-flex bg-white/90 border border-[#DDD5CA] text-[#5E5852] text-[10px] tracking-[0.14em] uppercase px-3 py-2 rounded-[3px] shadow-soft">
                    Nearby distances (project visual)
                  </span>
                </div>
              </div>
              <p className="mt-3 text-[11px] text-stone">* Distances shown are as per the developer-supplied visual and are indicative; please verify independently.</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
