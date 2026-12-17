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
  image: string;
  imageAlt: string;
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
    description:
      'Colorazione personalizzata su ricrescita o lunghezze complete, con nuance calibrate in armonia con incarnato e stile personale.',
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
    description:
      'Schiaritura a mano libera con radice naturale, luminosità graduata su lunghezze e punte e ricrescita morbida nel tempo.',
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
    description:
      'Schiariture a cartine con punti luce definiti e intensi anche vicino alla radice, studiati sulla caduta naturale del taglio.',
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
    description:
      'Tonalizzazione gloss luminosa per ravvivare i riflessi, neutralizzare toni indesiderati e donare setosità alla fibra.',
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
    description:
      'Ricostruzione molecolare dei ponti disolfuro che accompagna e protegge i capelli durante schiariture e servizi tecnici.',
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
    description:
      'Bagno di vitalità, morbidezza e luminosità ad azione anti-crespo per restituire corpo ed elasticità allo stelo.',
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
    description:
      'Idratazione intensa e ricostruzione profonda della fibra capillare per capelli provati da stress meccanici o termici.',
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
    description:
      'Rituale completo per capelli e cuoio capelluto nel sanctum lavatesta, per un profondo relax sensoriale e riequilibrio cutaneo.',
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
    description:
      'Disciplina duratura che elimina l’effetto crespo mantenendo inalterati struttura e movimento naturale del capello.',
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
    description:
      'Liscio naturale e setoso a lunga durata che dimezza i tempi di piega quotidiana rispettando la fibra.',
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
    description:
      'Taglio sartoriale personalizzato su lineamenti e struttura del capello, progettato per risultare facile da gestire a casa.',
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
    description:
      'Esecuzione combinata a forbice e macchinetta con finiture di precisione, in stile classico, moderno o sfumato.',
    priceDisplay: '€26,00',
    priceMin: 26,
    priceIsFrom: false,
    isQuote: false,
    durationDisplay: '30 minuti',
    durationMinutes: 30,
    image: MEDIA.nicolePortrait,
    imageAlt: 'Taglio sartoriale uomo nel salone di Nicole Vinti a Gallarate',
  },
  {
    id: 'piega',
    name: 'Piega',
    category: 'Taglio & Styling',
    description:
      'Piega liscia setosa oppure onde morbide e voluminose costruite per valorizzare taglio, luce e proporzioni del viso.',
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
    description:
      'Allungamento e infoltimento con ciocche fissate alla cheratina per un risultato impercettibile e sempre su consulenza dedicata.',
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
    description:
      'Infoltimento delicato per capelli sottili, fragili o diradati mediante polimero di origine naturale: "extension curative" su consulenza.',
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
    description:
      'Infoltimento della zona superiore della testa con struttura leggera integrata, personalizzata in lunghezza, colore e taglio.',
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
    description:
      'Consulenza dedicata, armonia con abito e lineamenti, prove incluse e tenuta duratura per tutto il giorno delle nozze.',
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
    description:
      'Raccolti sartoriali, intrecci, semiraccolti e onde strutturate per cerimonie, gala e invitate.',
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
    description:
      'Trucco personalizzato su incarnato, orario e stile dell’abito per eventi, cerimonie e servizio sposa.',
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
