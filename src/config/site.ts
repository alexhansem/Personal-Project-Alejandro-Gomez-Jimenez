/**
 * Identidad visual y textos de portada. Para pasar a una marca personal basta
 * con cambiar estos campos (y los de config/profile.ts).
 */
export const site = {
  title: 'Alejandro Gómez Jiménez',
  /** Titular de portada: la parte `accent` va en cursiva y color. */
  hero: { line: ['Planos que'], accent: 'se construyen.' },
  lead: 'Técnico en Proyectos de Edificación. Delineación, BIM y documentación técnica, con IA y criterio propio.',
  /** Imagen de portada (ruta en public/), sobre un panel de color suave. */
  heroImage: {
    src: '/proyectos/rehabilitacion-toledo/imagenes/maqueta-blanca.png',
    alt: 'Maqueta blanca del edificio de viviendas de 1969 generada desde su modelo BIM, cortada por la planta primera: se ven las dos viviendas, los tabiques, la escalera y el patio',
    caption: 'Rehabilitación de un edificio de 1969 · modelo cortado por la planta 1.ª',
    scale: 'Modelo BIM',
    slug: 'rehabilitacion-toledo',
    width: 2342,
    height: 1701,
  },
  /**
   * Pruebas bajo el titular. Solo datos reales de las fichas. `value: 'count'`
   * muestra el número de proyectos publicados.
   */
  proofs: [
    {
      value: '300',
      title: 'simulaciones para deducir una estructura oculta',
      note: 'Rehabilitación de un edificio de 1969 · antes de abrir catas',
      slug: 'rehabilitacion-toledo',
    },
    {
      value: '< 24 h',
      title: 'de fotos de referencia a planos, modelo BIM y láminas',
      note: 'Casa Moriyama · réplica de obra construida',
      slug: 'moriyama-house',
    },
    {
      value: 'count',
      title: 'proyectos con sus planos, modelos y documentos',
      note: 'AutoCAD · Revit · CYPE',
      slug: '',
    },
  ],
  /** Lámina grande de la sección «El dibujo». */
  plate: {
    src: '/portada/seccion-casa-piloto.png',
    alt: 'Sección A-A de la Casa piloto a escala 1:50: porche, comedor, salón, escalera volada y cubierta inclinada',
    caption: 'Sección A-A · Casa piloto',
    scale: 'E 1:50',
    slug: 'casa-piloto',
  },
};

export const nav = [
  { href: '/#obra', label: 'Obra' },
  { href: '/#metodo', label: 'Método' },
  { href: '/#sobre-mi', label: 'Sobre mí' },
  { href: '/#contacto', label: 'Contacto' },
] as const;
