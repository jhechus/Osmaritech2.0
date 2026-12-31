/**
 * Medición con Umami autohospedado, igual que en pulsofit: visitas, clics, mapas de calor,
 * grabaciones y pruebas A/B.
 *
 * Los scripts se cargan desde `/umami`, una ruta de este mismo dominio que `vercel.json`
 * reenvía al servidor de Umami. Los pasos para encenderlo están en el README.
 *
 * Mientras `websiteId` esté vacío no se carga nada, no se mide nada y todos ven la versión actual.
 */
export const ANALYTICS = {
  /** Id del sitio dentro de Umami (Websites → Edit). Es público: viaja en cada página. */
  websiteId: '' as string,
  basePath: '/umami',
  /** Solo se mide aquí: ni las vistas previas de Vercel ni localhost ensucian los datos. */
  domains: 'osmaritech.com,www.osmaritech.com',
};

/**
 * Los mapas de calor de Umami abren el sitio dentro de un marco para ponerlo de fondo.
 * Ahí no se mide (contaría como visita) y se ve la versión actual.
 */
export const MEASURING = !!ANALYTICS.websiteId && window.self === window.top;
