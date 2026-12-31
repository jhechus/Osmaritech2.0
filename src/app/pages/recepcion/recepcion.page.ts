import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { Analytics } from '../../core/analytics/analytics.service';
import { TrackDirective } from '../../core/analytics/track.directive';
import { RECEPCION, waLink } from '../../data/recepcion.data';
import { WHATSAPP } from '../../layout/nav';
import { RecepcionDemoComponent } from '../../shared/components/recepcion-demo/recepcion-demo.component';
import { MOTION } from '../../shared/motion';
import { NextPageComponent } from '../../shared/ui/cta-banner.component';
import { IconComponent } from '../../shared/ui/icon.component';
import { SectionHeadingComponent } from '../../shared/ui/section-heading.component';

@Component({
  selector: 'app-recepcion-page',
  imports: [IconComponent, SectionHeadingComponent, NextPageComponent, RecepcionDemoComponent, TrackDirective, ...MOTION],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="container page-hero">
      <p class="eyebrow" appReveal="left"><span class="idx">◆</span>Recepción al Día</p>
      <h1 class="display" appSplitWords>Que ningún cliente se quede esperando <em>en tu WhatsApp.</em></h1>
      <p class="lead" appReveal [revealDelay]="0.3">Un asistente recibe el mensaje y pregunta lo básico. Tu equipo lo ve en una sola bandeja y le da seguimiento.</p>
      <a class="btn" [href]="r.demoLink" target="_blank" rel="noopener" appReveal [revealDelay]="0.4" track="contacto-whatsapp" [trackData]="{ origen: 'recepcion-inicio' }"><app-icon name="whatsapp" [size]="18" /> {{ ctaLabel }}</a>
    </header>

    <div class="container"><app-recepcion-demo /></div>

    <section class="section container">
      <app-section-heading index="01" eyebrow="Qué incluye">Lo que hoy se pierde en un celular, <em>ordenado para todos.</em></app-section-heading>
      <div class="grid three" appReveal="up" [revealStagger]="0.08">
        @for (i of r.includes; track i.title) {
          <article class="item card" data-reveal-item>
            <span class="i"><app-icon [name]="i.icon" [size]="24" /></span>
            <h3 class="display">{{ i.title }}</h3>
            <p>{{ i.description }}</p>
          </article>
        }
      </div>
    </section>

    <section class="section container">
      <app-section-heading index="02" eyebrow="Cómo empieza" lead="El tiempo puede variar por la verificación de Meta, que no depende de nosotros.">Funcionando en unas <em>tres semanas.</em></app-section-heading>
      <ol class="steps" appReveal [revealStagger]="0.1">
        @for (s of r.steps; track s.title) {
          <li data-reveal-item><h3 class="display">{{ s.title }}</h3><p>{{ s.description }}</p></li>
        }
      </ol>
    </section>

    <section class="section container" id="precio">
      <app-section-heading index="03" eyebrow="Precio">Precio de arranque para los <em>primeros 3 negocios.</em></app-section-heading>
      <div class="prices" appReveal="up" [revealStagger]="0.12">
        <article class="price card hl" data-reveal-item>
          <h3>Programa piloto</h3>
          <p class="n display">{{ r.pilot.price }} <small>MXN al mes</small></p>
          <p>{{ r.pilot.detail }}</p>
          <ul>
            @for (p of r.pilot.points; track p) { <li><app-icon name="check" [size]="16" /> {{ p }}</li> }
          </ul>
          <a class="btn" [href]="r.demoLink" target="_blank" rel="noopener" track="contacto-whatsapp" [trackData]="{ origen: 'recepcion-precio' }">Quiero ser negocio piloto <app-icon name="arrow" [size]="16" /></a>
        </article>
        <article class="price card" data-reveal-item>
          <h3>Precio normal</h3>
          <p class="n display">{{ r.regular.price }} <small>MXN al mes</small></p>
          <p>{{ r.regular.detail }}</p>
          <ul>
            @for (p of r.regular.points; track p) { <li><app-icon name="check" [size]="16" /> {{ p }}</li> }
          </ul>
        </article>
      </div>
    </section>

    <section class="section container">
      <app-section-heading index="04" eyebrow="Preguntas frecuentes">Antes de <em>decidir.</em></app-section-heading>
      <div class="faqs">
        @for (f of r.faqs; track f.question; let first = $first) {
          <details [open]="first"><summary>{{ f.question }}</summary><p>{{ f.answer }}</p></details>
        }
      </div>
    </section>

    <section class="section container contact" id="contacto-negocio">
      <app-section-heading index="05" eyebrow="Contacto" lead="Se abre WhatsApp con el mensaje escrito y tú decides si lo envías. Esta página no guarda lo que escribes.">Cuéntanos cómo <em>contestan hoy.</em></app-section-heading>
      <form class="card" data-privado (submit)="$event.preventDefault()">
        <label for="negocio">Nombre de tu negocio<input id="negocio" autocomplete="organization" [value]="business()" (input)="business.set($any($event.target).value)" /></label>
        <label for="personas">¿Cuántas personas contestan?
          <select id="personas" (change)="people.set($any($event.target).value)">
            @for (o of peopleOptions; track o) { <option [selected]="o === people()">{{ o }}</option> }
          </select>
        </label>
        <label for="problema">¿Qué les cuesta más?
          <select id="problema" (change)="problem.set($any($event.target).value)">
            @for (o of problemOptions; track o) { <option [selected]="o === problem()">{{ o }}</option> }
          </select>
        </label>
        <a class="btn" [href]="link()" target="_blank" rel="noopener" track="contacto-whatsapp" [trackData]="{ origen: 'recepcion-formulario' }"><app-icon name="whatsapp" [size]="18" /> Abrir WhatsApp con mi mensaje</a>
        <p class="small">O escribe directo al {{ wa.number }}. Servicio independiente, sin afiliación con WhatsApp ni Meta.</p>
      </form>
    </section>

    <div class="container"><app-next-page title="Paquetes" link="/paquetes" /></div>
  `,
  styles: `
    .page-hero { padding: clamp(8rem, 14vw, 10rem) 0 clamp(2.5rem, 5vw, 4rem); }
    .page-hero > * { max-width: 56rem; }
    h1 { font-size: clamp(2.6rem, 6.5vw, 5.4rem); margin: 1.25rem 0 1.5rem; }
    .lead { max-width: 40rem; margin-bottom: 1.75rem; }
    h3 { font-size: 1.75rem; }
    .item p, .steps p, .price p, details p { color: var(--ink-2); }

    .three { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1.25rem; }
    .item { padding: 2rem; display: grid; gap: .9rem; align-content: start; }
    .i { width: 3.25rem; aspect-ratio: 1; border-radius: 1rem; display: grid; place-items: center; background: rgb(var(--accent-rgb) / .1); color: var(--accent); }

    .steps { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 2rem; }
    .steps li { border-top: 1px solid var(--accent); padding-top: 1.25rem; display: grid; gap: .75rem; align-content: start; }

    .prices { display: grid; grid-template-columns: 1.3fr 1fr; gap: 1.5rem; }
    .price { padding: clamp(1.5rem, 3.5vw, 2.75rem); display: flex; flex-direction: column; align-items: flex-start; }
    .price.hl { border-color: rgb(var(--accent-rgb) / .55); background: linear-gradient(180deg, rgb(var(--accent-rgb) / .13), var(--bg-2) 70%); }
    .price h3 { font-size: 1.1rem; font-weight: 600; }
    .price .n { font-size: clamp(3.2rem, 7vw, 5rem); color: var(--ink); margin: 1rem 0 .5rem; }
    .price .n small { font: 600 1rem/1 var(--font-body); letter-spacing: 0; }
    ul { list-style: none; margin: 1.25rem 0 1.75rem; padding: 0; display: grid; gap: .65rem; color: var(--ink-2); }
    ul li { display: flex; gap: .6rem; align-items: flex-start; }
    ul app-icon { color: var(--accent); margin-top: .3rem; }

    .faqs { max-width: 56rem; border-top: 1px solid var(--line); }
    details { border-bottom: 1px solid var(--line); }
    summary { cursor: pointer; padding: 1.3rem 0; font-size: clamp(1.05rem, 2vw, 1.3rem); }
    summary:hover { color: var(--accent); }
    details p { padding-bottom: 1.5rem; max-width: 46rem; }

    .contact { display: grid; grid-template-columns: 1fr 1fr; gap: 2rem 4rem; align-items: start; }
    form { padding: clamp(1.5rem, 3vw, 2.25rem); display: grid; gap: 1.2rem; }
    label { display: grid; gap: .5rem; font-weight: 600; }
    input, select { width: 100%; min-height: 3.1rem; padding: .7rem .95rem; border-radius: .8rem; border: 1px solid #58627a; background: var(--bg); color: var(--ink); font-weight: 400; }
    form .btn { justify-content: center; line-height: 1.3; }
    .small { font-size: .85rem; color: var(--ink-2); }

    @media (max-width: 1000px) { .three, .steps { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
    @media (max-width: 860px) { .prices, .contact { grid-template-columns: minmax(0, 1fr); } }
    @media (max-width: 600px) { .three, .steps { grid-template-columns: minmax(0, 1fr); } }
  `,
})
export default class RecepcionPage {
  readonly r = RECEPCION;
  /** Prueba A/B `recepcion-boton`. */
  readonly ctaLabel = inject(Analytics).expose('recepcion-boton') === 'mi-negocio' ? 'Verlo con mi negocio' : 'Pedir una demostración';
  readonly wa = WHATSAPP;
  readonly peopleOptions = ['Solo yo', '2 o 3', '4 o más'];
  readonly problemOptions = ['Contestar rápido', 'Saber quién atendió a quién', 'Dar seguimiento a quien no compró', 'Contestar fuera de horario'];

  readonly business = signal('');
  readonly people = signal('2 o 3');
  readonly problem = signal(this.problemOptions[0]);
  readonly link = computed(() => {
    const name = this.business().trim();
    return waLink(
      `Hola, vi Recepción al Día. ${name ? `Mi negocio es ${name}. ` : ''}Contestan: ${this.people()}. Lo que más nos cuesta: ${this.problem().toLowerCase()}. ¿Me muestras cómo funciona?`,
    );
  });
}
