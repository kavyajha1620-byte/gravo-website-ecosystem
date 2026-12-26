import { Reveal, RevealImage } from './Reveal'
import { brand } from '../config'

export function VisionMission() {
  return (
    <section id="vision" className="bg-sand section-pad">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 mb-14">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="label flex items-center gap-4 mb-6"><span className="inline-block h-px w-8 bg-[#AFA79D]" />Vision &amp; Mission</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-serif text-[clamp(34px,4.8vw,64px)] leading-[1] tracking-[-0.02em] text-ink">
                Guided by a
                <span className="block italic text-[#6E665E]">larger purpose.</span>
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 lg:pt-10">
            <Reveal delay={0.1}>
              <p className="text-[15px] leading-[1.9] text-[#4E4945]">
                Our work is shaped by a clear vision for the future and a grounded commitment to the people who place their trust in us.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          <Reveal delay={0.05}>
            <article className="bg-ivory border border-[#D9D1C7] rounded-[6px] overflow-hidden h-full flex flex-col">
              <RevealImage className="aspect-[16/9] bg-[#D9D1C8]">
                <img src={brand.media.livingPhoto} alt="GRAVO THE CREST living and dining interior (project visual)" className="h-full w-full object-cover" loading="lazy" />
              </RevealImage>
              <div className="p-7 sm:p-9 flex-1">
                <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-stone mb-4">Our Vision</p>
                <h3 className="font-serif text-[34px] sm:text-[40px] leading-[1.1] text-ink">To shape places people are proud to belong to.</h3>
                <p className="mt-5 text-[15px] leading-[1.9] text-[#4E4945] max-w-[480px]">
                  We envision communities defined by thoughtful design, lasting quality, and a sense of calm sophistication &mdash; places that grow in meaning over time.
                </p>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.1}>
            <article className="bg-ivory border border-[#D9D1C7] rounded-[6px] overflow-hidden h-full flex flex-col">
              <RevealImage className="aspect-[16/9] bg-[#121110]">
                <video className="h-full w-full object-cover" autoPlay muted loop playsInline preload="metadata" poster={brand.media.heroPoster} aria-label="GRAVO THE CREST exterior facade video">
                  <source src={brand.media.exteriorFacade} type="video/mp4" />
                </video>
              </RevealImage>
              <div className="p-7 sm:p-9 flex-1">
                <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-stone mb-4">Our Mission</p>
                <h3 className="font-serif text-[34px] sm:text-[40px] leading-[1.1] text-ink">To build with care, clarity, and commitment.</h3>
                <p className="mt-5 text-[15px] leading-[1.9] text-[#4E4945] max-w-[480px]">
                  We are committed to creating well-planned residential developments that balance modern architecture with everyday comfort, delivering homes that reflect integrity in every detail.
                </p>
                <p className="mt-4 text-[10px] tracking-[0.12em] uppercase text-[#A29A90]">Project media (artist's impression)</p>
              </div>
            </article>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-10">
          <div className="bg-[#1F1D1B] text-[#F3EEEA] rounded-[6px] px-8 sm:px-12 py-12 sm:py-14 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <p className="text-[10px] font-semibold tracking-[0.24em] uppercase text-[#B9B1A8] mb-4">Our Promise</p>
              <p className="font-serif text-[clamp(32px,4.5vw,56px)] leading-[1.05] tracking-[-0.01em] text-[#F6F2ED]">
                Creating <span className="italic text-[#D5CABB]">Legacies.</span>
              </p>
            </div>
            <p className="text-[14px] leading-[1.85] text-[#C9C1B8] max-w-[380px]">
              Every Gravo development is an opportunity to create something lasting &mdash; for families, for neighbourhoods, and for generations to come.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
