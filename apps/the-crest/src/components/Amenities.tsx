import { Car, Dumbbell, Users, Armchair, Trees, Sun, ArrowUpDown } from 'lucide-react'
import { Reveal } from './Reveal'
import { brand } from '../config'

const amenityMeta: { name: string; icon: typeof Car; description: string; video?: string; poster?: string }[] = [
  { name: 'Parking', icon: Car, description: 'Organised parking for residents and visitors.' },
  { name: 'Gym', icon: Dumbbell, description: 'A dedicated fitness space for everyday wellness.', video: brand.media.gym, poster: brand.media.heroPoster },
  { name: 'Community Hall', icon: Users, description: 'A welcoming space for gatherings and celebrations.', video: brand.media.hall, poster: brand.media.heroPoster },
  { name: 'Reception Waiting Area', icon: Armchair, description: 'A composed arrival experience for residents and guests.', video: brand.media.entranceReception, poster: brand.media.heroPoster },
  { name: 'Green Area', icon: Trees, description: 'Landscaped greens that bring calm to daily life.' },
  { name: 'Terrace', icon: Sun, description: 'An open-air terrace to unwind above the city.' },
  { name: 'Lift', icon: ArrowUpDown, description: 'Convenient lift access across all floors.' },
]

export function Amenities() {
  return (
    <section id="amenities" className="bg-ivory section-pad">
      <div className="container-wide">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14">
          <div>
            <Reveal>
              <p className="label flex items-center gap-4 mb-6">
                <span className="inline-block h-px w-8 bg-[#AFA79D]" />
                Amenities
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-serif text-[clamp(34px,4.8vw,64px)] leading-[1] tracking-[-0.02em] text-ink">
                Comfort, built
                <span className="block italic text-[#6E665E]">into every day.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-[420px] text-[15px] leading-[1.9] text-[#4E4945]">
              Thoughtfully chosen amenities that support the way you live &mdash; practical, welcoming, and designed for everyday ease.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {amenityMeta.map((a, i) => {
            const Icon = a.icon
            const img = brand.images.amenities[a.name]
            return (
              <Reveal key={a.name} delay={Math.min(i * 0.04, 0.25)}>
                <article className="group bg-[#FBF8F5] border border-[#DDD5CA] rounded-[6px] overflow-hidden hover:shadow-card transition-all duration-500 h-full flex flex-col">
                  <div className="relative aspect-[4/5] sm:aspect-[4/3] bg-[#1A1816] overflow-hidden flex items-center justify-center">
                    {a.video ? (
                      <video
                        className="h-full w-full object-contain bg-[#1A1816]"
                        controls
                        playsInline
                        preload="metadata"
                        poster={a.poster}
                        aria-label={`${a.name} at GRAVO THE CREST`}
                      >
                        <source src={a.video} type="video/mp4" />
                      </video>
                    ) : (
                      <img
                        src={img}
                        alt={`${a.name} - representative image`}
                        className="h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                        loading="lazy"
                      />
                    )}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
                    <div className="absolute top-4 left-4 h-10 w-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-ink shadow-sm">
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.5} />
                    </div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <h3 className="font-serif text-[24px] leading-[1.2] text-ink">{a.name}</h3>
                    <p className="mt-2 text-[13px] leading-[1.75] text-stone">{a.description}</p>
                    <p className="mt-4 text-[10px] tracking-[0.14em] uppercase text-[#A29A90]">{a.video ? "Project video (artist's impression)" : 'Representative image'}</p>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
