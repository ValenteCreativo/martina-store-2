import Link from 'next/link';

const paragraphs = [
  'He dedicado mi vida entera al arte. Crecí junto a una madre artista conceptual, dibujo y pinto desde niña y nunca interrumpí mi práctica; mi lenguaje se formó de manera autodidacta. Mexicana y argentina, vivo y trabajo en Ciudad de México.',
  'Con el tiempo, mi propia obra empezó a hablarme de algo que mi conciencia no alcanzaba a dimensionar. Ahí comenzó mi camino de individuación y de trabajo con la sombra: una búsqueda que me llevó al estudio de lo esotérico, del tarot y de la geometría sagrada, y a reconectar con las sabidurías ancestrales.',
  'Me convoca lo invisible que une: un lenguaje simbólico que tiende puentes hacia el subconsciente y el alma, y las geometrías que se repiten en culturas ancestrales de todo el mundo, como si guardaran una misma información codificada.',
  'Empecé a tatuar a los 18, después de un sueño premonitorio que me mostró el camino: el handpoke, sin máquina. Durante cinco años sostuve esa técnica, hasta que en 2025 me pasé a la máquina para poder hacer piezas de mayor escala, sin perder lo que el handpoke me enseñó: presencia y paciencia.',
  'De ese camino nació el Tatuaje Ritual. En las culturas ancestrales, tatuarse era un rito: marcar en la piel un antes y un después. Mi propuesta es volver a ese origen y transformar algo interno —un dolor, un aprendizaje, un deseo— en un símbolo permanente, uniendo la geometría sagrada, la terapia cuántica y la armonización energética con el acto de tatuar.',
];

const training = [
  'Biogeometría cuántica · Escuela de Geometría Sagrada Mowna',
  'Terapeuta holística · Escuela de Estudios Espirituales',
  'Tarot evolutivo · Escuela de Estudios Espirituales',
  'Reiki niveles 1 y 2',
];

export default function AboutPage() {
  return <main className="min-h-screen bg-black pt-32 pb-24 text-[#e5e5e5]">
    <article className="content-container max-w-4xl">
      <header className="border-b border-white/10 pb-12">
        <span className="text-[10px] uppercase tracking-[.35em] text-[#a51f2d]">Sobre mí</span>
        <h1 className="mt-5 text-4xl leading-tight text-white md:text-6xl">Martina Gorozo</h1>
        <p className="mt-6 text-base leading-relaxed text-[#c8bfba] md:text-xl">Artista multidisciplinaria · Tatuadora · Terapeuta holística</p>
      </header>
      <div className="space-y-7 py-12 text-base leading-relaxed text-[#c8bfba] md:text-lg">
        {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <p className="pt-4 text-xl leading-relaxed text-white md:text-2xl">Mi intención es recordar una cualidad fundacional del arte: la de ser un puente hacia lo sagrado.</p>
        <p className="text-xl leading-relaxed text-white md:text-2xl">El arte es el portal, la geometría es el lenguaje y la brujería es la sensibilidad que los une.</p>
      </div>
      <section className="border-t border-white/10 py-12">
        <h2 className="text-2xl text-white">Formación</h2>
        <ul className="mt-7 space-y-3 text-sm leading-relaxed text-[#c8bfba] md:text-base">{training.map((item) => <li key={item}>— {item}</li>)}</ul>
      </section>
      <Link href="/reservations" className="btn-ritual">Reservar sesión</Link>
    </article>
  </main>;
}
