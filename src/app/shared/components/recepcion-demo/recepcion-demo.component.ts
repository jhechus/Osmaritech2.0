import { ChangeDetectionStrategy, Component, ElementRef, OnInit, afterRenderEffect, computed, input, signal, viewChild } from '@angular/core';

interface Msg {
  from: 'patient' | 'bot' | 'team';
  text: string;
}
interface Option {
  label: string;
  run: () => void;
}
type Kind = 'dental' | 'general';

/** Textos de cada versión: la de clínicas (/recepcion) y la general de la portada. */
const TEXT = {
  dental: {
    business: 'Clínica Dental Ejemplo',
    view: 'Así lo ve tu paciente',
    team: 'Ana, recepción',
    answer: 'Contestar como recepción',
    hint: 'Ejemplo con clínica, nombres y precios inventados.',
    hello: ['Hola, ¿tienen citas esta semana?', '¡Hola! Soy el asistente de la clínica. ¿En qué te ayudo?'],
    needs: ['Limpieza', 'Revisión', 'Ortodoncia'],
    booked: 'Listo. Recepción revisa la agenda y te confirma por aquí.',
    price: 'La valoración cuesta $350. El precio del tratamiento se da después de revisarte.',
    transfer: 'Te paso con recepción.',
  },
  general: {
    business: 'Negocio Ejemplo',
    view: 'Así lo ve tu cliente',
    team: 'Ana, de tu equipo',
    answer: 'Contestar como tu equipo',
    hint: 'Ejemplo con negocio, nombres y precios inventados.',
    hello: ['Hola, ¿me pueden atender esta semana?', '¡Hola! Soy el asistente del negocio. ¿En qué te ayudo?'],
    needs: ['Primera visita', 'Cotización', 'Seguimiento'],
    booked: 'Listo. El equipo revisa la agenda y te confirma por aquí.',
    price: 'La primera visita cuesta $350. Si necesitas algo especial, el equipo te cotiza.',
    transfer: 'Te paso con una persona del equipo.',
  },
} as const;

type Status = 'bot' | 'pending' | 'urgent' | 'done';

const STATUS_LABEL: Record<Status, string> = { bot: 'Con el asistente', pending: 'Por confirmar', urgent: 'Urgente', done: 'Atiende Ana' };

