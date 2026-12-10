/**
 * Idiomas del sitio. Español en la raíz (/ y /proyectos/...), inglés bajo /en/ (/en/ y /en/projects/...).
 * Cada componente saca el idioma de la URL, así no hay que pasarlo de mano en mano.
 */
export type Lang = 'es' | 'en';
/** Texto en los dos idiomas */
export type Tx = { es: string; en: string };

export const getLang = (url: URL): Lang =>
  url.pathname === '/en' || url.pathname.startsWith('/en/') ? 'en' : 'es';

/** Devuelve una función t(es, en) para el idioma de la página. */
export const useT = (url: URL) => {
  const lang = getLang(url);
  return (es: string, en: string) => (lang === 'en' ? en : es);
};

/** Escoge el texto de un objeto { es, en }. */
export const pick = (v: Tx | string, lang: Lang) => (typeof v === 'string' ? v : v[lang]);

/** Ruta en el idioma pedido a partir de la ruta en español ('/', '/#proyectos', '/proyectos/dinno/'). */
export const localePath = (lang: Lang, esPath: string) => {
  if (lang === 'es') return esPath;
  if (esPath === '/' ) return '/en/';
  if (esPath.startsWith('/#')) return '/en/' + esPath.slice(1);
  return '/en' + esPath.replace(/^\/proyectos\//, '/projects/');
};

/** La misma página en el otro idioma. */
export const altPath = (url: URL) => {
  const p = url.pathname;
  if (getLang(url) === 'en') {
    const rest = p.replace(/^\/en/, '') || '/';
    return rest.replace(/^\/projects\//, '/proyectos/');
  }
  return localePath('en', p);
};

/** Ruta de esta página en español, para hreflang. */
export const esPathOf = (url: URL) => (getLang(url) === 'en' ? altPath(url) : url.pathname);
