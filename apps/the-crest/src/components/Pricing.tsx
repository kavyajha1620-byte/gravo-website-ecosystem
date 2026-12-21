import { ArrowUpRight, Check } from 'lucide-react'
import { Reveal } from './Reveal'
import { brand } from '../config'

export function Pricing() {
  const go = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const inclusions = [
    '2 BHK & 3 BHK premium residences',
    'G+4 single-tower development',
    'Thoughtfully planned amenities',
    'RERA registered project',
  ]

  return (
    <section id="pricing" className="bg-[#1F1D1B] text-[#F3EEEA] section-pad">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#B9B1A8] flex items-center gap-4 mb-6">
                <span className="inline-block h-px w-8 bg-[#8A8279]" />
                Pricing
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-serif text-[clamp(36px,5vw,72px)] leading-[0.95] tracking-[-0.02em] text-[#F6F2ED]">
                An address
                <span className="block italic text-[#D5CABB]">worth arriving at.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-8 text-[15px] leading-[1.9] text-[#C9C1B8] max-w-[460px]">
                GRAVO THE CREST offers premium residences crafted for lasting value. Reach out to our team for detailed pricing and availability.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <ul className="mt-8 space-y-3">
                {inclusions.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[14px] text-[#D8D1C9]">
                    <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/10 text-[#E6DDD1] shrink-0">
                      <Check className="h-3 w-3" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <Reveal delay={0.1}>
              <div className="bg-[#F7F3EE] text-ink rounded-[8px] p-8 sm:p-10 shadow-[0_20px_60px_rgba(0,0,0,0.25)]">
                <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-stone">Starting at</p>
                <p className="mt-4 font-serif text-[clamp(40px,5vw,64px)] leading-[1] tracking-[-0.02em] text-ink">
                  ₹65 Lakhs
                  <span className="block text-[28px] sm:text-[34px] text-[#6A645E] mt-1 italic">onwards</span>
                </p>
                <div className="mt-8 h-px bg-[#DDD5CA]" />
                <div className="mt-6 space-y-3 text-[14px]">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-stone">Configurations</span>
                    <span className="font-medium text-ink">2 BHK &amp; 3 BHK</span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-stone">Property type</span>
                    <span className="font-medium text-ink">Residential Apartments</span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-stone">Status</span>
                    <span className="font-medium text-ink">{brand.project.status}</span>
                  </div>
                </div>
                <button
                  onClick={() => go('#book-visit')}
                  className="mt-8 w-full inline-flex items-center justify-center gap-2 rounded-[4px] bg-ink text-white px-6 py-4 text-[13px] font-semibold tracking-[0.02em] hover:bg-[#33302D] transition-colors duration-300"
                >
                  Enquire for Pricing
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <p className="mt-4 text-[11px] leading-[1.7] text-stone text-center">
                  * Prices are indicative and subject to change. Contact us for current availability and detailed pricing.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
