export const LOCAL_IMAGES_BASE = '/images/';
export const LOCAL_VIDEOS_BASE = '/videos/';

export const mediaUrl = (pathOrFilename: string): string => {
  const filename = pathOrFilename.split('/').pop() ?? pathOrFilename;
  return `${LOCAL_IMAGES_BASE}${filename}`;
};

export const videoUrl = (filename: string): string => `${LOCAL_VIDEOS_BASE}${filename}`;

export const MEDIA = {
  logoGoldSvg: mediaUrl('Logo_Oro_No-Scritta_Nicole_Vinti.svg'),
  nicolePortrait: mediaUrl('Nicole-Vinti_2.jpg'),
  hairSpa: mediaUrl('Beauty-Hair-SPA-Keratin-Treatment-Olaplex-e-Collagene.jpeg'),
  brides: [
    {
      src: mediaUrl('Nicole-Vinti-hair-stylist-matrimoni-gallarate.jpg'),
      alt: 'Acconciatura sposa elegante realizzata da Nicole Vinti a Gallarate',
    },
    {
      src: mediaUrl('Nicole-Vinti-parrucchiera-sposa-gallarate.jpg'),
      alt: 'Raccolto sposa luminoso con dettagli sartoriali firmato Nicole Vinti',
    },
    {
      src: mediaUrl('Nicole-Vinti-hair-stylist-sposa-gallarate.jpg'),
      alt: 'Acconciatura matrimonio con onde morbide e tenuta naturale',
    },
    {
      src: mediaUrl('Nicole-Vinti-parrucchiere-sposa-gallarate.jpg'),
      alt: 'Dettaglio acconciatura haute coiffure sposa studiata su abito e velo',
    },
  ],
  chiSono: {
    ascoltoConsulenza: mediaUrl('Ascolto2.jpg'),
    analisiFisionomica: mediaUrl('Ascolto.jpg'),
    risultati: mediaUrl('Risultati.jpg'),
    logos: [
      {
        name: 'Philipp Plein',
        src: mediaUrl('philipp-plein-seeklogo-1024x56.png'),
        alt: 'Logo Philipp Plein — collaborazione backstage alta moda',
      },
      {
        name: 'Costume National',
        src: mediaUrl('costume-national-seeklogo-1024x83.png'),
        alt: 'Logo Costume National — collaborazione backstage alta moda',
      },
      {
        name: 'Intercoiffure Mondial',
        src: mediaUrl('intercoiffure-logo-1.png'),
        alt: 'Logo Intercoiffure Mondial Parigi — membro selezionato',
      },
    ],
  },
  copertina: mediaUrl('Copertina.png'),
  videos: {
    heroDesktop: videoUrl('Hero-Sito-Web.mp4'),
    heroMobile: videoUrl('Hero-Mobile-Sito-Web.mp4'),
    nvCollection: videoUrl('2026-11-17_NV-collection.mp4'),
    sposaHauteCouture: videoUrl('Parrucchiera-Sposa-Haute-Couture.mp4'),
  },
  reels: {
    esperienzaSalone: 'y2Y3lPw_f9I',
    trattamentoCheratina: 't0lBVeYLll0',
    extensionInfoltimento: 'aL58uFT9WXk',
    acconciatura: 'AhPg8n2A4rY',
    sposaCouture: 'JRysIuv6ie4',
    percorsoSposa: 'Vzp7ll4Cqr4',
    galleria: [
      {
        id: 'EXzySkJ9cJg',
        title: 'Prima & Dopo',
        poster: mediaUrl('Ascolto.jpg'),
        posterAlt: 'Prima e dopo di taglio sartoriale e lucentezza Nicole Vinti',
        durationLabel: 'REEL',
      },
      {
        id: 'C2FnpLpNTq8',
        title: 'Il segreto di un risultato naturale: colore, taglio ed extension',
        poster: mediaUrl('Ascolto2.jpg'),
        posterAlt: 'Risultato naturale di colore, taglio ed extension a Gallarate',
        durationLabel: 'REEL',
      },
      {
        id: '7hVDVI9NfRI',
        title: 'Restyling Acconciatura',
        poster: mediaUrl('Copertina.png'),
        posterAlt: 'Restyling acconciatura e piega realizzato da Nicole Vinti',
        durationLabel: 'REEL',
      },
      {
        id: 'JsBFNAoenQw',
        title: 'Volevo il rosso di Sadie Sink… guardate il risultato!',
        poster: mediaUrl('Risultati.jpg'),
        posterAlt: 'Colore rosso rame luminoso ispirato a Sadie Sink realizzato da Nicole Vinti',
        durationLabel: 'REEL',
      },
    ],
  },
} as const;
