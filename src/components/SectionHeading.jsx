export default function SectionHeading({ eyebrow, title, text, align = 'left', light = false }) {
  const centered = align === 'center'

  return (
    <div className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'}>
      <p className={`mb-4 text-xs font-extrabold uppercase tracking-[0.24em] ${light ? 'text-coral-300' : 'text-coral-600'}`}>
        {eyebrow}
      </p>
      <h2 className={`font-display text-3xl font-extrabold leading-[1.12] tracking-tight sm:text-4xl lg:text-5xl ${light ? 'text-white' : 'text-forest-900'}`}>
        {title}
      </h2>
      {text && <p className={`mt-6 text-base leading-7 sm:text-lg ${light ? 'text-white/70' : 'text-slate-600'}`}>{text}</p>}
    </div>
  )
}
