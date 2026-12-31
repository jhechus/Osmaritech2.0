/** Contenido de "Recepción al Día", el servicio para clínicas dentales. */
const WA = 'https://wa.me/525647829535?text=';
export const waLink = (text: string): string => WA + encodeURIComponent(text);

export const RECEPCION = {
  demoLink: waLink('Hola, vi Recepción al Día y quiero una demostración para mi clínica.'),

  includes: [
    { icon: 'users', title: 'Una bandeja para todos', description: 'Cada persona entra con su usuario. Se ve quién atiende a quién y nadie contesta dos veces.' },
    { icon: 'bot', title: 'Asistente de primer contacto', description: 'Saluda, pregunta tratamiento y horario, y entrega todo a recepción. No da diagnósticos.' },
    { icon: 'zap', title: 'Aviso de urgencias', description: 'Si el paciente escribe que tiene dolor fuerte, sangrado o un golpe, pasa directo a una persona.' },
    { icon: 'whatsapp', title: 'Respuestas listas', description: 'Ubicación, horarios, formas de pago y preparación, escritas con tus datos y a un toque.' },
    { icon: 'chart', title: 'Reporte de cada mes', description: 'Cuántas personas escribieron, cuánto tardaron en recibir respuesta y a qué hora llegan más mensajes.' },
    { icon: 'shield', title: 'Soporte y respaldos', description: 'Nosotros instalamos, cuidamos el sistema y hacemos los cambios. Tú solo lo usas.' },
  ],

  steps: [
    { title: 'Platicamos', description: '15 minutos por WhatsApp o llamada para ver cómo reciben hoy los mensajes y si esto les sirve.' },
    { title: 'Lo preparamos', description: 'Nos pasas servicios, horarios y dudas comunes. Revisamos tu número y tu cuenta de Meta antes de mover nada.' },
    { title: 'Lo prueban', description: 'Tu equipo lo usa con un número de prueba y corregimos lo que no les acomode.' },
    { title: 'Sale en vivo', description: 'Conectamos tu WhatsApp y los acompañamos de cerca la primera semana.' },
  ],

  pilot: {
    price: '$1,290',
    detail: 'Durante 3 meses, más $1,900 de instalación.',
    points: [
      'Todo lo que incluye el servicio, hasta 5 usuarios y un número',
      'A cambio, nos dan su opinión sincera y permiso para contar los resultados',
      'Si el primer mes no les sirve, devolvemos esa mensualidad',
    ],
  },
  regular: {
    price: '$1,890',
    detail: 'Más $4,900 de instalación.',
    points: ['Hasta 5 usuarios y un número', 'Sin plazo forzoso: avisas con 15 días', 'Los cargos de WhatsApp se pagan directo a Meta'],
  },

  faqs: [
    { question: '¿Tengo que cambiar mi número?', answer: 'Depende de tu cuenta. Lo revisamos contigo antes de cobrar la instalación. Si tu número no se puede conectar sin perder algo que usas, te lo decimos y tú decides.' },
    { question: '¿Cuánto cobra WhatsApp aparte?', answer: 'Desde octubre de 2026, Meta da 1,000 respuestas gratis al mes por número. Después cobra cerca de $0.16 por cada una en México. Los recordatorios que tú inicias también tienen costo.' },
    { question: '¿El asistente puede decir algo equivocado?', answer: 'Funciona con un menú y con textos que tú apruebas, así que no inventa respuestas. No diagnostica ni receta, y el paciente puede pedir a una persona en cualquier momento.' },
    { question: '¿Agenda la cita solo?', answer: 'No. Recoge tratamiento y horario preferido, y tu equipo confirma. Así no se empalma con la agenda que ya usas.' },
    { question: '¿Qué pasa con los datos de mis pacientes?', answer: 'Solo pedimos lo necesario para la cita, cada persona entra con su propio usuario y al terminar te entregamos una copia y borramos la nuestra. Lo firmamos por contrato.' },
    { question: '¿Dan factura?', answer: 'Por ahora no emitimos factura. Si la necesitas, dínoslo desde el inicio para no hacerte perder el tiempo.' },
  ],
};
