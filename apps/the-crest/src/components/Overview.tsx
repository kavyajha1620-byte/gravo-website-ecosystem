import { Reveal } from './Reveal'
import { brand } from '../config'
import { Building2, Layers, Calendar, ShieldCheck, Home, IndianRupee, MapPin, Hammer } from 'lucide-react'

const icons: Record<string, typeof Building2> = {
  project: Building2,
  developer: Building2,
  type: Home,
  config: Layers,
  price: IndianRupee,
  status: Hammer,
  tower: Building2,
  structure: Layers,
  rera: ShieldCheck,
  reg: Calendar,
  end: Calendar,
}

export function Overview() {
  const p = brand.project
  const items = [
    { label: 'Project Name', value: p.name, icon: icons.project },
    { label: 'Developer', value: 'Gravo Buildcon India Pvt. Ltd.', icon: icons.developer },
    { label: 'Property Type', value: p.propertyType, icon: icons.type },
    { label: 'Configurations', value: '2 BHK & 3 BHK', icon: icons.config },
    { label: 'Starting Price', value: p.startingPrice, icon: icons.price },
    { label: 'Project Status', value: p.status, icon: icons.status },
    { label: 'Tower Count', value: `${p.towerCount} Tower`, icon: icons.tower },
    { label: 'Building Structure', value: p.buildingStructure, icon: icons.structure },
    { label: 'RERA Registration No.', value: p.reraNumber, icon: icons.rera, mono: true },
    { label: 'Registration Date', value: p.reraRegistrationDate, icon: icons.reg },
    { label: 'Project End Date', value: p.projectEndDate, icon: icons.end },
    { label: 'Location', value: 'To be verified', icon: icons.reg, note: true },
  ]

  return (
    <section id="overview" className="bg-sand section-pad">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 mb-14">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="label flex items-center gap-4 mb-6">
                <span className="inline-block h-px w-8 bg-[#AFA79D]" />
                Project Overview
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-serif text-[clamp(34px,4.8vw,64px)] leading-[1] tracking-[-0.02em] text-ink">
                Every detail,
                <span className="block italic text-[#6E665E]">considered.</span>
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 lg:pt-10">
            <Reveal delay={0.1}>
              <p className="text-[15px] leading-[1.9] text-[#4E4945]">
                A clear snapshot of GRAVO THE CREST &mdash; the essentials, transparently presented. Every detail below reflects verified project information.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-px bg-[#D6CDC2] border border-[#D6CDC2]">
          {items.map((item, i) => {
            const Icon = item.icon
            return (
              <Reveal key={item.label} delay={Math.min(i * 0.03, 0.25)} className="bg-ivory">
                <div className="p-6 sm:p-7 min-h-[150px] flex flex-col justify-between group hover:bg-[#FBF9F6] transition-colors duration-300">
                  <div className="flex items-start justify-between gap-4">
                    <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-stone">
                      {item.label}
                    </p>
                    <Icon className="h-4 w-4 text-[#A89F95] shrink-0" strokeWidth={1.5} />
                  </div>
                  <div className="mt-6">
                    <p className={`text-[17px] sm:text-[18px] leading-[1.4] text-ink ${item.mono ? 'font-mono text-[13px] sm:text-[14px] tracking-[0.01em] break-all' : 'font-medium'}`}>
                      {item.value}
                    </p>
                    {item.note && (
                      <p className="mt-2 text-[11px] text-stone leading-relaxed flex items-start gap-1.5">
                        <MapPin className="h-3 w-3 mt-0.5 shrink-0" />
                        <span>{p.locationNote}</span>
                      </p>
                    )}
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={0.1} className="mt-6">
          <p className="text-[11px] text-stone leading-relaxed">
            * All information shown is as per official project details. Location details will be published after verification.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
