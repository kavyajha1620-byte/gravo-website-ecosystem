import { ArrowUpRight } from 'lucide-react'
import { Reveal, RevealImage } from './Reveal'
import { brand } from '../config'

export function Introduction() {
  const go = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="about" className="bg-ivory section-pad border-t border-[#DDD4C9]">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end">
          <RevealImage className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative">
              <div className="aspect-[4/5] rounded-[6px] overflow-hidden bg-[#1A1816] border border-[#D8D0C5]">
                <img src={brand.media.heroPoster} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover blur-xl opacity-35 scale-110" />
                <video
                  className="relative h-full w-full object-contain"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  poster={brand.media.heroPoster}
                  aria-label="Entrance walk-through at GRAVO THE CREST"
                >
                  <source src={brand.media.entrance} type="video/mp4" />
                </video>
              </div>
              <div className="absolute -bottom-5 -right-3 sm:-right-6 bg-taupe/90 backdrop-blur-sm border border-white/60 px-5 py-4 rounded-[4px] shadow-soft max-w-[220px]">
                <p className="font-serif text-[28px] leading-none text-ink">G+4</p>
                <p className="mt-2 text-[10px] tracking-[0.2em] uppercase text-stone">A singular tower, thoughtfully composed</p>
              </div>
              <p className="mt-3 text-[10px] text-stone">Project media (artist's impression / representative visual where applicable).</p>
            </div>
          </RevealImage>

          <div className="lg:col-span-6 lg:col-start-7 order-1 lg:order-2 lg:pb-10">
            <Reveal>
              <p className="label flex items-center gap-4 mb-6">
                <span className="inline-block h-px w-8 bg-[#AFA79D]" />
                The Project
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-serif text-[clamp(38px,5.5vw,74px)] leading-[0.95] tracking-[-0.02em] text-ink">
                Creating
                <span className="block italic text-[#6E665E]">Legacies.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-8 space-y-5 text-[15px] leading-[1.9] text-[#4E4945] max-w-[520px]">
                <p>
                  GRAVO THE CREST is a contemporary residential development by Gravo Buildcon India Private Limited, envisioned for those who value considered design and everyday comfort.
                </p>
                <p>
                  Offering thoughtfully planned 2 and 3 BHK residences within a single G+4 tower, the project brings together modern architecture, purposeful spaces, and a calm sense of arrival &mdash; a place designed not just to be lived in, but to be lived well.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-10 flex flex-wrap items-center gap-8">
                <button
                  onClick={() => go('#residences')}
                  className="inline-flex items-center gap-3 text-[13px] font-medium text-ink border-b border-ink/30 pb-1 hover:border-ink transition-colors"
                >
                  Explore the residences
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <div className="flex items-center gap-6 text-[11px] tracking-[0.16em] uppercase text-stone">
                  <span>2 &amp; 3 BHK</span>
                  <span className="h-3 w-px bg-[#CFC6BB]" />
                  <span>G+4 &bull; 1 Tower</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.1} className="mt-20 lg:mt-24">
          <div className="border-t border-[#D8D0C5] pt-8 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <p className="font-serif text-[22px] sm:text-[26px] leading-[1.5] text-[#3E3A36] max-w-[720px]">
              &ldquo;A home shaped by light, proportion, and the quiet confidence of good design.&rdquo;
            </p>
            <p className="text-[11px] tracking-[0.2em] uppercase text-stone shrink-0">
              Gravo Buildcon India Pvt. Ltd.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