/** Demostración de Recepción al Día: se toca el chat del cliente y se ve qué recibe el equipo. Los datos son inventados. */
@Component({
  selector: 'app-recepcion-demo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="demo" role="group" aria-label="Demostración interactiva">
      <div class="phone">
        <p class="bar">{{ t().business }}<small>{{ t().view }}</small></p>
        <div class="chat" #chat role="log" aria-label="Conversación" tabindex="0">
          @for (m of messages(); track $index) {
            <p class="msg" [class.me]="m.from === 'patient'">
              @if (m.from !== 'patient') { <b>{{ m.from === 'bot' ? 'Asistente' : t().team }}</b> }
              {{ m.text }}
            </p>
          }
        </div>
        <div class="options">
          @for (o of options(); track o.label) {
            <button type="button" (click)="pick(o)">{{ o.label }}</button>
          } @empty {
            <button type="button" (click)="reset()">Empezar de nuevo</button>
          }
        </div>
      </div>

      <div class="inbox">
        <p class="title">Bandeja de tu equipo</p>
        <div class="conv on" aria-live="polite">
          <strong>Laura M.</strong><span class="tag" [attr.data-s]="status()">{{ label() }}</span>
          <span class="note">{{ note() || 'El asistente está atendiendo. Toca una respuesta en el chat.' }}</span>
        </div>
        <div class="conv extra"><strong>Jorge R.</strong><span class="tag" data-s="done">Atiende Ana</span><span class="note">¿Puedo mover mi cita al jueves?</span></div>
        <div class="conv extra"><strong>Sofía T.</strong><span class="tag" data-s="done">Atiende Luis</span><span class="note">Gracias, ahí nos vemos.</span></div>
        <button type="button" class="confirm" [disabled]="!waiting()" (click)="confirm()">{{ t().answer }}</button>
      </div>
    </div>
    <p class="hint">{{ t().hint }}</p>
  `,
  styles: `
    :host { display: block; container-type: inline-size; }
    .demo { display: grid; background: #f6f8fc; color: #101521; border-radius: 1.25rem; overflow: hidden; box-shadow: 0 40px 80px -30px rgb(0 0 0 / .8); }
    p { margin: 0; }
    .phone { display: flex; flex-direction: column; height: 28rem; background: #e6ebe9; }
    .bar { background: #0d4f4a; color: #fff; padding: .8rem 1.1rem; font-weight: 700; line-height: 1.35; }
    .bar small { display: block; font-weight: 400; font-size: .8rem; color: #d3ebe7; }
    .chat { flex: 1; min-height: 0; overflow-y: auto; padding: 1rem; display: flex; flex-direction: column; gap: .5rem; }
    .msg { max-width: 85%; padding: .55rem .8rem; border-radius: .75rem; background: #fff; font-size: .94rem; line-height: 1.45; flex-shrink: 0; }
    .msg.me { align-self: flex-end; background: #cdeec1; }
    .msg:not(.me) { align-self: flex-start; }
    .msg b { display: block; font-size: .8rem; color: #0d5d57; }
    .options { display: flex; flex-wrap: wrap; align-content: flex-start; gap: .5rem; padding: .75rem; min-height: 7.75rem; background: #fff; border-top: 1px solid #d3dbe6; }
    button { min-height: 2.75rem; padding: .4rem .95rem; border-radius: 999px; font-weight: 600; font-size: .9rem; cursor: pointer; }
    .options button { border: 1.5px solid #0d5d57; background: #fff; color: #0d4f4a; }
    .options button:hover { background: #e3f3f0; }
    button:focus-visible, .chat:focus-visible { outline-color: #0b4c70; }

    .inbox { padding: 1.25rem; display: flex; flex-direction: column; gap: .7rem; }
    .title { font-weight: 700; font-size: 1.05rem; }
    .conv { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: .3rem .75rem; padding: .8rem .95rem; border: 1px solid #d8deea; border-radius: .75rem; background: #fff; font-size: .92rem; line-height: 1.45; }
    .conv.on { border: 2px solid #0d6fa3; background: #eef8ff; }
    .conv.on .note { min-height: 4.1rem; }
    .note { grid-column: 1 / -1; color: #3d475e; white-space: pre-line; }
    .tag { align-self: start; padding: .15rem .65rem; border-radius: 999px; font-size: .8rem; font-weight: 700; background: #e8ecf4; color: #36405a; }
    .tag[data-s='pending'] { background: #ffe5a8; color: #5c3f00; }
    .tag[data-s='urgent'] { background: #ffd5cf; color: #8a1c0d; }
    .tag[data-s='done'] { background: #d6f1d0; color: #1d5316; }
    .confirm { align-self: flex-start; margin-top: auto; border: 0; background: #0b4c70; color: #fff; }
    .confirm:disabled { background: #d9dfe9; color: #566079; cursor: default; }
    .hint { margin-top: .75rem; font-size: .82rem; color: var(--ink-2); }

    /* En celular basta con la conversación activa. */
    .extra { display: none; }
    @container (min-width: 44rem) {
      .extra { display: grid; }
      .demo { grid-template-columns: minmax(0, 22rem) minmax(0, 1fr); }
      .phone { height: 33rem; }
      .inbox { padding: 1.5rem; }
    }
  `,
})
export class RecepcionDemoComponent implements OnInit {
  readonly kind = input<Kind>('dental');
  readonly t = computed(() => TEXT[this.kind()]);

  readonly messages = signal<Msg[]>([]);
  readonly options = signal<Option[]>([]);
  readonly status = signal<Status>('bot');
  readonly note = signal('');
  readonly waiting = signal(false);
  readonly label = computed(() => STATUS_LABEL[this.status()]);

  private reply = '';
  private readonly chat = viewChild.required<ElementRef<HTMLElement>>('chat');

  constructor() {
    // Baja el chat, no la página, cuando llega un mensaje.
    afterRenderEffect(() => {
      this.messages();
      const el = this.chat().nativeElement;
      el.scrollTop = el.scrollHeight;
    });
  }

  ngOnInit(): void {
    this.reset();
  }

  reset(): void {
    const [hello, greeting] = this.t().hello;
    this.messages.set([
      { from: 'patient', text: hello },
      { from: 'bot', text: greeting },
    ]);
    this.status.set('bot');
    this.note.set('');
    this.waiting.set(false);
    this.options.set([
      { label: 'Agendar cita', run: () => this.askNeed() },
      { label: 'Precios', run: () => this.prices() },
      { label: 'Horario', run: () => this.hours() },
      this.kind() === 'dental' ? { label: 'Tengo mucho dolor', run: () => this.urgent() } : { label: 'Hablar con alguien', run: () => this.person('Pidió hablar con una persona.') },
    ]);
  }

  pick(o: Option): void {
    this.add('patient', o.label);
    o.run();
  }

  confirm(): void {
    this.add('team', this.reply);
    this.status.set('done');
    this.waiting.set(false);
  }

  private add(from: Msg['from'], text: string): void {
    this.messages.update((m) => [...m, { from, text }]);
  }

  private handOff(note: string, reply: string, status: Status = 'pending'): void {
    this.options.set([]);
    this.note.set(note);
    this.reply = reply;
    this.status.set(status);
    this.waiting.set(true);
  }

  private askNeed(): void {
    this.add('bot', 'Claro. ¿Qué necesitas?');
    this.options.set(this.t().needs.map((need) => ({ label: need, run: () => this.askTime(need) })));
  }

  private askTime(need: string): void {
    this.add('bot', '¿Qué horario te acomoda?');
    this.options.set(
      ['Mañana temprano', 'Entre semana, tarde', 'Sábado'].map((time) => ({
        label: time,
        run: () => {
          this.add('bot', this.t().booked);
          this.handOff(`Quiere cita: ${need}\nHorario: ${time}`, 'Hola, Laura. Soy Ana. Ya revisé la agenda y sí tenemos espacio. ¿Te lo aparto?');
        },
      })),
    );
  }

  private prices(): void {
    this.add('bot', this.t().price);
    this.options.set([
      { label: 'Agendar cita', run: () => this.askNeed() },
      { label: 'Hablar con una persona', run: () => this.person('Preguntó precios y pidió hablar con una persona.') },
    ]);
  }

  private person(note: string): void {
    this.add('bot', this.t().transfer);
    this.handOff(note, 'Hola, Laura. Soy Ana, ¿en qué te ayudo?');
  }

  private hours(): void {
    this.add('bot', 'Lunes a viernes de 10 a 19 h y sábado de 10 a 14 h.');
    this.options.set([
      { label: 'Agendar cita', run: () => this.askNeed() },
      { label: 'Precios', run: () => this.prices() },
    ]);
  }

  private urgent(): void {
    this.add('bot', 'Le aviso ahora mismo a recepción. Si tienes dificultad para respirar o un sangrado que no para, llama al 911.');
    this.handOff('Dice que tiene mucho dolor. Contestar primero.', 'Hola, Laura. Soy Ana. ¿Puedes venir hoy a las 5?', 'urgent');
  }
}
