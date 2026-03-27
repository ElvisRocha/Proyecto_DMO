import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Sun, Wind, Layers, Sparkles, Shield, Thermometer } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const features = [
  {
    icon: Layers,
    title: 'Policarbonato multicapa',
    desc: 'Paneles de policarbonato celular de 12 mm con tratamiento UV, transmisión lumínica del 82% y resistencia al impacto 250× superior al vidrio.',
  },
  {
    icon: Sun,
    title: 'Panel solar integrado',
    desc: 'Módulos fotovoltaicos monocristalinos de 400 W montados sobre el plano superior del domo. Autonomía completa fuera de red.',
  },
  {
    icon: Sparkles,
    title: 'Tiras LED iridiscentes',
    desc: 'Strips RGBW de 12V integrados en los perfiles estructurales. Efecto arcoíris programable con control desde app o mando.',
  },
  {
    icon: Wind,
    title: 'Ventilación natural asistida',
    desc: 'Cúpula cenital motorizada que genera corriente de aire por efecto chimenea. Temperatura interior regulada sin mecánica forzada.',
  },
  {
    icon: Shield,
    title: 'Estructura de aluminio 6061-T6',
    desc: 'Perfiles extrusionados de aleación aeronáutica, anodizados al natural o en negro. Resistencia al viento certificada hasta 120 km/h.',
  },
  {
    icon: Thermometer,
    title: 'Aislamiento térmico opcional',
    desc: 'Sistema de cámara de aire entre paneles dobles. Reduce hasta un 40% la pérdida de calor en climas fríos manteniendo la transparencia.',
  },
]

export default function Features() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.feat-item',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: '.feat-grid',
            start: 'top 75%',
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="caracteristicas" ref={sectionRef} className="py-28 md:py-36 relative">
      {/* Subtle background texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 40% at 50% 50%, rgba(99,185,178,0.04) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-[1400px] mx-auto px-6 md:px-10 relative z-10">

        {/* Header — left aligned, content right */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-12 mb-20 items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.25em] uppercase text-[#a07c50] mb-4">
              Ingeniería
            </p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter leading-tight text-[#f0ede8]">
              Construido para durar,<br />diseñado para asombrar
            </h2>
          </div>
          <div className="md:pl-12">
            <p className="text-[#8a7d6e] leading-relaxed font-light max-w-[55ch]">
              Cada componente del LumiDome está seleccionado por su calidad, durabilidad y aportación
              estética. No hay compromisos: el rendimiento técnico y la experiencia visual coexisten.
            </p>
          </div>
        </div>

        {/* Features grid — 2 col on md, 3 on xl */}
        <div className="feat-grid grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-10 gap-y-14">
          {features.map((f) => (
            <div key={f.title} className="feat-item opacity-0 group">
              <div className="flex items-start gap-4">
                <div
                  className="mt-0.5 w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors duration-300
                    bg-[#1a1712] group-hover:bg-[#a07c50]/10"
                  style={{ border: '1px solid rgba(160,124,80,0.2)' }}
                >
                  <f.icon
                    size={18}
                    strokeWidth={1.5}
                    className="text-[#a07c50] transition-colors duration-300 group-hover:text-[#d4b483]"
                  />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-[#f0ede8] mb-2 tracking-tight">
                    {f.title}
                  </h3>
                  <p className="text-sm text-[#6a5d50] leading-relaxed">{f.desc}</p>
                </div>
              </div>
              <div className="h-px bg-[#1e1a14] mt-10" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
