import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Send, CheckCircle2, AlertCircle } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const models = ['Aurora', 'Solaris', 'Terra', 'Personalizado']
const uses = ['Glamping / resort', 'Residencia privada', 'Retiro / wellness', 'Proyecto comercial', 'Otro']

export default function Contact() {
  const sectionRef = useRef(null)
  const [form, setForm] = useState({ name: '', email: '', model: '', use: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-col',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          stagger: 0.15,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'El nombre es obligatorio'
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = 'Introduce un email válido'
    if (!form.model) e.model = 'Selecciona un modelo'
    return e
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    setErrors({})
    setStatus('sending')
    // Simulate async
    setTimeout(() => setStatus('success'), 1600)
  }

  const inputClass = (field) =>
    `w-full bg-[#0f0d0a] border rounded-xl px-4 py-3 text-sm text-[#f0ede8] placeholder-[#3a3028]
    outline-none transition-all duration-200
    ${errors[field]
      ? 'border-red-500/50 focus:border-red-400'
      : 'border-[#1e1a14] focus:border-[#a07c50]/60'}`

  return (
    <section id="contacto" ref={sectionRef} className="py-28 md:py-36 relative">
      {/* Warm glow background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 50% 50% at 50% 80%, rgba(160,124,80,0.06) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-[1400px] mx-auto px-6 md:px-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.4fr] gap-16 md:gap-24">

          {/* Left — info */}
          <div className="contact-col opacity-0">
            <p className="text-xs font-medium tracking-[0.25em] uppercase text-[#a07c50] mb-5">
              Contacto
            </p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter leading-tight text-[#f0ede8] mb-6">
              Construye tu<br />espacio de cristal
            </h2>
            <p className="text-[#8a7d6e] leading-relaxed font-light max-w-[42ch] mb-12">
              Cuéntanos tu proyecto y te enviamos un presupuesto detallado en 48 horas.
              Trabajamos con promotores, hoteles, particulares y arquitectos.
            </p>

            <div className="space-y-6">
              {[
                { label: 'WhatsApp', value: '+34 648 293 174' },
                { label: 'Email', value: 'hola@lumidome.com' },
                { label: 'Showroom', value: 'Madrid · Valencia · Barcelona' },
              ].map((c) => (
                <div key={c.label} className="flex flex-col gap-0.5">
                  <span className="text-[10px] tracking-[0.2em] uppercase text-[#3a3028] font-medium">{c.label}</span>
                  <span className="text-sm text-[#a89880]">{c.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — form */}
          <div className="contact-col opacity-0">
            {status === 'success' ? (
              <div className="flex flex-col items-center justify-center py-20 text-center gap-4">
                <CheckCircle2 size={48} strokeWidth={1} className="text-[#63b9b2]" />
                <h3 className="text-2xl font-bold text-[#f0ede8] tracking-tight">Solicitud enviada</h3>
                <p className="text-sm text-[#8a7d6e] max-w-[38ch]">
                  Te contactaremos en menos de 48 horas con un presupuesto personalizado.
                </p>
                <button
                  onClick={() => { setStatus('idle'); setForm({ name: '', email: '', model: '', use: '', message: '' }) }}
                  className="mt-4 text-xs text-[#a07c50] hover:text-[#d4b483] transition-colors font-medium tracking-wide uppercase"
                >
                  Nueva solicitud
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Name */}
                <div className="space-y-2">
                  <label className="block text-xs font-medium text-[#5a5044] tracking-wide" htmlFor="name">
                    Nombre completo
                  </label>
                  <input
                    id="name"
                    type="text"
                    placeholder="Isabel Moreno"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={inputClass('name')}
                  />
                  {errors.name && (
                    <p className="flex items-center gap-1 text-xs text-red-400">
                      <AlertCircle size={12} /> {errors.name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label className="block text-xs font-medium text-[#5a5044] tracking-wide" htmlFor="email">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="isabel@domainname.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className={inputClass('email')}
                  />
                  {errors.email && (
                    <p className="flex items-center gap-1 text-xs text-red-400">
                      <AlertCircle size={12} /> {errors.email}
                    </p>
                  )}
                </div>

                {/* Model + Use — 2 col */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="block text-xs font-medium text-[#5a5044] tracking-wide" htmlFor="model">
                      Modelo de interés
                    </label>
                    <select
                      id="model"
                      value={form.model}
                      onChange={(e) => setForm({ ...form, model: e.target.value })}
                      className={`${inputClass('model')} cursor-pointer`}
                    >
                      <option value="" disabled>Seleccionar...</option>
                      {models.map((m) => <option key={m} value={m}>{m}</option>)}
                    </select>
                    {errors.model && (
                      <p className="flex items-center gap-1 text-xs text-red-400">
                        <AlertCircle size={12} /> {errors.model}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-medium text-[#5a5044] tracking-wide" htmlFor="use">
                      Uso previsto
                    </label>
                    <select
                      id="use"
                      value={form.use}
                      onChange={(e) => setForm({ ...form, use: e.target.value })}
                      className={`${inputClass('use')} cursor-pointer`}
                    >
                      <option value="" disabled>Seleccionar...</option>
                      {uses.map((u) => <option key={u} value={u}>{u}</option>)}
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label className="block text-xs font-medium text-[#5a5044] tracking-wide" htmlFor="message">
                    Cuéntanos tu proyecto
                    <span className="ml-1 text-[#3a3028] font-normal">(opcional)</span>
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    placeholder="Emplazamiento, dimensiones aproximadas, plazo..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className={`${inputClass('message')} resize-none`}
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full flex items-center justify-center gap-2.5 py-3.5 rounded-xl
                    bg-[#a07c50] hover:bg-[#b89065] text-[#f8f3ec] text-sm font-semibold
                    transition-all duration-300 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === 'sending' ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    <>
                      <Send size={15} strokeWidth={1.5} />
                      Solicitar presupuesto
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
