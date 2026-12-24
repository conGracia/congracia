// Datos de los artistas de ConGracia. Para cambiar la web, se edita este archivo.
const FOTOS = '/fotos/';

const CATEGORIAS = ['Entretenimiento', 'Influencer', 'Arte Visual', 'Música'];

const ARTISTAS = [
  {
    nombre: 'David Vargas',
    categoria: 'Entretenimiento',
    pais: 'España',
    bio: "Un buen evento necesita a alguien que lo lleve. David Vargas es presentador y cómico en Madrid. Se ha curtido en el escenario con tres shows de comedia propios, y sabe leer al público, mantener el ritmo y resolver imprevistos.\n\nHa llevado ese oficio al mundo de la empresa con Feuvert. Presenta eventos corporativos, galas y celebraciones y, si quieres cerrar con risas, añade un monólogo de 30 minutos. Disponible en Madrid y en toda España.",
    fotos: ['1776887582312-lakzpo4dfrs.jpg', '1779351636931-05iuv5piwtln.jpg', '1779351765728-9oa9kkcbwn5.jpg'],
    ig: '@rieconda', igShow: true,
    tarifa: 'A consultar',
  },
  {
    nombre: 'Maria Varea',
    categoria: 'Influencer',
    pais: 'España',
    bio: 'Creadora de contenido lifestyle con una sensibilidad estética marcada y una mirada visual cuidada.\n\nColabora con marcas en campañas y creación de contenido, desarrollando piezas que se integran de forma natural en el entorno digital. Su trabajo se centra en cuidar la imagen, la coherencia visual y cada detalle, dando forma a contenido actual y alineado con el estilo de cada proyecto.\n\nUn perfil que aporta una estética definida y una forma de comunicar visualmente clara y reconocible.',
    fotos: ['1776186556039-ke6mu564odq.jpeg', '1776186562339-ex5y5t6o2o7.jpeg'],
    ig: '@mariavarea', igShow: true,
    tarifa: 'A consultar',
  },
  {
    nombre: 'Andrea Rascal',
    categoria: 'Arte Visual',
    pais: 'España',
    bio: 'Artista pictórica afincada en Granada, con más de diez años de trayectoria. Su obra se sitúa en un territorio híbrido entre lo figurativo y lo abstracto, desarrollando un lenguaje visual en constante transformación.\n\nSu práctica parte de lo intuitivo y lo primitivo como vías para canalizar lo emocional, dando lugar a piezas donde lo personal y lo colectivo se entrelazan. A través del gesto y la materia, construye imágenes abiertas que invitan a una experiencia directa y sensorial.\n\nLa pintura se convierte así en un espacio de búsqueda, donde identidad y expresión se tensionan y reformulan continuamente.',
    fotos: ['1777394487291-dkraptokhkj.jpeg', '1777394492380-083bnkgujdj9.jpeg', '1777394497000-lia0l9h3lpg.jpeg', '1777398635379-90szj5k6m2l.jpeg'],
    ig: '@andrearascal', igShow: true,
    tarifa: 'A consultar',
  },
  {
    nombre: 'SCVR',
    categoria: 'Música',
    pais: 'España',
    bio: 'SCVR es un artista urbano de Madrid. En septiembre de 2026 publicó «Desde el Cuarto de Tejares», un EP de 9 temas y 22 minutos, grabado donde todo empezó y con el reguetón de siempre.\n\nSu música nace de lo que vive y lo que siente, y conecta de forma natural con su generación. Ya puedes escucharlo en las plataformas, y ahora quiere llevarlo al directo.',
    fotos: ['scvr-1.jpeg', '1775750131211-elqaaui1jn4.jpg', '1775750135709-r2g1so0svx9.jpg'],
    ig: '@akascvr', igShow: true,
    spotifyUrl: 'https://open.spotify.com/intl-es/artist/4DuXdUXkRz6vrrMKnnfqTM?si=thBsLgl9RsyHv-bdH9QXpA',
    youtubeUrl: 'https://www.youtube.com/channel/UCaHx5sI00ike6F5WSnNdMaw',
    tarifa: 'A consultar',
  },
].map(a => {
  const fotos = a.fotos.map(f => FOTOS + f);
  return { ...a, fotos, foto: fotos[0], foto2: fotos[1], foto3: fotos[2] };
});
