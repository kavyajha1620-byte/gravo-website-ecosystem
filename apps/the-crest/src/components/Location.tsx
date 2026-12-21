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
                The exact project locality for GRAVO THE CREST will be published after verification. The map below is a placeholder reserved for the confirmed location.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-8 space-y-5">
                <div className="flex items-start gap-4">
                  <span className="mt-0.5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-ivory border border-[#D9D1C7] text-ink shrink-0">
                    <MapPin className="h-4 w-4" strokeWidth={1.5} />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-stone mb-1">Project Locality</p>
                    <p className="text-[15px] text-ink">To be verified before publishing</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="mt-0.5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-ivory border border-[#D9D1C7] text-ink shrink-0">
                    <Navigation className="h-4 w-4" strokeWidth={1.5} />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-stone mb-1">Coordinates (per RERA poster)</p>
                    <p className="text-[14px] text-ink font-mono">
                      {p.coordinates.lat}°, {p.coordinates.lng}°
                    </p>
                    <p className="mt-1 text-[12px] text-stone leading-relaxed">
                      {p.coordinates.label}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-8 p-5 bg-[#F6F1EB] border border-[#DDD5CA] rounded-[6px]">
                <div className="flex items-start gap-3">
                  <Info className="h-4 w-4 text-stone mt-0.5 shrink-0" strokeWidth={1.5} />
                  <p className="text-[12px] leading-[1.75] text-stone">
                    Coordinates are recorded as provided on the official RERA poster. They will not be presented as a verified project address until confirmed. Nearby landmarks and travel distances will be added after verification.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <Reveal delay={0.1}>
              <div className="relative rounded-[6px] overflow-hidden border border-[#D6CDC2] bg-[#E8E1D9] shadow-soft">
                <div className="aspect-[4/3] sm:aspect-[16/10] relative">
                  <img
                    src={brand.images.locationMap}
                    alt="Map placeholder - project location to be verified"
                    className="h-full w-full object-cover grayscale-[20%] opacity-70"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-[#E7DDD2]/40 mix-blend-multiply" />
                  {/* Overlay message */}
                  <div className="absolute inset-0 flex items-center justify-center p-6">
                    <div className="bg-white/92 backdrop-blur-sm border border-white px-7 py-7 sm:px-10 sm:py-8 rounded-[6px] text-center max-w-[420px] shadow-card">
                      <div className="mx-auto mb-4 h-12 w-12 rounded-full bg-ivory border border-[#DDD5CA] flex items-center justify-center">
                        <MapPin className="h-5 w-5 text-ink" strokeWidth={1.5} />
                      </div>
                      <p className="font-serif text-[28px] text-ink leading-[1.1]">Location coming soon</p>
                      <p className="mt-3 text-[13px] leading-[1.75] text-stone">
                        The verified project map will be placed here once the exact locality is confirmed.
                      </p>
                      <p className="mt-4 text-[10px] tracking-[0.16em] uppercase text-[#A29A90]">
                        RERA Coordinates on record
                      </p>
                    </div>
                  </div>
                </div>
                <div className="px-5 py-4 bg-ivory border-t border-[#DDD5CA] flex flex-wrap items-center justify-between gap-3">
                  <p className="text-[12px] text-stone">GRAVO THE CREST &bull; exact project locality to be verified</p>
                  <span className="text-[10px] tracking-[0.14em] uppercase text-[#A29A90]">Map integration reserved</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
