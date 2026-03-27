import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Concept() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.concept-left',
        { opacity: 0, x: -40 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
        }
      )
      gsap.fromTo(
        '.concept-right',
        { opacity: 0, x: 40 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: 'power3.out',
          delay: 0.15,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
        }
      )
      gsap.fromTo(
        '.concept-stat',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.12,
          scrollTrigger: {
            trigger: '.concept-stats',
            start: 'top 80%',
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="concepto" ref={sectionRef} className="py-28 md:py-36">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">

          {/* Left — image */}
          <div className="concept-left opacity-0 relative">
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5]">
              <img
                src="https://picsum.photos/seed/dome-forest/800/1000"
                alt="Domo habitable en entorno natural"
                className="w-full h-full object-cover"
              />
              {/* Overlay gradient */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to top, rgba(12,11,9,0.6) 0%, transparent 50%)',
                }}
              />
              {/* Iridescent accent strip */}
              <div className="absolute left-6 top-8 bottom-8 w-[3px] rounded-full iridescent-strip opacity-80" />
            </div>

            {/* Floating stat badge */}
            <div
              className="absolute -right-6 bottom-12 glass-panel rounded-2xl px-5 py-4 hidden md:block"
              style={{ boxShadow: '0 20px 40px -10px rgba(0,0,0,0.4)' }}
            >
              <p className="text-3xl font-bold text-[#d4b483] tracking-tight">360°</p>
              <p className="text-xs text-[#a89880] mt-0.5 font-medium">Vista panorámica</p>
            </div>
          </div>

          {/* Right — text */}
          <div className="concept-right opacity-0">
            <p className="text-xs font-medium tracking-[0.25em] uppercase text-[#a07c50] mb-5">
              El concepto
            </p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter leading-tight text-[#f0ede8] mb-6">
              Transparencia como<br />
              <span className="text-[#a07c50]">filosofía de diseño</span>
            </h2>
            <p className="text-[#8a7d6e] leading-relaxed max-w-[52ch] mb-5 font-light">
              Los LumiDome son estructuras habitables construidas con paneles de policarbonato
              de alta transmisión lumínica, soportados por perfiles de aluminio aeronáutico.
              Cada domo es una cámara de cristal que te conecta con el paisaje que te rodea.
            </p>
            <p className="text-[#8a7d6e] leading-relaxed max-w-[52ch] mb-10 font-light">
              Diseñados para campamentos de lujo, retiros privados, resorts y propiedades
              residenciales únicas. Donde la arquitectura desaparece para revelar el entorno.
            </p>

            {/* Stats */}
            <div className="concept-stats grid grid-cols-3 gap-6 pt-8 border-t border-[#1e1a14]">
              {[
                { value: '12 mm', label: 'Espesor policarbonato' },
                { value: '8×5 m', label: 'Tamaño máximo estándar' },
                { value: '15 años', label: 'Garantía estructura' },
              ].map((s) => (
                <div key={s.label} className="concept-stat opacity-0">
                  <p className="text-2xl font-bold text-[#d4b483] tracking-tight">{s.value}</p>
                  <p className="text-xs text-[#5a5044] mt-1 leading-tight">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
