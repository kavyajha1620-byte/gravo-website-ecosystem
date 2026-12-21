import { ArrowUpRight, MapPin, Building2 } from 'lucide-react'
import { Reveal, RevealImage } from './Reveal'
import { brand } from '../config'

export function Projects() {
  return (
    <section id="projects" className="bg-ivory section-pad">
      <div className="container-wide">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14">
          <div>
            <Reveal>
              <p className="label flex items-center gap-4 mb-6"><span className="inline-block h-px w-8 bg-[#AFA79D]" />Our Projects</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-serif text-[clamp(34px,4.8vw,64px)] leading-[1] tracking-[-0.02em] text-ink">
                Developments with
                <span className="block italic text-[#6E665E]">distinction.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-[420px] text-[15px] leading-[1.9] text-[#4E4945]">
              Each Gravo project is conceived as a lasting address &mdash; thoughtfully planned, carefully built, and designed to feel like home.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {brand.projects.map((p) => (
            <Reveal key={p.slug} className="lg:col-span-7">
              <article className="group bg-[#FBF8F5] border border-[#DDD5CA] rounded-[8px] overflow-hidden hover:shadow-card transition-shadow duration-500">
                <a href={p.projectUrl} target="_blank" rel="noreferrer" className="block relative aspect-[16/10] bg-[#D9D1C8] overflow-hidden">
                  <img
                    src="/assets/images/building.jpeg"
                    alt={`${p.name} - residential project exterior`}
                    className="h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    <span className="inline-flex bg-white/92 backdrop-blur-sm text-ink text-[10px] font-semibold tracking-[0.16em] uppercase px-3 py-2 rounded-[3px]">
                      {p.status}
                    </span>
                  </div>
                  <div className="absolute bottom-5 left-5 sm:bottom-7 sm:left-7">
                    <p className="text-[10px] tracking-[0.2em] uppercase text-white/75 mb-2">Featured Project</p>
                    <p className="font-serif text-white text-[34px] sm:text-[44px] leading-none">{p.name.replace('GRAVO ', '')}</p>
                  </div>
                </a>

                <div className="p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-5">
                    <div>
                      <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-stone mb-2">{p.propertyType}</p>
                      <h3 className="font-serif text-[32px] text-ink leading-[1.1]">{p.name}</h3>
                      <p className="mt-3 text-[14px] leading-[1.8] text-[#4E4945] max-w-[480px]">{p.description}</p>
                    </div>
                    <a
                      href={p.projectUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-ink text-white px-6 py-3 text-[13px] font-medium hover:bg-[#33302D] transition-colors shrink-0 self-start"
                    >
                      Explore Project
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>

                  <div className="mt-7 pt-6 border-t border-[#E3DBD0] grid grid-cols-2 sm:grid-cols-4 gap-5">
                    <div>
                      <p className="text-[10px] tracking-[0.16em] uppercase text-stone mb-1.5">Configuration</p>
                      <p className="text-[15px] text-ink font-medium">{p.configurations.join(' & ')}</p>
                    </div>
                    <div>
                      <p className="text-[10px] tracking-[0.16em] uppercase text-stone mb-1.5">Starting Price</p>
                      <p className="text-[15px] text-ink font-medium">{p.startingPrice}</p>
                    </div>
                    <div>
                      <p className="text-[10px] tracking-[0.16em] uppercase text-stone mb-1.5">Structure</p>
                      <p className="text-[15px] text-ink font-medium">{p.buildingStructure}, {p.towerCount} Tower</p>
                    </div>
                    <div>
                      <p className="text-[10px] tracking-[0.16em] uppercase text-stone mb-1.5">Location</p>
                      <p className="text-[15px] text-ink font-medium flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-stone" />To be verified</p>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}

          {/* Future-ready note card */}
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="h-full min-h-[280px] bg-sand border border-[#D9D1C7] rounded-[8px] p-8 sm:p-10 flex flex-col justify-between">
              <div>
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-ivory border border-[#D9D1C7] text-ink mb-6">
                  <Building2 className="h-5 w-5" strokeWidth={1.5} />
                </span>
                <p className="font-serif text-[32px] sm:text-[36px] leading-[1.15] text-ink">
                  More addresses,
                  <span className="block italic text-[#6E665E]">in the making.</span>
                </p>
                <p className="mt-5 text-[14px] leading-[1.85] text-[#4E4945] max-w-[320px]">
                  GRAVO BUILDCON continues to explore new opportunities to craft thoughtful residential developments. Future projects will be announced here.
                </p>
              </div>
              <p className="mt-10 text-[10px] tracking-[0.2em] uppercase text-stone">Gravo Buildcon India Pvt. Ltd.</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
