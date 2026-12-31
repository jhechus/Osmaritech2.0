import { Directive, inject, input } from '@angular/core';
import { Analytics, EventData } from './analytics.service';

/**
 * Registra un clic como evento en Umami:
 * `<a track="contacto-whatsapp" [trackData]="{ origen: 'pie' }">`.
 * Usa nombres en kebab-case que digan qué quiso hacer la persona.
 */
@Directive({
  selector: '[track]',
  host: { '(click)': 'onClick()' },
})
export class TrackDirective {
  private readonly analytics = inject(Analytics);
  readonly track = input.required<string>();
  readonly trackData = input<EventData>({});

  protected onClick(): void {
    this.analytics.track(this.track(), this.trackData());
  }
}
