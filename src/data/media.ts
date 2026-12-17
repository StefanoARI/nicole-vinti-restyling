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
    reelNicoleVinti: videoUrl('Reel_Nicole_Vinti.mp4'),
    nicoleAlLavoro: videoUrl('Nicole_al_lavoro.mp4'),
    nicoleConsulenza: videoUrl('Nicole_Consulenza.mp4'),
    trattamentoCheratina: videoUrl('Trattamento_cheratina.mp4'),
    extensionGallarate: videoUrl('Extension_Gallarate.mp4'),
    reelExtension: videoUrl('Reel_Extension.mp4'),
    acconciatura: videoUrl('Nicole_Vinti_Acconciatura.mp4'),
    percorsoSposa: videoUrl('Percorso_Sposa.mp4'),
    sposaHauteCouture: videoUrl('Parrucchiera-Sposa-Haute-Couture.mp4'),
    nvCollection: videoUrl('2026-11-17_NV-collection.mp4'),
    daMoraABionda: videoUrl('Da_mora_a_bionda.mp4'),
    cambioLook1: videoUrl('Cambio_Look_1.mp4'),
    cambioLook2: videoUrl('Cambio_Look_2.mp4'),
    rossoSadieSink: videoUrl('Rosso_Sadie_Sink.mp4'),
  },
  reels: {
    galleria: [
      {
        id: 'cambio-look-1',
        title: 'Cambio Look — Onde Bionde & Luminosità',
        videoSrc: videoUrl('Cambio_Look_1.mp4'),
        poster: mediaUrl('Copertina.png'),
        posterAlt: 'Cambio look biondo luminoso realizzato nel salone Nicole Vinti',
        durationLabel: '00:15',
      },
      {
        id: 'cambio-look-2',
        title: 'Before & After — Taglio & Shatush',
        videoSrc: videoUrl('Cambio_Look_2.mp4'),
        poster: mediaUrl('Ascolto2.jpg'),
        posterAlt: 'Prima e dopo shatush e onde morbide Nicole Vinti',
        durationLabel: '00:17',
      },
      {
        id: 'da-mora-a-bionda',
        title: 'Da Mora a Bionda — Trasformazione Colore',
        videoSrc: videoUrl('Da_mora_a_bionda.mp4'),
        poster: mediaUrl('Ascolto.jpg'),
        posterAlt: 'Trasformazione colore da mora a bionda a Gallarate',
        durationLabel: '00:06',
      },
      {
        id: 'rosso-sadie-sink',
        title: 'Il Rosso Rame — Effetto Sadie Sink',
        videoSrc: videoUrl('Rosso_Sadie_Sink.mp4'),
        poster: mediaUrl('Risultati.jpg'),
        posterAlt: 'Colore rosso rame luminoso realizzato da Nicole Vinti',
        durationLabel: '00:20',
      },
    ],
  },
} as const;
