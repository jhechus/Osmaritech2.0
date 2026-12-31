import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CHUBOT } from '../../data/projects.data';
import { RecepcionDemoComponent } from '../../shared/components/recepcion-demo/recepcion-demo.component';
import { MOTION, useGsap } from '../../shared/motion';
import { IconComponent } from '../../shared/ui/icon.component';

@Component({
  selector: 'app-home-page',
  imports: [RouterLink, IconComponent, RecepcionDemoComponent, ...MOTION],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.page.html',
  styleUrl: './home.page.scss',
})
export default class HomePage {
  readonly project = CHUBOT;

  readonly solutions = [
    { icon: 'whatsapp', title: 'Atender mejor por WhatsApp', text: 'Un asistente recibe a tus clientes y tu equipo contesta desde una sola bandeja. Empezamos con clínicas dentales.', cta: 'Conocer Recepción al Día', link: '/recepcion', fragment: undefined },
    { icon: 'layout', title: 'Una página web', text: 'Clara, rápida y lista para celular, para que te encuentren y te escriban.', cta: 'Ver paquetes', link: '/paquetes', fragment: undefined },
    { icon: 'layers', title: 'Un sistema a tu medida', text: 'Una herramienta hecha para cómo trabajas, en lugar de hojas y mensajes sueltos.', cta: 'Ver sistemas', link: '/servicios', fragment: 'sistemas-web' },
  ];

  readonly steps = [
    { title: 'Nos cuentas', text: 'Qué vendes, a quién y qué te está costando trabajo.' },
    { title: 'Te proponemos', text: 'Qué haríamos, cuánto cuesta y cuánto tarda.' },
    { title: 'Lo construimos', text: 'Revisas los avances y se publica con tu aprobación.' },
  ];

  constructor() {
    useGsap(({ gsap, reduced }) => {
      if (reduced) return;
      gsap.from('.hero-demo', { y: 80, opacity: 0, duration: 1.2, ease: 'power4.out', delay: 0.3 });
    });
  }
}
