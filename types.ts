
export type Language = 'en' | 'hi';
export type Theme = 'light' | 'dark';

export interface ContentStrings {
  nav: {
    services: string;
    about: string;
    showcase: string;
    testimonials: string;
    book: string;
    langLabel: string;
  };
  hero: {
    headline: string;
    subheadline: string;
    cta: string;
    ctaSecondary: string;
    isoCert: string;
    ratingText: string;
  };
  trust: {
    experience: string;
    experienceText: string;
    patients: string;
    patientsText: string;
    tech: string;
    techText: string;
  };
  doctor: {
    title: string;
    name: string;
    qual: string;
    bio: string;
    expertiseLabel: string;
    expertiseValue: string;
    recognitionLabel: string;
    recognitionValue: string;
    btn: string;
  };
  services: {
    title: string;
    subtitle: string;
    items: Array<{
      title: string;
      description: string;
      cta: string;
    }>;
  };
  showcase: {
    title: string;
    subtitle: string;
    hygiene: string;
    tech: string;
  };
  appointment: {
    title: string;
    subtitle: string;
    call: string;
    whatsapp: string;
    online: string;
    emergency: string;
  };
  footer: {
    address: string;
    hours: string;
    rights: string;
    quickLinks: string;
    contactUs: string;
    location: string;
  };
}
