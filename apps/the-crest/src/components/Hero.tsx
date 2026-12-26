import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, MapPin, ChevronDown } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { brand } from '../config'

export function Hero() {
  const reduce = useReducedMotion()
  const frameRef = useRef<HTMLDivElement>(null)
  const bgRef = useRef<HTMLDivElement>(null)
  const buildingRef = useRef<HTMLDivElement>(null)
  const typeRef = useRef<HTMLDivElement>(null)
  const cardARef = useRef<HTMLDivElement>(null)
  const cardBRef = useRef<HTMLDivElement>(null)
  const infoRef = useRef<HTMLDivElement>(null)
  const raf = useRef<number | null>(null)
  const target = useRef({ x: 0, y: 0 })
  const current = useRef({ x: 0, y: 0 })

  const { scrollYProgress } = useScroll({ target: frameRef, offset: ['start start', 'end start'] })
  const scrollY = useTransform(scrollYProgress, [0, 1], [0, 90])
  const scrollScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.08])

  const go = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  useEffect(() => {
    if (reduce || !window.matchMedia('(pointer: fine)').matches) return
    const el = frameRef.current
    if (!el) return
    const set = (node: HTMLElement | null, x: number, y: number, s = 1) => { if (node) node.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${s})` }
    const tick = () => {
      const c = current.current
      const t = target.current
      c.x += (t.x - c.x) * 0.075
      c.y += (t.y - c.y) * 0.075
      set(bgRef.current, c.x * -8, c.y * -6, 1.04)
      if (buildingRef.current) buildingRef.current.style.transform = `translate3d(${c.x * -14}px, ${c.y * -10}px, 0) scale(1)`
      set(typeRef.current, c.x * 10, c.y * 6)
      set(cardARef.current, c.x * 18, c.y * -14)
      set(cardBRef.current, c.x * -16, c.y * 12)
      set(infoRef.current, c.x * 9, c.y * 7)
      if (Math.abs(t.x - c.x) < 0.002 && Math.abs(t.y - c.y) < 0.002) { raf.current = null } else { raf.current = requestAnimationFrame(tick) }
    }
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect()
      target.current = { x: ((e.clientX - r.left) / r.width - 0.5) * 2, y: ((e.clientY - r.top) / r.height - 0.5) * 2 }
      if (raf.current == null) raf.current = requestAnimationFrame(tick)
    }
    const onLeave = () => { target.current = { x: 0, y: 0 }; if (raf.current == null) raf.current = requestAnimationFrame(tick) }
    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', onLeave)
    return () => { el.removeEventListener('mousemove', onMove); el.removeEventListener('mouseleave', onLeave); if (raf.current != null) cancelAnimationFrame(raf.current) }
  }, [reduce])

  const rise = (delay: number) => reduce ? {} : { initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 }, transition: { duration: 1, ease: [0.16, 1, 0.3, 1], delay } }
  const fade = (delay: number) => reduce ? {} : { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 1.1, ease: [0.16, 1, 0.3, 1], delay } }

  return (
    <section id="home" className="bg-taupe px-3 sm:px-5 md:px-8 pt-[76px] sm:pt-[84px] pb-3 sm:pb-5">
      <div ref={frameRef} className="relative mx-auto w-full max-w-[1680px] min-h-[760px] sm:min-h-[840px] lg:min-h-[940px] rounded-[20px] sm:rounded-[26px] overflow-hidden border border-white/30 shadow-[0_30px_100px_rgba(26,24,22,0.22)] bg-[#8C837A]">
        <motion.div ref={bgRef} className="absolute inset-[-4%] will-change-transform" style={reduce ? undefined : { y: scrollY }}>
          <img src={brand.media.heroPoster} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover scale-110 blur-2xl opacity-60" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_25%,#7A7168_0%,#4A4542_55%,#2A2725_100%)] opacity-70" />
        </motion.div>

        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            ref={buildingRef}
            className="absolute inset-0 flex items-center justify-center will-change-transform"
            style={reduce ? undefined : { scale: scrollScale }}
            initial={reduce ? undefined : { scale: 1.06, opacity: 0.92 }}
            animate={reduce ? undefined : { scale: 1, opacity: 1 }}
            transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative h-full w-full flex items-center justify-center">
              <img src={brand.media.heroPoster} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-35" />
              <div className="relative h-[82%] sm:h-[86%] lg:h-[88%] aspect-[9/16] max-w-[92vw] rounded-[10px] sm:rounded-[14px] overflow-hidden border border-white/15 shadow-[0_20px_80px_rgba(0,0,0,0.35)] bg-[#1A1816]">
                <video
                  className="h-full w-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  poster={brand.media.heroPoster}
                  aria-label="GRAVO THE CREST building exterior at dusk, cinematic video"
                >
                  <source src={brand.media.heroVideo} type="video/mp4" />
                </video>
              </div>
            </div>
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/10 to-black/10 pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-[52%] bg-gradient-to-t from-[#1A1816]/78 via-[#1A1816]/28 to-transparent pointer-events-none" />
          <div className="absolute inset-y-0 left-0 w-[45%] bg-gradient-to-r from-[#1A1816]/28 to-transparent hidden lg:block pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_55%_35%,transparent_20%,rgba(0,0,0,0.22)_100%)] pointer-events-none" />
        </div>

        <div ref={typeRef} className="absolute inset-0 pointer-events-none select-none overflow-hidden will-change-transform" aria-hidden="true">
          <motion.div className="absolute left-1/2 top-[15%] sm:top-[13%] lg:top-[11%] -translate-x-1/2 whitespace-nowrap" {...fade(0.2)}>
            <span className="serif block text-white/[0.16] leading-[0.8] tracking-[-0.03em]" style={{ fontSize: 'clamp(86px, 16.5vw, 360px)', fontWeight: 400 }}>THE CREST</span>
          </motion.div>
        </div>

        <div className="relative z-10 flex flex-col justify-between min-h-[760px] sm:min-h-[840px] lg:min-h-[940px] px-5 sm:px-8 md:px-10 lg:px-14 pt-10 sm:pt-14 lg:pt-16 pb-7 sm:pb-9 pointer-events-none">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8 lg:gap-6">
            <div className="max-w-[700px] pt-8 sm:pt-14 lg:pt-24 pointer-events-auto">
              <motion.div className="flex items-center gap-4 mb-7" {...rise(0.2)}>
                <span className="inline-block h-px w-10 bg-white/45" />
                <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.34em] uppercase text-white/78">Gravo Buildcon India Private Limited</p>
              </motion.div>
              <motion.p className="text-[11px] sm:text-[12px] tracking-[0.28em] uppercase text-[#E8DCCB]/90 mb-5" {...rise(0.28)}>
                GRAVO THE CREST
              </motion.p>
              <motion.h1 className="font-serif text-white leading-[0.9] tracking-[-0.025em]" style={{ fontSize: 'clamp(46px, 6.8vw, 108px)', fontWeight: 400 }} {...rise(0.36)}>
                <span className="block">CREATING</span>
                <span className="block italic text-[#F0E6D8]">LEGACIES.</span>
              </motion.h1>
              <motion.p className="mt-6 text-[12px] sm:text-[13px] font-semibold tracking-[0.28em] uppercase text-white/82" {...rise(0.44)}>
                2 &amp; 3 BHK Residences
              </motion.p>
              <motion.p className="mt-5 max-w-[470px] text-[14px] sm:text-[15px] leading-[1.9] text-white/78 font-light" {...rise(0.5)}>
                A contemporary G+4 residential address thoughtfully planned for modern everyday living.
              </motion.p>
              <motion.p className="mt-5 text-[15px] sm:text-[16px] text-white/92 font-medium tracking-[0.01em]" {...rise(0.56)}>
                Starting at ₹65 Lakh Onwards <span className="text-white/50 font-light mx-2">|</span> <span className="text-white/75 font-normal">Project status: Under Construction</span>
              </motion.p>
              <motion.div className="mt-9 flex flex-wrap items-center gap-4 sm:gap-5" {...rise(0.6)}>
                <a href="#overview" onClick={(e) => { e.preventDefault(); go('#overview') }} className="group inline-flex items-center gap-2.5 rounded-full bg-[#F7F3EE] text-ink px-7 py-3.5 text-[13px] font-semibold tracking-[0.01em] hover:bg-white transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.16)]">
                  EXPLORE THE PROJECT
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a href="#book-visit" onClick={(e) => { e.preventDefault(); go('#book-visit') }} className="inline-flex items-center gap-2 rounded-full border border-white/45 bg-white/6 px-7 py-3.5 text-[13px] font-medium text-white hover:bg-white hover:text-ink transition-all duration-300">
                  BOOK A SITE VISIT
                </a>
              </motion.div>
              <motion.p className="mt-4 text-[10px] text-white/45 tracking-[0.08em]" {...fade(0.9)}>Visual: project exterior video (artist's impression / project media).</motion.p>
            </div>

            <motion.div className="hidden lg:flex flex-col items-end gap-5 pt-10 xl:pt-14 shrink-0 pointer-events-auto" {...fade(0.55)}>
              <div className="flex items-start gap-5">
                <div ref={cardARef} className="group relative w-[210px] xl:w-[250px] aspect-[4/5] rounded-[14px] overflow-hidden border border-white/45 shadow-[0_18px_50px_rgba(0,0,0,0.28)] bg-[#D9D1C8] will-change-transform mt-10">
                  <video className="h-full w-full object-cover" autoPlay muted loop playsInline preload="metadata" poster={brand.media.heroPoster} aria-label="GRAVO THE CREST facade with oval windows">
                    <source src={brand.media.exteriorFacade} type="video/mp4" />
                  </video>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3.5 text-[9px] font-semibold tracking-[0.2em] uppercase text-white/92">Architecture</span>
                </div>
                <div className="flex flex-col gap-5">
                  <div ref={cardBRef} className="group relative w-[220px] xl:w-[270px] aspect-[4/3] rounded-[14px] overflow-hidden border border-white/45 shadow-[0_18px_50px_rgba(0,0,0,0.28)] bg-[#D9D1C8] will-change-transform">
                    <img src={brand.media.livingPhoto} alt="GRAVO THE CREST living and dining interior (project visual)" className="h-full w-full object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-3.5 text-[9px] font-semibold tracking-[0.2em] uppercase text-white/92">Interiors</span>
                  </div>

                  <motion.div ref={infoRef} className="w-[250px] xl:w-[300px] bg-[#FBF9F7]/96 backdrop-blur-sm text-ink rounded-[14px] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.20)] border border-white/80 will-change-transform" {...rise(0.82)}>
                    <p className="text-[9px] font-semibold tracking-[0.24em] uppercase text-stone mb-3">The Project</p>
                    <h2 className="font-serif text-[30px] xl:text-[34px] leading-[1.02] tracking-[-0.01em] text-ink">Gravo <span className="italic">The Crest</span></h2>
                    <p className="mt-1.5 text-[10px] tracking-[0.16em] uppercase text-[#7A746D]">Creating Legacies</p>
                    <div className="mt-5 space-y-2 text-[13px]">
                      <p className="flex items-center justify-between gap-4"><span className="text-stone">Residences</span><span className="font-medium text-ink">2 &amp; 3 BHK</span></p>
                      <p className="flex items-center justify-between gap-4"><span className="text-stone">Starting at</span><span className="font-medium text-ink">₹65 Lakh Onwards</span></p>
                      <p className="flex items-center justify-between gap-4"><span className="text-stone">Structure</span><span className="font-medium text-ink">G+4 &middot; 1 Tower</span></p>
                      <p className="flex items-center justify-between gap-4"><span className="text-stone">Status</span><span className="font-medium text-ink">Under Construction</span></p>
                    </div>
                    <a href="#book-visit" onClick={(e) => { e.preventDefault(); go('#book-visit') }} className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-[6px] bg-ink text-white px-5 py-3.5 text-[12px] font-semibold tracking-[0.04em] hover:bg-[#33302D] transition-colors duration-300">
                      Book a Site Visit
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="mt-12 lg:mt-8 flex flex-col md:flex-row md:items-end md:justify-between gap-8 pointer-events-auto">
            <motion.div className="max-w-[360px]" {...rise(0.78)}>
              <p className="text-[14px] sm:text-[15px] leading-[1.85] text-white/82 font-light">
                <span className="text-white/55 font-serif text-[30px] leading-none align-[-5px] mr-1">&ldquo;</span>
                A contemporary residential address designed with care, clarity, and a commitment to everyday comfort.
              </p>
            </motion.div>
            <motion.div className="hidden md:flex flex-col items-center gap-3 text-white/65" {...fade(0.95)}>
              <div className="flex items-center gap-5 text-[10px] tracking-[0.24em] uppercase">
                <span className="flex items-center gap-2"><span className="inline-block h-px w-6 bg-white/35" />G+4</span>
                <span className="h-1 w-1 rounded-full bg-white/35" />
                <span>1 Tower</span>
                <span className="h-1 w-1 rounded-full bg-white/35" />
                <span>RERA Registered</span>
                <span className="inline-block h-px w-6 bg-white/35" />
              </div>
              <button onClick={() => go('#about')} aria-label="Scroll to content" className="mt-1 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/28 text-white/70 hover:text-white hover:border-white/60 hover:translate-y-0.5 transition-all">
                <ChevronDown className="h-4 w-4" />
              </button>
            </motion.div>
            <motion.div className="hidden lg:block text-right" {...rise(0.86)}>
              <p className="text-[10px] tracking-[0.24em] uppercase text-white/50 mb-1">RERA Registration</p>
              <p className="text-[12px] tracking-[0.06em] text-white/80 font-light">BRERAP207035031226120531E00</p>
            </motion.div>
          </div>

          <motion.div className="lg:hidden mt-8 max-w-[440px] pointer-events-auto" {...rise(0.82)}>
            <div className="bg-[#FBF9F7]/96 backdrop-blur-sm text-ink rounded-[14px] p-5 sm:p-6 shadow-[0_20px_60px_rgba(0,0,0,0.20)] border border-white/80">
              <p className="text-[9px] font-semibold tracking-[0.24em] uppercase text-stone mb-2">The Project</p>
              <h2 className="font-serif text-[32px] leading-[1.02] text-ink">Gravo <span className="italic">The Crest</span></h2>
              <p className="mt-1 text-[10px] tracking-[0.16em] uppercase text-[#7A746D]">Creating Legacies</p>
              <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-[13px]">
                <div><p className="text-stone text-[10px] uppercase tracking-[0.12em]">Residences</p><p className="font-medium text-ink mt-0.5">2 &amp; 3 BHK</p></div>
                <div><p className="text-stone text-[10px] uppercase tracking-[0.12em]">Starting at</p><p className="font-medium text-ink mt-0.5">₹65 Lakh Onwards</p></div>
                <div><p className="text-stone text-[10px] uppercase tracking-[0.12em]">Structure</p><p className="font-medium text-ink mt-0.5">G+4 &middot; 1 Tower</p></div>
                <div><p className="text-stone text-[10px] uppercase tracking-[0.12em]">Status</p><p className="font-medium text-ink mt-0.5">Under Construction</p></div>
              </div>
              <a href="#book-visit" onClick={(e) => { e.preventDefault(); go('#book-visit') }} className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-[6px] bg-ink text-white px-5 py-3.5 text-[12px] font-semibold tracking-[0.04em]">
                BOOK A SITE VISIT
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        </div>

        <div className="lg:hidden absolute right-3 sm:right-5 top-[108px] sm:top-[120px] z-10 pointer-events-none flex flex-col gap-3" aria-hidden="true">
          <motion.div className="w-[112px] sm:w-[140px] aspect-[4/5] rounded-[10px] overflow-hidden border border-white/45 shadow-[0_12px_30px_rgba(0,0,0,0.25)] rotate-[3deg] bg-black" {...(reduce ? {} : { initial: { opacity: 0, x: 20 }, animate: { opacity: 1, x: 0 }, transition: { duration: 0.9, delay: 0.7, ease: [0.16, 1, 0.3, 1] } })}>
            <video className="h-full w-full object-cover" autoPlay muted loop playsInline preload="metadata" poster={brand.media.heroPoster}><source src={brand.media.exteriorFacade} type="video/mp4" /></video>
          </motion.div>
          <motion.div className="w-[112px] sm:w-[140px] aspect-[4/3] rounded-[10px] overflow-hidden border border-white/45 shadow-[0_12px_30px_rgba(0,0,0,0.25)] -rotate-[2deg] -translate-x-4" {...(reduce ? {} : { initial: { opacity: 0, x: 20 }, animate: { opacity: 1, x: 0 }, transition: { duration: 0.9, delay: 0.85, ease: [0.16, 1, 0.3, 1] } })}>
            <img src={brand.media.livingPhoto} alt="" className="h-full w-full object-cover" loading="lazy" />
          </motion.div>
        </div>
      </div>

      <div className="lg:hidden mx-auto w-full max-w-[1680px] mt-4 px-0.5">
        <div className="grid grid-cols-2 gap-3">
          <div className="relative aspect-[4/5] rounded-[12px] overflow-hidden border border-[#D8CFC4] shadow-soft bg-[#1A1816]">
            <video className="h-full w-full object-cover" autoPlay muted loop playsInline preload="metadata" poster={brand.media.heroPoster} aria-label="GRAVO THE CREST facade video"><source src={brand.media.exteriorFacade} type="video/mp4" /></video>
            <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/55 to-transparent" />
            <span className="absolute bottom-2.5 left-3 text-[9px] font-semibold tracking-[0.18em] uppercase text-white/92">Architecture</span>
          </div>
          <div className="relative aspect-[4/5] rounded-[12px] overflow-hidden border border-[#D8CFC4] shadow-soft bg-[#D9D1C8]">
            <img src={brand.media.livingPhoto} alt="GRAVO THE CREST living and dining interior" className="h-full w-full object-cover" loading="lazy" />
            <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/45 to-transparent" />
            <span className="absolute bottom-2.5 left-3 text-[9px] font-semibold tracking-[0.18em] uppercase text-white/92">Interiors</span>
          </div>
        </div>
        <p className="mt-2 text-[10px] text-stone px-1">Project media shown. Renders/visuals are artist's impression where applicable.</p>
      </div>
    </section>
  )
}
