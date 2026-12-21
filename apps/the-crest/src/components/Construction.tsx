import { Camera, HardHat } from 'lucide-react'
import { Reveal } from './Reveal'
import { brand } from '../config'

export function Construction() {
  const images = brand.images.construction

  return (
    <section id="construction" className="bg-ivory section-pad">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="label flex items-center gap-4 mb-6">
                <span className="inline-block h-px w-8 bg-[#AFA79D]" />
                Construction Progress
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-serif text-[clamp(34px,4.5vw,60px)] leading-[1] tracking-[-0.02em] text-ink">
                Progress, with
                <span className="block italic text-[#6E665E]">transparency.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 text-[15px] leading-[1.9] text-[#4E4945] max-w-[420px]">
                GRAVO THE CREST is currently under construction. Official site photographs will be shared here as the project progresses, offering a clear view of development on the ground.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-8 inline-flex items-center gap-4 px-5 py-4 bg-sand border border-[#D9D1C7] rounded-[6px]">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-ivory border border-[#D9D1C7] text-ink">
                  <HardHat className="h-5 w-5" strokeWidth={1.5} />
                </span>
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-stone">Current Status</p>
                  <p className="mt-1 text-[18px] font-serif text-ink">{brand.project.status}</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="mt-6 text-[12px] leading-[1.8] text-stone max-w-[420px]">
                No completion percentage or milestone claims are displayed. Updates will reflect verified progress only.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal delay={0.1}>
              {images.length > 0 ? (
                <div className="grid grid-cols-1 gap-4">
                  {images.map((src, i) => (
                    <div key={src + i} className="relative aspect-[4/3] rounded-[6px] overflow-hidden bg-[#D9D1C8] border border-[#DDD5CA]">
                      <img
                        src={src}
                        alt="Construction progress representative image"
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="inline-flex bg-black/35 backdrop-blur-sm text-white/90 text-[10px] tracking-[0.14em] uppercase px-3 py-1.5 rounded-[3px]">
                          Representative image
                        </span>
                      </div>
                    </div>
                  ))}
                  <div className="grid grid-cols-2 gap-4">
                    {[0, 1].map((n) => (
                      <div key={n} className="aspect-[4/3] rounded-[6px] border border-dashed border-[#CFC6BB] bg-[#F6F1EB] flex flex-col items-center justify-center p-6 text-center">
                        <Camera className="h-6 w-6 text-[#B2A99E] mb-3" strokeWidth={1.2} />
                        <p className="text-[11px] tracking-[0.1em] uppercase text-stone">Official photo slot</p>
                        <p className="mt-1 text-[11px] text-[#A29A90]">To be added</p>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="aspect-[4/3] rounded-[6px] border border-dashed border-[#CFC6BB] bg-[#F6F1EB] flex flex-col items-center justify-center p-8 text-center">
                  <Camera className="h-8 w-8 text-[#B2A99E] mb-4" strokeWidth={1.2} />
                  <p className="font-serif text-[26px] text-ink">Official updates coming soon</p>
                  <p className="mt-2 text-[13px] text-stone">Construction photographs will be added here.</p>
                </div>
              )}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
