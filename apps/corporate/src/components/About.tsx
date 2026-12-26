import { ArrowUpRight } from 'lucide-react'
import { Reveal, RevealImage } from './Reveal'
import { brand } from '../config'

export function About() {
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
                <video className="h-full w-full object-cover" autoPlay muted loop playsInline preload="metadata" poster={brand.media.heroPoster} aria-label="Entrance view at GRAVO THE CREST">
                  <source src={brand.media.entrance} type="video/mp4" />
                </video>
              </div>
              <div className="absolute -bottom-5 -right-3 sm:-right-6 bg-taupe/90 backdrop-blur-sm border border-white/60 px-5 py-4 rounded-[4px] shadow-soft max-w-[240px]">
                <p className="font-serif text-[26px] leading-none text-ink italic">Creating Legacies</p>
                <p className="mt-2 text-[10px] tracking-[0.2em] uppercase text-stone">The Gravo philosophy</p>
              </div>
              <p className="mt-3 text-[10px] text-stone">Project media (artist's impression / representative visual).</p>
            </div>
          </RevealImage>

          <div className="lg:col-span-6 lg:col-start-7 order-1 lg:order-2 lg:pb-10">
            <Reveal>
              <p className="label flex items-center gap-4 mb-6"><span className="inline-block h-px w-8 bg-[#AFA79D]" />About Us</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-serif text-[clamp(38px,5.5vw,74px)] leading-[0.95] tracking-[-0.02em] text-ink">
                Built on purpose.
                <span className="block italic text-[#6E665E]">Designed for life.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-8 space-y-5 text-[15px] leading-[1.9] text-[#4E4945] max-w-[520px]">
                <p>
                  GRAVO BUILDCON INDIA PRIVATE LIMITED is a real estate development company focused on creating contemporary residential spaces shaped by thoughtful planning and modern design.
                </p>
                <p>
                  Our work is guided by a clear, practical approach: build with care, communicate transparently, and deliver homes that feel comfortable, refined, and meaningful for the people who live in them.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-10 flex flex-wrap items-center gap-8">
                <button onClick={() => go('#projects')} className="inline-flex items-center gap-3 text-[13px] font-medium text-ink border-b border-ink/30 pb-1 hover:border-ink transition-colors">
                  View our projects
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <div className="flex items-center gap-6 text-[11px] tracking-[0.16em] uppercase text-stone">
                  <span>Contemporary Design</span>
                  <span className="h-3 w-px bg-[#CFC6BB]" />
                  <span>Patna, Bihar</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.1} className="mt-20 lg:mt-24">
          <div className="border-t border-[#D8D0C5] pt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Contemporary Architecture', text: 'Clean lines, balanced proportions, and a modern residential character that stands the test of time.' },
              { title: 'Thoughtful Planning', text: 'Homes designed around the way people actually live — with light, flow, and everyday comfort in mind.' },
              { title: 'Modern Living', text: 'Spaces that bring together quality, convenience, and a quiet sense of distinction.' },
            ].map((item) => (
              <div key={item.title}>
                <p className="font-serif text-[24px] text-ink leading-[1.2]">{item.title}</p>
                <p className="mt-3 text-[14px] leading-[1.85] text-[#5A5550]">{item.text}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
