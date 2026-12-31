import { Package } from '../models/package.model';

export const PACKAGES: Package[] = [
  {
    id: 'recepcion-al-dia',
    name: 'Recepción al Día',
    tagline: 'Para clínicas dentales donde varias personas contestan el WhatsApp',
    description: 'Ideal para clínicas que reciben más mensajes de los que alcanzan a contestar y quieren que cada paciente tenga respuesta y seguimiento.',
    features: [
      'Bandeja compartida para hasta 5 personas',
      'Asistente que recibe al paciente y pregunta lo básico',
      'Paso directo a una persona en caso de urgencia',
      'Respuestas listas con los datos de tu clínica',
      'Reporte mensual',
      'Instalación, respaldos y soporte'
    ],
    ctaText: 'Ver cómo funciona',
    accent: 'cyan',
    badge: 'Nuevo',
    link: '/recepcion'
  },
  {
    id: 'presencia-web',
    name: 'Presencia Web',
    tagline: 'Para negocios que quieren dejar de verse improvisados en internet',
    description: 'Ideal para negocios, profesionistas o emprendedores que necesitan una página profesional para presentarse, explicar sus servicios y facilitar el contacto con sus clientes.',
    features: [
      'Sitio web informativo completo',
      'Hasta 5 secciones o páginas',
      'Se ve bien en celular, tablet y computadora',
      'Diseño personalizado para tu negocio',
      'Certificado SSL (https)',
      'SEO básico estructural',
      'Botón de WhatsApp integrado',
      'Formulario de contacto',
      'Configuración inicial de dominio y hosting',
      'Entrega por etapas con revisión'
    ],
    ctaText: 'Quiero este paquete',
    accent: 'cyan',
    badge: 'Más popular'
  },
  {
    id: 'landing-venta',
    name: 'Landing de Venta',
    tagline: 'Para presentar una oferta concreta y llevar al visitante a la acción',
    description: 'Ideal cuando necesitas comunicar un servicio específico con claridad, llevar al visitante a una acción concreta: escribir, cotizar o agendar.',
    features: [
      'Landing page enfocada en conversión',
      'Copywriting comercial incluido',
      'Botones de contacto estratégicamente ubicados',
      'Adaptado a celular',
      'Secciones persuasivas',
      'Optimización básica para buscadores',
      'Integración con WhatsApp',
      'Formulario de captación',
      'Certificado SSL',
      'Diseño personalizado'
    ],
    ctaText: 'Quiero este paquete',
    accent: 'violet',
    highlighted: true,
    badge: 'Recomendado'
  },
  {
    id: 'web-mantenimiento',
    name: 'Web + Mantenimiento',
    tagline: 'Para negocios que no quieren preocuparse por la parte técnica',
    description: 'Ideal para negocios que quieren publicar su página con todo lo necesario y mantenerla funcionando correctamente con soporte técnico mensual.',
    features: [
      'Página web profesional completa',
      'Respaldos periódicos automáticos',
      'Actualizaciones del sistema',
      'Revisión mensual de rendimiento',
      'Ajustes menores de contenido',
      'Soporte técnico mensual',
      'Revisión y corrección de errores',
      'Escaneo básico de seguridad',
      'Dominio y hosting configurado',
      'Certificado SSL activo'
    ],
    ctaText: 'Quiero este paquete',
    accent: 'mint'
  },
  {
    id: 'sistema-web',
    name: 'Sistema Web',
    tagline: 'Para negocios que necesitan una herramienta hecha a su medida',
    description: 'Ideal para negocios que necesitan dejar de trabajar con procesos desordenados y quieren una herramienta digital adaptada exactamente a su forma de operar.',
    features: [
      'Panel administrativo personalizado',
      'Formularios y registro de información',
      'Control y seguimiento de solicitudes',
      'Consulta y filtrado de datos',
      'Flujos de trabajo configurados',
      'Adaptado a celular',
      'Accesos por usuario (si aplica)',
      'Base preparada para escalar',
      'Funcionalidades a medida',
      'Documentación de uso básica'
    ],
    ctaText: 'Quiero este paquete',
    accent: 'violet'
  }
];
