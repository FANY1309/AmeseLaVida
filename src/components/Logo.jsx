export default function Logo({ light = false }) {
  return (
    <a href="#inicio" className="group inline-flex items-center gap-3" aria-label="Ámese la Vida, inicio">
      <svg
        className="h-11 w-11 transition-transform duration-300 group-hover:-rotate-3"
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
      >
        <rect width="48" height="48" rx="16" className={light ? 'fill-white' : 'fill-forest-900'} />
        <path
          d="M14.5 18.7C14.5 14.8 19.2 12.6 22.1 15.2L24 17l1.9-1.8c2.9-2.6 7.6-.4 7.6 3.5 0 6.5-9.5 12.2-9.5 12.2s-9.5-5.7-9.5-12.2Z"
          className={light ? 'fill-forest-900' : 'fill-coral-400'}
        />
        <path d="M24 19.5v10" stroke="white" strokeWidth="1.8" strokeDasharray="2 2" strokeLinecap="round" />
      </svg>
      <span className="leading-none">
        <strong className={`block font-display text-lg font-extrabold tracking-tight ${light ? 'text-white' : 'text-forest-900'}`}>
          Ámese la Vida
        </strong>
        <span className={`mt-1 block text-[10px] font-bold uppercase tracking-[0.2em] ${light ? 'text-white/60' : 'text-forest-700'}`}>
          Educación vial
        </span>
      </span>
    </a>
  )
}
