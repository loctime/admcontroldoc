import Link from "next/link"

type GuideProps = { title: string; intro: string; sections: [string, string][]; checklist: string[]; example: string }

export function DocumentGuide({ title, intro, sections, checklist, example }: GuideProps) {
  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-24 text-slate-800">
      <nav aria-label="Navegación" className="text-sm mb-6"><Link href="/" className="text-blue-700 underline">Inicio</Link> / Guías prácticas</nav>
      <header className="mb-10"><p className="text-sm font-semibold text-blue-700 mb-3">Guía práctica · ControlDoc</p><h1 className="text-4xl md:text-5xl font-bold leading-tight mb-5">{title}</h1><p className="text-lg leading-relaxed">{intro}</p></header>
      {sections.map(([heading, body]) => <section key={heading} className="mb-8"><h2 className="text-2xl font-bold mb-3">{heading}</h2><p className="leading-relaxed">{body}</p></section>)}
      <section className="rounded-2xl border border-blue-200 bg-blue-50 p-6 mb-8"><h2 className="text-2xl font-bold mb-3">Lista de verificación</h2><ul className="list-disc pl-6 space-y-2">{checklist.map(item => <li key={item}>{item}</li>)}</ul></section>
      <section className="mb-8"><h2 className="text-2xl font-bold mb-3">Ejemplo de aplicación</h2><p className="leading-relaxed">{example}</p></section>
      <section className="border-t pt-8"><h2 className="text-2xl font-bold mb-3">Evaluá ControlDoc con tu propio proceso</h2><p className="mb-5">Coordiná una demostración y verificá si las funcionalidades se adaptan a tus requisitos documentales. La cotización depende de las necesidades de cada empresa.</p><div className="flex flex-wrap gap-4"><Link href="/contacto" className="rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white">Solicitar una demo</Link><Link href="/funcionalidades" className="rounded-lg border border-slate-300 px-5 py-3 font-semibold">Ver funcionalidades</Link><Link href="/precios" className="rounded-lg border border-slate-300 px-5 py-3 font-semibold">Consultar precios</Link></div></section>
      <p className="text-sm text-slate-600 mt-8">Contenido elaborado por el equipo de ControlDoc. Los ejemplos son ilustrativos y no constituyen asesoramiento legal ni certificación de cumplimiento.</p>
    </article>
  )
}
