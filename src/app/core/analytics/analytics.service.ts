import { inject, Injectable } from '@angular/core';
import { ANALYTICS, MEASURING } from './analytics.config';
import { ExperimentId, Experiments, Variant } from './experiments';

export type EventData = Record<string, string | number | boolean>;

declare global {
  interface Window {
    umami?: { track(name: string, data?: EventData): void };
  }
}

/** Si Umami no carga (bloqueador, sin red), no se acumulan eventos sin límite. */
const MAX_QUEUE = 50;

/**
 * Eventos de uso hacia Umami. Cada evento lleva las variantes A/B que le tocaron al visitante,
 * para comparar resultados entre versiones.
 *
 * Nunca mandes datos personales (nombres, teléfonos, correos ni mensajes).
 */
@Injectable({ providedIn: 'root' })
export class Analytics {
  private readonly experiments = inject(Experiments);
  private readonly exposed = new Set<string>();
  private queue: (() => void)[] = [];
  readonly enabled = MEASURING;

  /** Carga el contador de visitas y eventos, y el grabador de mapas de calor y sesiones. */
  init(): void {
    if (!this.enabled) return;
    this.applyOptOut();
    this.addScript('script.js').addEventListener('load', () => this.queue.splice(0).forEach((send) => send()));
    this.addScript('recorder.js');
  }

  track(name: string, data: EventData = {}): void {
    if (!this.enabled) return;
    const payload = { ...this.experiments.all(), ...data };
    const send = () => window.umami?.track(name, payload);
    if (window.umami) send();
    else if (this.queue.length < MAX_QUEUE) this.queue.push(send);
  }

  /** Variante A/B que se muestra en esta página; registra, una vez por visita, que se vio. */
  expose<E extends ExperimentId>(id: E): Variant<E> {
    const variant = this.experiments.variant(id);
    if (!this.exposed.has(id)) {
      this.exposed.add(id);
      this.track('ab-exposicion', { experimento: id, variante: variant });
    }
    return variant;
  }

  /** `?medir=no` deja de contar este navegador (para el dueño del sitio); `?medir=si` lo regresa. */
  private applyOptOut(): void {
    const value = new URLSearchParams(location.search).get('medir');
    try {
      if (value === 'no') localStorage.setItem('umami.disabled', '1');
      if (value === 'si') localStorage.removeItem('umami.disabled');
    } catch {
      /* sin almacenamiento no se puede recordar */
    }
  }

  private addScript(file: string): HTMLScriptElement {
    const s = document.createElement('script');
    s.defer = true;
    s.src = `${ANALYTICS.basePath}/${file}`;
    s.dataset['websiteId'] = ANALYTICS.websiteId;
    s.dataset['domains'] = ANALYTICS.domains;
    s.dataset['doNotTrack'] = 'true';
    // Sin esto, Umami distingue visitantes por IP, y detrás del reenvío de Vercel se mezclarían.
    s.dataset['distinctId'] = this.experiments.visitorId;
    document.head.appendChild(s);
    return s;
  }
}
