/**
 * Identidad visual y textos de portada. Para pasar a una marca personal basta
 * con cambiar estos campos (y los de config/profile.ts).
 */
export const site = {
  title: 'Alejandro Gómez Jiménez',
  /** Titular de portada: la parte `accent` va en cursiva y color. */
  hero: { line: ['Dibujo', 'edificios'], accent: 'con oficio.' },
  lead: 'Planos, modelos BIM y documentación técnica. La IA me da la velocidad; el criterio lo pongo yo.',
  /** Imagen de portada (ruta en public/) y su pie. */
  heroImage: {
    src: '/proyectos/moriyama-house/renders/r4-jardin.jpg',
    alt: 'Render de la Casa Moriyama: volúmenes blancos entre árboles, con una ventana grande abierta al jardín',
    caption: 'Casa Moriyama · réplica en planos y BIM',
    slug: 'moriyama-house',
  },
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
