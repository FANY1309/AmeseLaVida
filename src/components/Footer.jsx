import { Facebook, Mail, Youtube } from 'lucide-react'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="bg-[#102f28] text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-6 max-w-md text-sm leading-7 text-white/65">
            Asociación sin ánimo de lucro dedicada a promover la educación, la prevención y la concienciación vial.
          </p>
          <div className="mt-7 flex gap-3">
            <a href="https://www.facebook.com/icsvial.canarias" target="_blank" rel="noreferrer" className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition hover:bg-coral-500" aria-label="Facebook">
              <Facebook size={18} />
            </a>
            <a href="https://www.youtube.com/@ICSVIAL1" target="_blank" rel="noreferrer" className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition hover:bg-coral-500" aria-label="YouTube">
              <Youtube size={18} />
            </a>
            <a href="#contacto" className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition hover:bg-coral-500" aria-label="Contacto">
              <Mail size={18} />
            </a>
          </div>
        </div>
        <div>
          <p className="text-sm font-extrabold uppercase tracking-[0.16em] text-coral-300">Explora</p>
          <div className="mt-5 grid gap-3 text-sm text-white/70">
            <a href="#quienes-somos" className="hover:text-white">Quiénes somos</a>
            <a href="#que-hacemos" className="hover:text-white">Qué hacemos</a>
            <a href="#metodologia" className="hover:text-white">Metodología</a>
            <a href="#actividades" className="hover:text-white">Actividades</a>
            <a href="#colabora" className="hover:text-white">Colabora</a>
          </div>
        </div>
        <div>
          <p className="text-sm font-extrabold uppercase tracking-[0.16em] text-coral-300">Próximamente</p>
          <div className="mt-5 grid gap-3 text-sm text-white/45">
            <span>Noticias</span>
            <span>Agenda de eventos</span>
            <span>Recursos educativos</span>
            <span>Área de colaboradores</span>
            <span>Donaciones</span>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span>© {new Date().getFullYear()} Ámese la Vida</span>
          <div className="flex gap-5">
            <a href="#" className="hover:text-white">Aviso legal</a>
            <a href="#" className="hover:text-white">Privacidad</a>
            <a href="#" className="hover:text-white">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
