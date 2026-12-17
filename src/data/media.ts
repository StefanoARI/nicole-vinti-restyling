export const LOCAL_IMAGES_BASE = '/images/';

export const mediaUrl = (pathOrFilename: string): string => {
  const filename = pathOrFilename.split('/').pop() ?? pathOrFilename;
  return `${LOCAL_IMAGES_BASE}${filename}`;
};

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
} as const;
