export interface Package {
  id: string;
  name: string;
  tagline: string;
  description: string;
  features: string[];
  ctaText: string;
  accent?: 'cyan' | 'violet' | 'mint';
  highlighted?: boolean;
  badge?: string;
  /** Página propia del paquete. Sin ella, el botón lleva a Contacto. */
  link?: string;
}
