import { Reveal, RevealImage } from './Reveal'
import { brand } from '../config'

const spaces = [
  { title: 'Living', image: brand.images.interiorLiving, note: 'A light-filled living space for everyday ease.' },
  { title: 'Bedroom', image: brand.images.interiorBedroom, note: 'Private spaces designed for calm and comfort.' },
  { title: 'Dining', image: brand.images.interiorDining, note: 'A natural setting for shared moments.' },
  { title: 'Kitchen', image: brand.images.kitchen, note: 'Planned for function, finished with care.' },
  { title: 'Balcony', image: brand.images.balcony, note: 'Open-air corners that breathe.' },
  { title: 'Details', image: brand.images.interiorDetail, note: 'Material and light, thoughtfully composed.' },
]

export function Interiors() {
  return (
    <section id="interiors" className="bg-sand section-pad">
      <div className="container-wide">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14">
          <div>
            <Reveal>
              <p className="label flex items-center gap-4 mb-6">
                <span className="inline-block h-px w-8 bg-[#AFA79D]" />
                Interior Showcase
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-serif text-[clamp(34px,4.8vw,64px)] leading-[1] tracking-[-0.02em] text-ink">
                Interiors with
                <span className="block italic text-[#6E665E]">quiet character.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-[420px] text-[15px] leading-[1.9] text-[#4E4945]">
              A glimpse into the atmosphere envisioned for GRAVO THE CREST &mdash; warm, refined, and made for the rhythms of everyday life.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {spaces.map((s, i) => {
            // Masonry-like layout
            const spans = [
              'md:col-span-7',
              'md:col-span-5',
              'md:col-span-4',
              'md:col-span-4',
              'md:col-span-4',
              'md:col-span-12',
            ]
            const aspects = [
              'aspect-[4/3] md:aspect-[5/4]',
              'aspect-[4/3] md:aspect-[4/5]',
              'aspect-[4/3]',
              'aspect-[4/3]',
              'aspect-[4/3]',
              'aspect-[4/3] md:aspect-[21/9]',
            ]
            return (
              <RevealImage key={s.title} delay={Math.min(i * 0.05, 0.2)} className={spans[i]}>
                <div className={`group relative ${aspects[i]} rounded-[6px] overflow-hidden bg-[#D9D1C8]`}>
                  <img
                    src={s.image}
                    alt={`${s.title} - representative interior image`}
                    className="h-full w-full object-cover transition-transform duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/0 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 flex items-end justify-between gap-4">
                    <div>
                      <p className="font-serif text-[26px] sm:text-[30px] text-white leading-none">{s.title}</p>
                      <p className="mt-2 text-[12px] text-white/75 max-w-[280px]">{s.note}</p>
                    </div>
                    <span className="hidden sm:inline-flex text-[9px] tracking-[0.16em] uppercase text-white/65 border border-white/25 px-2.5 py-1.5 rounded-[3px] backdrop-blur-sm">
                      Representative
                    </span>
                  </div>
                </div>
              </RevealImage>
            )
          })}
        </div>

        <Reveal delay={0.1} className="mt-6">
          <p className="text-[11px] text-stone leading-relaxed">
            * Interior images are representative and sourced for visual reference. They do not depict actual GRAVO THE CREST interiors.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
