import { Injectable } from '@angular/core';
import { MEASURING } from './analytics.config';

/**
 * Pruebas A/B activas. La primera variante es la versión actual (control).
 *
 * Para agregar una: define sus variantes aquí, muestra cada versión con `analytics.expose('id')`
 * en la página y mide la acción que quieres mejorar con `track`. Para terminarla, deja en el
 * código solo la variante ganadora y bórrala de aquí.
 */
export const EXPERIMENTS = {
  /** Inicio: texto del botón principal, que lleva a /contacto. */
  'inicio-boton': ['hablemos', 'cotiza'],
  /** Recepción: texto del primer botón, que abre WhatsApp. */
  'recepcion-boton': ['demostracion', 'mi-clinica'],
} as const satisfies Record<string, readonly string[]>;

export type ExperimentId = keyof typeof EXPERIMENTS;
export type Variant<E extends ExperimentId> = (typeof EXPERIMENTS)[E][number];

const VISITOR_KEY = 'osmaritech.vid';
const OVERRIDES_KEY = 'osmaritech.ab';

function storageGet(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function storageSet(key: string, value: string | null): void {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    /* sin almacenamiento: la asignación dura lo que dure la página */
  }
}

/**
 * Hash de 32 bits que siempre da lo mismo para la misma entrada: FNV-1a seguido del mezclado
 * final de MurmurHash3. Sin ese mezclado, con dos variantes, todas las pruebas quedarían ligadas.
 */
export function hash(text: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  h ^= h >>> 16;
  h = Math.imul(h, 0x85ebca6b);
  h ^= h >>> 13;
  h = Math.imul(h, 0xc2b2ae35);
  h ^= h >>> 16;
  return h >>> 0;
}

/** Variante que le toca a un visitante. Mismo visitante, misma variante siempre. */
export function assignVariant<T extends string>(visitor: string, experiment: string, variants: readonly T[]): T {
  return variants[hash(`${experiment}:${visitor}`) % variants.length];
}

/**
 * Lee `?ab=prueba:variante` (varias separadas por coma) para ver una versión a propósito,
 * por ejemplo `?ab=inicio-boton:cotiza`. `?ab=reset` regresa a la asignación normal.
 */
export function parseOverrides(param: string | null): Record<string, string> | null {
  if (!param) return null;
  const out: Record<string, string> = {};
  for (const pair of param.split(',')) {
    const [id, variant] = pair.split(':');
    const variants: readonly string[] | undefined = Object.hasOwn(EXPERIMENTS, id) ? EXPERIMENTS[id as ExperimentId] : undefined;
    if (variants?.includes(variant)) out[id] = variant;
  }
  return out;
}

/** Asigna a cada navegador una variante de cada prueba A/B, siempre la misma. */
@Injectable({ providedIn: 'root' })
export class Experiments {
  private readonly overrides = this.loadOverrides();
  /** Id al azar de este navegador. Vacío si la medición está apagada: entonces no se guarda nada. */
  readonly visitorId = MEASURING ? this.loadVisitorId() : '';

  variant<E extends ExperimentId>(id: E): Variant<E> {
    const variants = EXPERIMENTS[id] as readonly Variant<E>[];
    const forced = this.overrides[id] as Variant<E> | undefined;
    // Sin medición no hay prueba que valga: todos ven la versión actual.
    return forced ?? (this.visitorId ? assignVariant(this.visitorId, id, variants) : variants[0]);
  }

  /** Variantes de todas las pruebas, para adjuntarlas a cada evento (`ab_<prueba>`). */
  all(): Record<string, string> {
    const out: Record<string, string> = {};
    for (const id of Object.keys(EXPERIMENTS) as ExperimentId[]) out[`ab_${id}`] = this.variant(id);
    if (Object.keys(this.overrides).length) out['ab_forzado'] = 'si';
    return out;
  }

  private loadVisitorId(): string {
    let id = storageGet(VISITOR_KEY);
    if (!id) {
      id = 'randomUUID' in crypto ? crypto.randomUUID() : String(Math.random()).slice(2);
      storageSet(VISITOR_KEY, id);
    }
    return id;
  }

  private loadOverrides(): Record<string, string> {
    const fromUrl = parseOverrides(new URLSearchParams(location.search).get('ab'));
    if (fromUrl) {
      storageSet(OVERRIDES_KEY, Object.keys(fromUrl).length ? JSON.stringify(fromUrl) : null);
      return fromUrl;
    }
    // Se vuelve a validar: pudo quedar guardada una prueba que ya no existe.
    try {
      const saved = JSON.parse(storageGet(OVERRIDES_KEY) ?? '{}') as Record<string, string>;
      return parseOverrides(Object.entries(saved).map(([id, v]) => `${id}:${v}`).join(',')) ?? {};
    } catch {
      return {};
    }
  }
}
