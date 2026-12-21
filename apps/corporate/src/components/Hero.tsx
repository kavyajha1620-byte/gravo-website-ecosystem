import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { brand } from '../config'

export function Hero() {
  const reduce = useReducedMotion()
  const go = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  const fadeUp = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1], delay } }
  const fadeIn = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 1.1, ease: [0.16, 1, 0.3, 1], delay } }

  return (
    <section id="home" className="bg-taupe px-3 sm:px-5 md:px-8 pt-3 sm:pt-5 md:pt-6 pb-3 sm:pb-5">
      <div className="relative mx-auto w-full max-w-[1680px] min-h-[760px] sm:min-h-[820px] lg:min-h-[900px] rounded-[18px] sm:rounded-[22px] overflow-hidden border border-white/35 shadow-[0_20px_80px_rgba(26,24,22,0.18)] bg-[#A89B8E]">
        <div className="absolute inset-0">
          <motion.img
            src={brand.images.hero}
            alt="Contemporary architectural development"
            className="h-full w-full object-cover object-center"
            {...(reduce ? {} : { initial: { scale: 1.04 }, animate: { scale: 1 }, transition: { duration: 1.8, ease: [0.16, 1, 0.3, 1] } })}
            fetchPriority="high"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/10 to-transparent" style={{ height: '42%' }} />
          <div className="absolute inset-x-0 bottom-0 h-[50%] bg-gradient-to-t from-black/72 via-black/30 to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.18)_100%)]" />
        </div>

        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden" aria-hidden="true">
          <motion.div className="absolute left-1/2 top-[18%] sm:top-[16%] lg:top-[14%] -translate-x-1/2 whitespace-nowrap" {...fadeIn(0.15)}>
            <span className="serif block text-white/[0.22] leading-[0.82] tracking-[-0.02em]" style={{ fontSize: 'clamp(72px, 15.5vw, 320px)', fontWeight: 400 }}>
              GRAVO
            </span>
          </motion.div>
        </div>

        <div className="relative z-10 flex flex-col justify-between min-h-[760px] sm:min-h-[820px] lg:min-h-[900px] px-5 sm:px-8 md:px-10 lg:px-14 pt-28 sm:pt-32 lg:pt-36 pb-8 sm:pb-10">
          <div className="max-w-[860px] pt-6 sm:pt-10 lg:pt-20">
            <motion.p className="text-[11px] sm:text-[12px] font-semibold tracking-[0.32em] uppercase text-white/80 mb-6" {...fadeUp(0.25)}>
              Real Estate Development
            </motion.p>
            <motion.p className="text-[12px] sm:text-[13px] tracking-[0.18em] uppercase text-white/65 mb-5" {...fadeUp(0.3)}>
              Gravo Buildcon India Private Limited
            </motion.p>
            <motion.h1 className="font-serif text-white leading-[0.95] tracking-[-0.02em]" style={{ fontSize: 'clamp(42px, 6.4vw, 100px)', fontWeight: 400 }} {...fadeUp(0.35)}>
              <span className="block">Building spaces</span>
              <span className="block italic text-white/90">that endure.</span>
            </motion.h1>
            <motion.p className="mt-7 max-w-[500px] text-[14px] sm:text-[15px] leading-[1.9] text-white/82 font-light" {...fadeUp(0.5)}>
              We create contemporary residential environments shaped by thoughtful planning, refined architecture, and a commitment to modern living.
            </motion.p>
            <motion.div className="mt-9 flex flex-wrap items-center gap-4" {...fadeUp(0.6)}>
              <button onClick={() => go('#projects')} className="inline-flex items-center gap-2 rounded-full bg-white text-ink px-7 py-3.5 text-[13px] font-semibold tracking-[0.01em] hover:bg-ivory transition-colors duration-300 shadow-[0_8px_24px_rgba(0,0,0,0.12)]">
                Explore Our Projects
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <button onClick={() => go('#contact')} className="inline-flex items-center gap-2 text-[13px] text-white/85 hover:text-white transition-colors border-b border-white/35 hover:border-white/70 pb-0.5">
                Contact Us
              </button>
            </motion.div>
          </div>

          <div className="mt-14 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
            <motion.div className="max-w-[360px]" {...fadeUp(0.7)}>
              <p className="text-[14px] sm:text-[15px] leading-[1.85] text-white/85 font-light">
                <span className="text-white/60 font-serif text-[28px] leading-none align-[-4px] mr-1">&ldquo;</span>
                Contemporary architecture, thoughtful planning, and spaces designed to become part of life&rsquo;s lasting stories.
              </p>
            </motion.div>

            <motion.div className="hidden md:flex flex-col items-center gap-3 text-white/70" {...fadeIn(0.9)}>
              <div className="flex items-center gap-5 text-[10px] tracking-[0.24em] uppercase">
                <span className="flex items-center gap-2"><span className="inline-block h-px w-6 bg-white/40" />Patna, Bihar</span>
                <span className="h-1 w-1 rounded-full bg-white/40" />
                <span>India</span>
                <span className="inline-block h-px w-6 bg-white/40" />
              </div>
              <button onClick={() => go('#about')} aria-label="Scroll to content" className="mt-1 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white/70 hover:text-white hover:border-white/60 transition-all">
                <ChevronDown className="h-4 w-4" />
              </button>
            </motion.div>

            <motion.div className="hidden lg:block text-right" {...fadeUp(0.8)}>
              <p className="text-[10px] tracking-[0.24em] uppercase text-white/55 mb-1">Our Philosophy</p>
              <p className="font-serif text-[22px] text-white/85 italic">Creating Legacies</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
