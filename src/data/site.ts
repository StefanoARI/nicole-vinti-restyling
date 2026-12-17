export interface NavRoute {
  path: string;
  label: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
}

export const NAV_ROUTES: NavRoute[] = [
  {
    path: '/',
    label: 'Home',
    title: 'Home',
    seoTitle: 'Nicole Vinti, parrucchiere a Gallarate e consulente immagine',
    seoDescription:
      'Nicole Vinti Hair Stylist & Consulente d’Immagine a Gallarate: taglio sartoriale donna, effetti luce, rituali Hair SPA, sposa e boutique NV Collection.',
  },
  {
    path: '/chi-sono',
    label: 'Chi Sono',
    title: 'Chi Sono',
    seoTitle: 'Chi Sono: Nicole Vinti | Hair Stylist e Consulente Immagine',
    seoDescription:
      'Oltre 35 anni di alta moda tra Milano, Parigi e Gallarate. Scopri la storia, il palmarès internazionale e il Metodo Vinti.',
  },
  {
    path: '/servizi',
    label: 'Servizi',
    title: 'Servizi',
    seoTitle: 'Servizi Parrucchiere Gallarate | Nicole Vinti Hair SPA',
    seoDescription:
      'Listino completo di colore, shatush, balayage, rituali Hair SPA, Olaplex, collagene, taglio donna e uomo, extension e acconciature a Gallarate.',
  },
  {
    path: '/matrimoni',
    label: 'Matrimoni',
    title: 'Matrimoni',
    seoTitle: 'Parrucchiera Sposa Gallarate e Acconciature | Nicole Vinti',
    seoDescription:
      'Acconciature matrimonio su misura e trucco sposa a Gallarate e Milano: prove dedicate, preparazione Hair SPA e assistenza il giorno del sì.',
  },
  {
    path: '/abbigliamento',
    label: 'Abbigliamento',
    title: 'Abbigliamento',
    seoTitle: 'Boutique Abbigliamento Sartoriale Gallarate | Nicole Vinti',
    seoDescription:
      'NV Collection nel concept store di Gallarate: abiti sartoriali donna in edizione limitata con prova privata e consulenza d’immagine.',
  },
  {
    path: '/galleria',
    label: 'Galleria',
    title: 'Galleria',
    seoTitle: 'Galleria - Nicole Vinti',
    seoDescription:
      'Portfolio fotografico di Nicole Vinti: acconciature sposa, tagli, colore, prima e dopo e lookbook NV Collection.',
  },
  {
    path: '/contatti',
    label: 'Contatti',
    title: 'Contatti',
    seoTitle: 'Contatti - Nicole Vinti',
    seoDescription:
      'Salone Nicole Vinti a Gallarate, Via E. Ferrario 24: orari, telefono +39 0331 777 600 e modulo per richieste e appuntamenti.',
  },
];

export const SITE_INFO = {
  brandName: 'Nicole Vinti',
  subtitle: 'HAIRSTYLIST & CONCEPT',
  tagline: 'Il piacere di piacersi',
  phoneDisplay: '+39 0331 777 600',
  phoneHref: 'tel:+390331777600',
  address: 'Via E. Ferrario, 24, 21013 Gallarate (VA)',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Via+E.+Ferrario+24,+21013+Gallarate+VA',
  hours: [
    { day: 'Martedì', hours: '09:00 – 18:00' },
    { day: 'Mercoledì', hours: '12:00 – 21:00' },
    { day: 'Giovedì', hours: '09:00 – 18:00' },
    { day: 'Venerdì', hours: '09:00 – 19:00' },
    { day: 'Sabato', hours: '08:00 – 18:00' },
    { day: 'Domenica & Lunedì', hours: 'Chiuso / Privé Sposa' },
  ],
  socials: [
    {
      handle: '@nicole.vinti_official',
      label: 'Salone & Consulenza',
      url: 'https://www.instagram.com/nicole.vinti_official/',
    },
    {
      handle: '@nicole_vinti_bridalhairstylist',
      label: 'Bridal Hairstylist',
      url: 'https://www.instagram.com/nicole_vinti_bridalhairstylist/',
    },
    {
      handle: '@nvfashioncollection',
      label: 'NV Collection',
      url: 'https://www.instagram.com/nvfashioncollection/',
    },
  ],
  legal: {
    company: 'Vinkap S.r.l.',
    address: 'Via E. Ferrario, 24, 21013 Gallarate (VA)',
    rea: 'VA - 275323',
    pec: 'vinkapsrl@legalmail.it',
    capital: '€ 15.000,00',
  },
  marqueeText:
    'Nicole Vinti ✦ Consulenza d’Immagine ✦ Il piacere di piacersi ✦ Salone Emotion Gallarate ✦ Extension Professionali ✦',
} as const;
