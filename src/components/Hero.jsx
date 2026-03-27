import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ArrowDown } from 'lucide-react'

export default function Hero() {
  const wrapRef = useRef(null)
  const textRef = useRef(null)
  const strip1 = useRef(null)
  const strip2 = useRef(null)
  const strip3 = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.6 })

      tl.fromTo(
        '.hero-eyebrow',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
      )
        .fromTo(
          '.hero-h1 .line',
          { opacity: 0, y: 60, skewY: 2 },
          { opacity: 1, y: 0, skewY: 0, duration: 1, ease: 'power4.out', stagger: 0.15 },
          '-=0.4'
        )
        .fromTo(
          '.hero-sub',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
          '-=0.5'
        )
        .fromTo(
          '.hero-cta',
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.1 },
          '-=0.4'
        )
        .fromTo(
          '.hero-strips .strip',
          { scaleY: 0, opacity: 0 },
          { scaleY: 1, opacity: 1, duration: 1.2, ease: 'power3.inOut', stagger: 0.12 },
          '-=0.6'
        )

      // Floating strips
      gsap.to(strip1.current, {
        y: -18,
        duration: 5,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      })
      gsap.to(strip2.current, {
        y: 14,
        duration: 6.5,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        delay: 1,
      })
      gsap.to(strip3.current, {
        y: -10,
        duration: 4.5,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        delay: 0.5,
      })
    }, wrapRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={wrapRef}
      className="relative min-h-[100dvh] flex items-end pb-20 overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://picsum.photos/seed/dome-night/1600/900"
          alt=""
          className="w-full h-full object-cover opacity-0"
          aria-hidden="true"
        />
        {/* Deep layered dark background */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 80% 60% at 70% 50%, #1a2a2a 0%, #0c0b09 60%, #060504 100%)',
          }}
        />
        {/* Subtle warm glow bottom-left */}
        <div
          className="absolute bottom-0 left-0 w-[60vw] h-[50vh] pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at bottom left, rgba(160,124,80,0.12) 0%, transparent 70%)',
          }}
        />
        {/* Teal glow top-right */}
        <div
          className="absolute top-0 right-0 w-[50vw] h-[50vh] pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at top right, rgba(99,185,178,0.08) 0%, transparent 70%)',
          }}
        />
      </div>

      {/* Iridescent strips decoration */}
      <div
        className="hero-strips absolute right-[12vw] top-1/2 -translate-y-1/2 h-[55vh] flex gap-4 pointer-events-none"
        aria-hidden="true"
      >
        <div
          ref={strip1}
          className="strip w-[3px] rounded-full iridescent-strip opacity-70"
          style={{ transformOrigin: 'top center', height: '100%' }}
        />
        <div
          ref={strip2}
          className="strip w-[2px] rounded-full iridescent-strip opacity-50"
          style={{ transformOrigin: 'top center', height: '80%', marginTop: '10%' }}
        />
        <div
          ref={strip3}
          className="strip w-[2px] rounded-full iridescent-strip opacity-40"
          style={{ transformOrigin: 'top center', height: '65%', marginTop: '20%' }}
        />
      </div>

      {/* Content */}
      <div ref={textRef} className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 w-full">
        <div className="max-w-3xl">
          <p className="hero-eyebrow opacity-0 text-xs font-medium tracking-[0.25em] uppercase text-[#a07c50] mb-6">
            Arquitectura habitable de policarbonato
          </p>

          <h1 className="hero-h1 text-5xl md:text-7xl xl:text-8xl font-bold tracking-tighter leading-none mb-8 overflow-hidden">
            <span className="line block text-[#f0ede8]">Donde el</span>
            <span className="line block shimmer-text">cristal</span>
            <span className="line block text-[#f0ede8]">se vuelve hogar</span>
          </h1>

          <p className="hero-sub opacity-0 text-base md:text-lg text-[#8a7d6e] leading-relaxed max-w-[52ch] mb-10 font-light">
            Domos habitables de policarbonato de alta resistencia. Arquitectura
            transparente que fusiona el interior y el entorno natural en una
            experiencia única de vida y hospitalidad.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#modelos"
              className="hero-cta opacity-0 inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full
                bg-[#a07c50] hover:bg-[#b89065] text-[#f8f3ec] text-sm font-semibold
                transition-all duration-300 active:scale-[0.97]"
            >
              Ver modelos
            </a>
            <a
              href="#galeria"
              className="hero-cta opacity-0 inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full
                border border-[#3a3028] hover:border-[#a07c50]/50 text-[#a89880] hover:text-[#f0ede8] text-sm font-medium
                transition-all duration-300 active:scale-[0.97]"
            >
              Galería
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute right-10 bottom-0 hidden md:flex flex-col items-center gap-2">
          <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-[#3a3028] rotate-90 origin-center mb-6">
            Scroll
          </span>
          <ArrowDown size={14} strokeWidth={1.5} className="text-[#3a3028] animate-bounce" />
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background: 'linear-gradient(to top, #0c0b09, transparent)',
        }}
      />
    </section>
  )
}
