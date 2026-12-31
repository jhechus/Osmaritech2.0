import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Analytics } from '../../core/analytics/analytics.service';
import { TrackDirective } from '../../core/analytics/track.directive';
import { CHUBOT } from '../../data/projects.data';
import { RecepcionDemoComponent } from '../../shared/components/recepcion-demo/recepcion-demo.component';
import { MOTION, useGsap } from '../../shared/motion';
import { IconComponent } from '../../shared/ui/icon.component';
import { SectionHeadingComponent } from '../../shared/ui/section-heading.component';

@Component({
  selector: 'app-home-page',
  imports: [RouterLink, IconComponent, SectionHeadingComponent, RecepcionDemoComponent, TrackDirective, ...MOTION],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.page.html',
  styleUrl: './home.page.scss',
})
export default class HomePage {
  readonly project = CHUBOT;
  /** Prueba A/B `inicio-boton`. */
  readonly ctaLabel = inject(Analytics).expose('inicio-boton') === 'cotiza' ? 'Cotiza sin costo' : 'Hablemos de tu negocio';

  private readonly words = ['Páginas web', 'Atención por WhatsApp', 'Landing pages', 'Sistemas a medida', 'Automatización', 'Mantenimiento'];
  readonly marquee = [...this.words, ...this.words, ...this.words, ...this.words];

  readonly bad = ['Información regada entre redes y mensajes', 'Mensajes que nadie contestó', 'Clientes que se van sin preguntar'];

  readonly solutions = [
    { title: 'Atender mejor por WhatsApp', text: 'Un asistente recibe a tus clientes y tu equipo contesta desde una sola bandeja.', link: '/recepcion', fragment: undefined },
    { title: 'Una página web', text: 'Clara, rápida y lista para celular, para que te encuentren y te escriban.', link: '/paquetes', fragment: undefined },
    { title: 'Un sistema a tu medida', text: 'Una herramienta hecha para cómo trabajas, en lugar de hojas y mensajes sueltos.', link: '/servicios', fragment: 'sistemas-web' },
  ];

  readonly steps = [
    { icon: 'search', title: 'Nos cuentas', text: 'Qué vendes, a quién y qué te está costando trabajo.' },
    { icon: 'layers', title: 'Te proponemos', text: 'Qué haríamos, cuánto cuesta y cuánto tarda.' },
    { icon: 'rocket', title: 'Lo construimos', text: 'Revisas los avances y se publica con tu aprobación.' },
  ];

  constructor() {
    useGsap(({ el, gsap, reduced }) => {
      if (reduced) return;

      // Entrada del hero: la demostración llega inclinada y se endereza.
      gsap.from('.hero-demo', { rotateX: 35, y: 120, opacity: 0, transformPerspective: 1400, transformOrigin: '50% 0%', duration: 1.6, ease: 'power4.out', delay: 0.25, clearProps: 'transform' });

      // El texto se queda atrás y se apaga con el scroll. En celular taparía la demostración, que se toca.
      if (matchMedia('(min-width: 901px)').matches) {
        gsap.to('.hero-copy', { yPercent: 25, opacity: 0.1, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: '+=550', scrub: true } });
      }

      // Marquesina que acelera y cambia de sentido con el scroll.
      const track = el.querySelector<HTMLElement>('.marquee-track');
      if (track) {
        const loop = gsap.to(track, { xPercent: -50, ease: 'none', duration: 30, repeat: -1 });
        const boost = gsap.utils.clamp(1, 6);
        gsap.timeline({
          scrollTrigger: {
            trigger: '.marquee',
            start: 'top bottom',
            end: 'bottom top',
            onUpdate: (self) => {
              const dir = self.direction;
              gsap.to(loop, {
                timeScale: dir * boost(1 + Math.abs(self.getVelocity()) / 500),
                duration: 0.2,
                overwrite: true,
                onComplete: () => void gsap.to(loop, { timeScale: dir, duration: 1.2 }),
              });
            },
          },
        });
      }

      // Problema: las tarjetas "malas" se tachan y la buena se enciende al hacer scroll.
      const strike = gsap.timeline({
        scrollTrigger: { trigger: '.problem-cards', start: 'top 70%', end: 'bottom 45%', scrub: 0.6 },
      });
      strike
        .to('.p-card.bad .line', { scaleX: 1, stagger: 0.4, duration: 0.6, ease: 'none' })
        .to('.p-card.bad', { opacity: 0.45, stagger: 0.4, duration: 0.6 }, 0.3)
        .fromTo('.p-card.good', { scale: 0.92, opacity: 0.3 }, { scale: 1, opacity: 1, duration: 0.8 }, '>-0.2');

      // Proyecto: el navegador entra en 3D, aparecen las etiquetas y luego se endereza con el scroll.
      gsap
        .timeline({ defaults: { ease: 'power4.out' }, scrollTrigger: { trigger: '.hero-visual', start: 'top 80%', once: true } })
        .from('.hero-visual', { y: 120, opacity: 0, duration: 1.4 }, 0)
        .from('.float-chip', { scale: 0, opacity: 0, stagger: 0.12, duration: 0.8, ease: 'back.out(2)' }, 0.5)
        .from('.badge', { rotate: -120, opacity: 0, duration: 1.2 }, 0.4);
      gsap.fromTo('.hero-shot', { rotateX: 16, rotateY: -20 }, { rotateX: 0, rotateY: 0, ease: 'none', scrollTrigger: { trigger: '.project', start: 'top 85%', end: 'bottom 60%', scrub: true } });

      // Pasos del proceso: la línea se llena con el scroll.
      gsap.fromTo('.steps-line span', { scaleX: 0 }, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { trigger: '.steps', start: 'top 75%', end: 'bottom 55%', scrub: true },
      });
    });
  }
}
