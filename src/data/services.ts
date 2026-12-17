import { MEDIA, mediaUrl } from './media';

export type ServiceCategory =
  | 'Colore & Luce'
  | 'Trattamenti & Hair SPA'
  | 'Taglio & Styling'
  | 'Extension & Infoltimento'
  | 'Eventi & Sposa';

export interface ServiceItem {
  id: string;
  name: string;
  category: ServiceCategory;
  description: string;
  priceDisplay: string;
  priceMin: number | null;
  priceIsFrom: boolean;
  isQuote: boolean;
  durationDisplay: string;
  durationMinutes: number | null;
  image?: string;
  imageAlt?: string;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  'Colore & Luce',
  'Trattamenti & Hair SPA',
  'Taglio & Styling',
  'Extension & Infoltimento',
  'Eventi & Sposa',
];

export const SERVICES: ServiceItem[] = [
  // COLORE & LUCE
  {
    id: 'colore',
    name: 'Colore',
    category: 'Colore & Luce',
    description: 'Nuance su misura per ricrescita o lunghezze, calibrate sull’incarnato.',
    priceDisplay: 'da €39,00',
    priceMin: 39,
    priceIsFrom: true,
    isQuote: false,
    durationDisplay: '1 ora',
    durationMinutes: 60,
    image: MEDIA.chiSono.risultati,
    imageAlt: 'Colorazione personalizzata intensa e luminosa realizzata da Nicole Vinti',
  },
  {
    id: 'shatush',
    name: 'Shatush',
    category: 'Colore & Luce',
    description: 'Schiaritura a mano libera, radice naturale e ricrescita morbida.',
    priceDisplay: 'da €100,00',
    priceMin: 100,
    priceIsFrom: true,
    isQuote: false,
    durationDisplay: '1 ora',
    durationMinutes: 60,
    image: MEDIA.chiSono.ascoltoConsulenza,
    imageAlt: 'Shatush biondo naturale a mano libera realizzato da Nicole Vinti',
  },
  {
    id: 'balayage',
    name: 'Balayage',
    category: 'Colore & Luce',
    description: 'Schiariture a cartine con punti luce definiti anche vicino alla radice.',
    priceDisplay: 'da €120,00',
    priceMin: 120,
    priceIsFrom: true,
    isQuote: false,
    durationDisplay: '1 ora e mezza',
    durationMinutes: 90,
    image: MEDIA.copertina,
    imageAlt: 'Balayage biondo luminoso con punti luce definiti nel salone di Gallarate',
  },
  {
    id: 'riflessante-shades',
    name: 'Riflessante Shades',
    category: 'Colore & Luce',
    description: 'Tonalizzazione gloss per riflessi vivi e fibra setosa.',
    priceDisplay: 'In salone',
    priceMin: null,
    priceIsFrom: false,
    isQuote: true,
    durationDisplay: '1 ora',
    durationMinutes: 60,
    image: MEDIA.chiSono.analisiFisionomica,
    imageAlt: 'Riflessante Shades gloss su castano luminoso Nicole Vinti',
  },

  // TRATTAMENTI & HAIR SPA
  {
    id: 'olaplex',
    name: 'Olaplex',
    category: 'Trattamenti & Hair SPA',
    description: 'Ricostruzione molecolare a protezione delle schiariture.',
    priceDisplay: 'da €30,00',
    priceMin: 30,
    priceIsFrom: true,
    isQuote: false,
    durationDisplay: '20 minuti',
    durationMinutes: 20,
    image: MEDIA.hairSpa,
    imageAlt: 'Rituale Olaplex nella zona Hair SPA di Nicole Vinti a Gallarate',
  },
  {
    id: 'gold-collagene',
    name: 'Trattamento Gold Collagene',
    category: 'Trattamenti & Hair SPA',
    description: 'Vitalità, morbidezza, luminosità e azione anti-crespo.',
    priceDisplay: 'da €50,00',
    priceMin: 50,
    priceIsFrom: true,
    isQuote: false,
    durationDisplay: '30 minuti',
    durationMinutes: 30,
    image: MEDIA.hairSpa,
    imageAlt: 'Trattamento Gold Collagene al lavatesta Hair SPA',
  },
  {
    id: 'immersive',
    name: 'Trattamento Immersive',
    category: 'Trattamenti & Hair SPA',
    description: 'Idratazione e ricostruzione profonda della fibra.',
    priceDisplay: 'da €50,00',
    priceMin: 50,
    priceIsFrom: true,
    isQuote: false,
    durationDisplay: '30 minuti',
    durationMinutes: 30,
    image: MEDIA.hairSpa,
    imageAlt: 'Trattamento Immersive rigenerante al lavatesta',
  },
  {
    id: 'hair-spa-abyssi',
    name: 'Trattamento Hair Spa Abyssi',
    category: 'Trattamenti & Hair SPA',
    description: 'Rituale sensoriale per capelli e cuoio capelluto al lavatesta.',
    priceDisplay: 'da €55,00',
    priceMin: 55,
    priceIsFrom: true,
    isQuote: false,
    durationDisplay: '55 minuti',
    durationMinutes: 55,
    image: MEDIA.hairSpa,
    imageAlt: 'Rituale olistico Hair Spa Abyssi al lavatesta Nicole Vinti',
  },
  {
    id: 'clode-anticrespo',
    name: 'Trattamento Clodè Anti-crespo',
    category: 'Trattamenti & Hair SPA',
    description: 'Disciplina anti-crespo senza modificare movimento naturale.',
    priceDisplay: 'da €180,00',
    priceMin: 180,
    priceIsFrom: true,
    isQuote: false,
    durationDisplay: '3 ore',
    durationMinutes: 180,
    image: MEDIA.chiSono.analisiFisionomica,
    imageAlt: 'Capelli disciplinati e lucidi dopo trattamento Clodè anti-crespo',
  },
  {
    id: 'clode-lisciante',
    name: 'Trattamento Lisciante Clode',
    category: 'Trattamenti & Hair SPA',
    description: 'Liscio naturale setoso con tempi di piega dimezzati.',
    priceDisplay: 'Su preventivo',
    priceMin: null,
    priceIsFrom: false,
    isQuote: true,
    durationDisplay: '3 ore',
    durationMinutes: 180,
    image: MEDIA.chiSono.analisiFisionomica,
    imageAlt: 'Capelli lisci setosi con trattamento lisciante Clode',
  },

  // TAGLIO & STYLING
  {
    id: 'taglio-donna',
    name: 'Taglio Donna',
    category: 'Taglio & Styling',
    description: 'Taglio su misura su lineamenti e struttura, facile a casa.',
    priceDisplay: '€45,00',
    priceMin: 45,
    priceIsFrom: false,
    isQuote: false,
    durationDisplay: '30 minuti',
    durationMinutes: 30,
    image: MEDIA.chiSono.analisiFisionomica,
    imageAlt: 'Consulenza fisionomica e taglio sartoriale donna con Nicole Vinti',
  },
  {
    id: 'taglio-uomo',
    name: 'Taglio Uomo',
    category: 'Taglio & Styling',
    description: 'Forbice e macchinetta, classico, moderno o sfumato.',
    priceDisplay: '€26,00',
    priceMin: 26,
    priceIsFrom: false,
    isQuote: false,
    durationDisplay: '30 minuti',
    durationMinutes: 30,
  },
  {
    id: 'piega',
    name: 'Piega',
    category: 'Taglio & Styling',
    description: 'Piega liscia setosa oppure onde morbide e voluminose.',
    priceDisplay: 'da €28,00',
    priceMin: 28,
    priceIsFrom: true,
    isQuote: false,
    durationDisplay: '1 ora',
    durationMinutes: 60,
    image: MEDIA.copertina,
    imageAlt: 'Piega a spazzola e onde morbide realizzate in salone',
  },

  // EXTENSION & INFOLTIMENTO
  {
    id: 'extension-cheratina',
    name: 'Extension Cheratina',
    category: 'Extension & Infoltimento',
    description: 'Allungamento e infoltimento impercettibile su consulenza dedicata.',
    priceDisplay: 'Su preventivo',
    priceMin: null,
    priceIsFrom: false,
    isQuote: true,
    durationDisplay: 'Durata variabile',
    durationMinutes: null,
    image: MEDIA.chiSono.risultati,
    imageAlt: 'Lunghezza e volume naturale con extension alla cheratina',
  },
  {
    id: 'extension-trimmer',
    name: 'Extension Trimmer',
    category: 'Extension & Infoltimento',
    description: 'Infoltimento naturale curativo per capelli sottili o fragili, su consulenza.',
    priceDisplay: 'Su preventivo',
    priceMin: null,
    priceIsFrom: false,
    isQuote: true,
    durationDisplay: 'Durata variabile',
    durationMinutes: null,
    image: MEDIA.chiSono.ascoltoConsulenza,
    imageAlt: 'Infoltimento naturale e delicato con sistema Extension Trimmer',
  },
  {
    id: 'microlinea',
    name: 'Microlinea',
    category: 'Extension & Infoltimento',
    description: 'Infoltimento leggero zona superiore su misura, su consulenza.',
    priceDisplay: 'Su preventivo',
    priceMin: null,
    priceIsFrom: false,
    isQuote: true,
    durationDisplay: 'Durata variabile',
    durationMinutes: null,
    image: MEDIA.chiSono.risultati,
    imageAlt: 'Soluzione Microlinea su misura per infoltimento naturale',
  },

  // EVENTI & SPOSA
  {
    id: 'acconciatura-sposa',
    name: 'Acconciatura Sposa',
    category: 'Eventi & Sposa',
    description: 'Consulenza, prove e tenuta duratura in armonia con l’abito.',
    priceDisplay: 'Su preventivo',
    priceMin: null,
    priceIsFrom: false,
    isQuote: true,
    durationDisplay: 'Durata variabile',
    durationMinutes: null,
    image: MEDIA.brides[0].src,
    imageAlt: MEDIA.brides[0].alt,
  },
  {
    id: 'acconciatura-eventi',
    name: 'Acconciatura Eventi',
    category: 'Eventi & Sposa',
    description: 'Raccolti, intrecci, semiraccolti e onde strutturate.',
    priceDisplay: 'da €50,00',
    priceMin: 50,
    priceIsFrom: true,
    isQuote: false,
    durationDisplay: '1 ora',
    durationMinutes: 60,
    image: mediaUrl('Galleria08.jpg'),
    imageAlt: 'Acconciatura elegante da cerimonia e invitate con onde laterali',
  },
  {
    id: 'maquillage',
    name: 'Maquillage',
    category: 'Eventi & Sposa',
    description: 'Trucco personalizzato per eventi e cerimonie.',
    priceDisplay: 'da €50,00',
    priceMin: 50,
    priceIsFrom: true,
    isQuote: false,
    durationDisplay: '1 ora',
    durationMinutes: 60,
    image: mediaUrl('Galleria11.jpg'),
    imageAlt: 'Maquillage luminoso per sposa e cerimonia realizzato da Nicole Vinti',
  },
];

export function formatDuration(minutes: number): string {
  if (minutes <= 0) return '0 min';
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m} minuti`;
  if (m === 0) return h === 1 ? '1 ora' : `${h} ore`;
  return `${h === 1 ? '1 ora' : `${h} ore`} e ${m} min`;
}
