import Link from 'next/link';

const ritualSteps = [
  'Conexión con la presencia. Antes de cualquier trazo, salimos del ruido y entramos en el cuerpo.',
  'Carta de intenciones. Escribes lo que quieres que el símbolo porte, sane, active o recuerde. La carta se quema y sus cenizas se siembran.',
  'Armonización energética. Una activación guiada con códigos de geometría sagrada prepara tu campo para recibir el tatuaje.',
  'Terapia cuántica. Trabajamos tu campo sutil para integrar lo que se movió; el símbolo se vuelve su ancla.',
  'El tatuaje. Con frecuencias sonoras de fondo y sin prisa, la tinta encuentra su lugar.',
];

const services = [
  {
    title: 'Tatuaje Ritual',
    text: 'Hay algo en ti que quiere ser visto y volverse un recordatorio permanente. Durante miles de años, tatuarse fue un rito: una forma de marcar en la piel un antes y un después. Mi propuesta es volver a ese origen y darle a tu símbolo un hogar en el templo que habitas: tu cuerpo.',
  },
  {
    title: 'Tarot evolutivo',
    text: 'No es adivinación: es un llamado del alma. El tarot evolutivo no te dice qué va a pasar; te muestra qué está vivo hoy en ti, qué busca transformarse y qué parte de tu verdad ya no quiere seguir dormida. Las cartas son espejo y brújula para mirar hacia adentro con honestidad y ternura.',
    list: ['Patrones que se repiten y ya no te sirven', 'Miedos que frenan tu crecimiento', 'Voces internas que anhelan ser escuchadas', 'Potencialidades dormidas que quieren despertar', 'Decisiones importantes que requieren claridad y fuerza'],
    note: 'Online por videollamada · 1 hora',
  },
  {
    title: 'Terapia cuántica',
    text: 'La terapia cuántica trabaja con tu campo sutil energético para armonizar desequilibrios, disolver la distorsión del ego limitado y reconectarte con tu Ser esencial: el que observa, el que sabe. Es parte del Tatuaje Ritual, y también puedes tomarla por separado, en momentos en los que no tengas pensado tatuarte.',
  },
  {
    title: 'Armonización energética',
    text: 'Una activación guiada con códigos de geometría sagrada que armoniza tu campo energético y optimiza su flujo. Es parte del Tatuaje Ritual, y también puedes tomarla por separado.',
  },
];

export default function ServicesPage() {
  return <main className="min-h-screen bg-black pt-32 pb-24 text-[#e5e5e5]">
    <div className="content-container max-w-6xl">
      <header className="max-w-3xl">
        <p className="meta-label text-[#a51f2d]">Servicios</p>
        <h1 className="mt-5 text-4xl leading-tight md:text-6xl">Herramientas de reconexión con el Ser.</h1>
        <p className="mt-8 max-w-2xl text-base leading-relaxed text-[#c8bfba]">Tatuaje Ritual · Tarot evolutivo · Terapia cuántica · Armonización energética</p>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#c8bfba]">En tatuaje trabajo piezas medianas y grandes, de media sesión a sesión completa. Mi lenguaje va de lo botánico, los insectos y los objetos a lo ornamental y la abstracción orgánica: símbolos que armonizan el cuerpo sin invadirlo. No realizo tatuajes mini.</p>
      </header>
      <section className="mt-20 border-t border-white/10">
        {services.map((service, index) => <article key={service.title} className="grid gap-8 border-b border-white/10 py-12 md:grid-cols-[.3fr_.7fr] md:py-16">
          <span className="meta-label text-[#a51f2d]">0{index + 1}</span>
          <div>
            <h2 className="text-3xl text-white md:text-4xl">{service.title}</h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#c8bfba]">{service.text}</p>
            {service.title === 'Tatuaje Ritual' && <>
              <h3 className="mt-9 text-lg text-white">El proceso</h3>
              <ol className="mt-5 space-y-4 text-sm leading-relaxed text-[#c8bfba]">{ritualSteps.map((step, stepIndex) => <li key={step}><span className="mr-3 text-[#a51f2d]">{stepIndex + 1}.</span>{step}</li>)}</ol>
              <h3 className="mt-9 text-lg text-white">Opciones de diseño</h3>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#c8bfba]"><li>— Símbolos con intención colectiva: diseños creados con una intención específica, que ganan fuerza cuantas más personas los portan.</li><li>— Símbolo canalizado para ti: un diseño único e irrepetible, cargado con tu energía.</li><li>— Tu idea, mi estilo: tomo tus referencias y las reinterpreto en mi lenguaje; no copio diseños.</li></ul>
              <p className="mt-5 text-sm leading-relaxed text-white/55">Los diseños personalizados se muestran el día de la sesión, y ese mismo día los ajustamos hasta que queden como los sientes. Cada sesión se cotiza de forma personalizada.</p>
              <p className="mt-5 text-sm leading-relaxed text-white/55">Lo que no tatúo: diseños fuera de mi lenguaje visual, retoques de tatuajes que no hice yo, covers, costillas ni cuello.</p>
            </>}
            {service.list && <ul className="mt-6 space-y-3 text-sm leading-relaxed text-[#c8bfba]">{service.list.map((item) => <li key={item}>— {item}</li>)}</ul>}
            {service.note && <p className="mt-6 text-[10px] uppercase tracking-[.2em] text-white/55">{service.note}</p>}
            <Link href="/reservations" className="btn-ritual mt-8">Reservar sesión</Link>
          </div>
        </article>)}
      </section>
      <div className="mt-16"><Link href="/" className="text-[10px] uppercase tracking-[.25em] text-white/50 transition hover:text-[#a51f2d]">← Volver al inicio</Link></div>
    </div>
  </main>;
}
