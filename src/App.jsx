import { useState } from 'react'
import {
  ArrowDown,
  ArrowRight,
  Check,
  Heart,
  Mail,
  MapPin,
  Play,
  Quote,
  Send,
} from 'lucide-react'
import Header from './components/Header'
import Footer from './components/Footer'
import SectionHeading from './components/SectionHeading'
import { assetUrl } from './utils/assets'
import {
  actionLines,
  collaborationTypes,
  galleryItems,
  methodology,
  values,
} from './data/siteData'

const youtubeVideos = [
  {
    id: 'nVB6GMAKCLg',
    title: 'La educación vial, en imágenes',
    description: 'Una mirada audiovisual a la labor educativa y de concienciación.',
  },
  {
    id: 'g36dTFue1AA',
    title: 'Aprender desde la infancia',
    description: 'Experiencias diseñadas para acercar la seguridad vial a los más pequeños.',
  },
  {
    id: 'rhnnzSU-x1U',
    title: 'Sensibilización y prevención',
    description: 'Recursos educativos para comprender riesgos y tomar decisiones responsables.',
  },
]

function Hero() {
  return (
    <section id="inicio" className="relative min-h-[760px] overflow-hidden bg-cream pt-20 lg:min-h-screen">
      <div className="absolute inset-0 bg-grain" />
      <div className="absolute -left-28 top-40 h-72 w-72 rounded-full bg-forest-100 blur-3xl" />
      <div className="absolute right-0 top-20 h-96 w-96 rounded-full bg-coral-100/70 blur-3xl" />
      <div className="relative mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.02fr_.98fr] lg:py-20">
        <div className="relative z-10">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-forest-900/10 bg-white/80 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.15em] text-forest-700 shadow-sm">
            <Heart size={14} className="fill-coral-400 text-coral-400" />
            Educación que protege
          </div>
          <h1 className="max-w-3xl font-display text-5xl font-extrabold leading-[1.02] tracking-[-0.045em] text-forest-900 sm:text-6xl lg:text-7xl">
            Educando para una movilidad <span className="relative whitespace-nowrap text-coral-600">más segura
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 250 12" fill="none" aria-hidden="true">
                <path d="M3 8.7c55-5.4 130-7.2 244-4.3" stroke="currentColor" strokeWidth="5" strokeLinecap="round" className="text-coral-300/60" />
              </svg>
            </span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
            Trabajamos para fomentar la educación vial, la prevención y el respeto por la vida a través de actividades formativas dirigidas a niños, jóvenes y ciudadanía.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#que-hacemos" className="inline-flex items-center justify-center gap-2 rounded-full bg-forest-900 px-7 py-4 text-sm font-extrabold text-white shadow-lg shadow-forest-900/15 transition hover:-translate-y-0.5 hover:bg-forest-700">
              Conoce nuestra labor <ArrowRight size={18} />
            </a>
            <a href="#colabora" className="inline-flex items-center justify-center gap-2 rounded-full border border-forest-900/15 bg-white px-7 py-4 text-sm font-extrabold text-forest-900 transition hover:-translate-y-0.5 hover:border-forest-900/30">
              Colabora con nosotros
            </a>
          </div>
          <div className="mt-11 flex flex-wrap gap-x-7 gap-y-3 border-t border-forest-900/10 pt-7">
            {['Asociación sin ánimo de lucro', 'Vocación educativa', 'Compromiso social'].map((item) => (
              <span key={item} className="flex items-center gap-2 text-sm font-semibold text-forest-800">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-forest-100"><Check size={12} /></span>
                {item}
              </span>
            ))}
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[590px] lg:ml-auto">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-forest-100 shadow-soft sm:aspect-[5/6]">
            <img src={assetUrl('images/activities/jornada-01.jpg')} alt="Niña participando en una actividad educativa de seguridad vial" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-900/50 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-7 text-white">
              <p className="max-w-sm font-display text-2xl font-extrabold leading-tight">Aprender hoy para cuidarnos cada día.</p>
            </div>
          </div>
          <div className="absolute -left-4 top-12 rounded-2xl bg-white p-4 shadow-soft sm:-left-12 sm:p-5">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-coral-100 text-coral-600"><Heart size={21} /></span>
              <div><strong className="block text-sm text-forest-900">Respeto por la vida</strong><span className="text-xs text-slate-500">El punto de partida</span></div>
            </div>
          </div>
          <a href="#quienes-somos" className="absolute -bottom-5 right-7 grid h-16 w-16 place-items-center rounded-full bg-coral-500 text-white shadow-lg transition hover:translate-y-1" aria-label="Continuar a quiénes somos">
            <ArrowDown size={23} />
          </a>
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="quienes-somos" className="bg-white py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <div className="relative">
          <div className="aspect-[4/3] overflow-hidden rounded-[2rem] bg-slate-100">
            <img src={assetUrl('images/activities/actividad-01.jpg')} alt="Comunidad participante en una actividad educativa" className="h-full w-full object-cover" />
          </div>
          <div className="absolute -bottom-8 right-4 max-w-xs rounded-2xl bg-forest-900 p-6 text-white shadow-soft sm:right-8">
            <Quote className="mb-4 text-coral-300" size={28} />
            <p className="font-display text-lg font-bold leading-7">La movilidad segura se construye con educación, cuidado y responsabilidad compartida.</p>
          </div>
        </div>
        <div className="pt-8 lg:pt-0">
          <SectionHeading
            eyebrow="Quiénes somos"
            title="Una asociación comprometida con educar para prevenir"
            text="Ámese la Vida es una asociación sin ánimo de lucro dedicada a la educación y la concienciación vial. Nuestra labor busca contribuir a una sociedad más responsable, respetuosa y consciente en su forma de convivir y desplazarse."
          />
          <p className="mt-6 leading-7 text-slate-600">
            Creemos que la prevención comienza mucho antes de ponerse al volante. Por eso acercamos la educación vial a la infancia, a la juventud y a la ciudadanía mediante experiencias que ayudan a comprender el valor de cuidarse y cuidar a los demás.
          </p>
          <p className="mt-4 leading-7 text-slate-600">
            Miramos al futuro con una vocación clara: sumar alianzas con centros educativos, administraciones, empresas y entidades sociales para que la cultura de la prevención llegue cada vez más lejos.
          </p>
          <div className="mt-9 grid grid-cols-2 gap-4">
            {values.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-3 rounded-xl bg-forest-50 px-4 py-4">
                <Icon size={20} className="shrink-0 text-forest-700" />
                <span className="text-sm font-bold text-forest-900">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function WhatWeDo() {
  return (
    <section id="que-hacemos" className="relative overflow-hidden bg-forest-900 py-24 lg:py-32">
      <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-forest-700/30 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Qué hacemos"
          title="Educación vial con propósito social"
          text="Desarrollamos iniciativas educativas y de prevención que invitan a participar, comprender y actuar de forma responsable."
          align="center"
          light
        />
        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {actionLines.map(({ icon: Icon, title, text }, index) => (
            <article key={title} className="group bg-forest-900 p-7 transition hover:bg-forest-800 sm:p-9">
              <div className="mb-8 flex items-start justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-coral-300 transition group-hover:bg-coral-500 group-hover:text-white"><Icon size={23} /></span>
                <span className="text-xs font-bold text-white/25">0{index + 1}</span>
              </div>
              <h3 className="font-display text-xl font-extrabold text-white">{title}</h3>
              <p className="mt-4 text-sm leading-7 text-white/60">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Methodology() {
  return (
    <section id="metodologia" className="bg-cream py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading
              eyebrow="Nuestra metodología"
              title="Experiencias que dejan aprendizaje"
              text="La educación vial funciona mejor cuando se vive, se comparte y se conecta con situaciones cotidianas."
            />
            <div className="mt-8 overflow-hidden rounded-2xl">
              <img src={assetUrl('images/activities/taller-01.jpg')} alt="Participantes realizando una actividad educativa" className="h-64 w-full object-cover object-center" />
            </div>
          </div>
          <div className="divide-y divide-forest-900/10 border-y border-forest-900/10">
            {methodology.map((item) => (
              <article key={item.number} className="grid gap-4 py-8 sm:grid-cols-[70px_1fr] sm:items-start sm:py-10">
                <span className="font-display text-sm font-extrabold text-coral-600">{item.number}</span>
                <div>
                  <h3 className="font-display text-2xl font-extrabold text-forest-900">{item.title}</h3>
                  <p className="mt-3 max-w-xl leading-7 text-slate-600">{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Gallery() {
  return (
    <section id="actividades" className="bg-cream py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Actividades"
            title="Aprender, participar, compartir"
            text="Una selección del archivo visual de actividades educativas realizadas por la organización."
          />
          <p className="max-w-sm text-sm leading-6 text-slate-500">La galería está preparada para incorporar nuevas actividades y proyectos a medida que se desarrollen.</p>
        </div>
        <div className="mt-12 grid auto-rows-[260px] gap-5 md:grid-cols-4">
          {galleryItems.map((item) => (
            <figure key={item.src} className={`group relative overflow-hidden rounded-2xl bg-forest-100 ${item.className}`}>
              <img src={item.src} alt={item.alt} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-900/85 via-forest-900/5 to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 p-6 text-white">
                <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-coral-200">{item.category}</span>
                <h3 className="mt-2 font-display text-xl font-extrabold">{item.title}</h3>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

function Videos() {
  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Vídeos"
          title="La educación vial también se ve y se comparte"
          text="Contenidos audiovisuales sobre experiencias educativas, actividades y prevención."
          align="center"
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {youtubeVideos.map((video) => (
            <article key={video.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-soft">
              <a href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noreferrer" className="group relative block aspect-video overflow-hidden bg-forest-900" aria-label={`Ver vídeo: ${video.title}`}>
                <img src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`} alt="" loading="lazy" className="h-full w-full object-cover opacity-85 transition duration-500 group-hover:scale-105 group-hover:opacity-70" />
                <span className="absolute inset-0 grid place-items-center">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-white text-coral-600 shadow-lg transition group-hover:scale-110"><Play size={22} className="ml-1 fill-current" /></span>
                </span>
              </a>
              <div className="p-6">
                <h3 className="font-display text-lg font-extrabold text-forest-900">{video.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{video.description}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-9 text-center">
          <a href="https://www.youtube.com/@ICSVIAL1" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-extrabold text-forest-800 hover:text-coral-600">
            Visitar el canal de YouTube <ArrowRight size={17} />
          </a>
        </div>
      </div>
    </section>
  )
}

function Collaborate() {
  return (
    <section id="colabora" className="relative overflow-hidden bg-forest-900 py-24 lg:py-32">
      <div className="absolute -right-28 -top-28 h-96 w-96 rounded-full border-[70px] border-white/[0.025]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Colabora"
              title="Tu colaboración puede hacer que la prevención llegue más lejos"
              text="Cada alianza abre una nueva oportunidad para educar, sensibilizar y construir una movilidad más segura."
              light
            />
            <a href="#contacto" className="mt-8 inline-flex items-center gap-2 rounded-full bg-coral-500 px-7 py-4 text-sm font-extrabold text-white transition hover:bg-coral-600">
              Hablemos de colaborar <ArrowRight size={18} />
            </a>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {collaborationTypes.map(({ icon: Icon, title, text }, index) => (
              <article key={title} className={`rounded-2xl border border-white/10 bg-white/[0.06] p-6 transition hover:bg-white/[0.1] ${index === 4 ? 'sm:col-span-2' : ''}`}>
                <Icon size={24} className="text-coral-300" />
                <h3 className="mt-5 font-display text-lg font-extrabold text-white">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/60">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [sent, setSent] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    setSent(true)
  }

  return (
    <section id="contacto" className="bg-cream py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
        <div>
          <SectionHeading
            eyebrow="Contacto"
            title="Cuéntanos cómo podemos colaborar"
            text="Si representas a un centro educativo, una administración, una empresa o deseas participar como voluntario, estaremos encantados de escucharte."
          />
          <div className="mt-9 space-y-4">
            <div className="flex items-start gap-4 rounded-2xl bg-white p-5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-forest-100 text-forest-700"><Mail size={20} /></span>
              <div><strong className="block text-sm text-forest-900">Escríbenos</strong><span className="mt-1 block text-sm text-slate-500">Responderemos a tu solicitud de forma personalizada.</span></div>
            </div>
            <div className="flex items-start gap-4 rounded-2xl bg-white p-5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-coral-100 text-coral-600"><MapPin size={20} /></span>
              <div><strong className="block text-sm text-forest-900">Actividades a medida</strong><span className="mt-1 block text-sm text-slate-500">Indícanos tu municipio y las características del grupo.</span></div>
            </div>
          </div>
        </div>
        <div className="rounded-[2rem] bg-white p-6 shadow-soft sm:p-9">
          {sent ? (
            <div className="grid min-h-[500px] place-items-center text-center">
              <div>
                <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-forest-100 text-forest-700"><Check size={28} /></span>
                <h3 className="mt-6 font-display text-2xl font-extrabold text-forest-900">Solicitud preparada</h3>
                <p className="mx-auto mt-3 max-w-md leading-7 text-slate-600">El formulario está listo para conectarse al servicio de correo o gestión que elija la asociación.</p>
                <button onClick={() => setSent(false)} className="mt-6 text-sm font-bold text-coral-600">Volver al formulario</button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="text-sm font-bold text-forest-900">Nombre y apellidos
                  <input required type="text" className="form-input" placeholder="Tu nombre" />
                </label>
                <label className="text-sm font-bold text-forest-900">Correo electrónico
                  <input required type="email" className="form-input" placeholder="nombre@correo.es" />
                </label>
                <label className="text-sm font-bold text-forest-900">Teléfono
                  <input type="tel" className="form-input" placeholder="Tu teléfono" />
                </label>
                <label className="text-sm font-bold text-forest-900">Tipo de consulta
                  <select required className="form-input">
                    <option value="">Selecciona una opción</option>
                    <option>Solicitud de actividad</option>
                    <option>Consulta general</option>
                    <option>Colaboración</option>
                    <option>Patrocinio</option>
                    <option>Voluntariado</option>
                  </select>
                </label>
              </div>
              <label className="mt-5 block text-sm font-bold text-forest-900">Entidad u organización
                <input type="text" className="form-input" placeholder="Nombre de la entidad, si corresponde" />
              </label>
              <label className="mt-5 block text-sm font-bold text-forest-900">¿Cómo podemos ayudarte?
                <textarea required rows="5" className="form-input resize-none" placeholder="Cuéntanos brevemente qué necesitas..." />
              </label>
              <label className="mt-5 flex items-start gap-3 text-xs leading-5 text-slate-500">
                <input required type="checkbox" className="mt-1 accent-forest-800" />
                <span>He leído y acepto la política de privacidad y el tratamiento de mis datos para responder a esta solicitud.</span>
              </label>
              <button type="submit" className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest-900 px-7 py-4 text-sm font-extrabold text-white transition hover:bg-forest-700 sm:w-auto">
                Enviar solicitud <Send size={17} />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <WhatWeDo />
        <Methodology />
        <Gallery />
        <Videos />
        <Collaborate />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
