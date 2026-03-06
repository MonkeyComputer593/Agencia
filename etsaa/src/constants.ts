import { Tour, NavLink } from './types';

export const NAV_LINKS: NavLink[] = [
  { label: 'Tours', href: '#tours' },
  { label: 'Nosotros', href: '#about' },
  { label: 'FAQ', href: '#faq' },
];

export const TOURS: Tour[] = [
  {
    id: '1',
    title: "Amazonía Ecuador – Experiencia Auténtica con Comunidad Achuar",
    seoTitle: "Tour Amazonía Ecuador – Experiencia Auténtica con la Comunidad Achuar",
    metaDescription: "Explora la Amazonía ecuatoriana con la comunidad Achuar. Naturaleza, cultura ancestral y biodiversidad en una experiencia única en la selva.",
    description: "Este tour te lleva al corazón de la Amazonía ecuatoriana para vivir una experiencia auténtica con la comunidad Achuar. Descubre la biodiversidad de la selva tropical, aprende sobre las tradiciones ancestrales y explora ríos y senderos rodeados de naturaleza.",
    region: 'Amazonía',
    duration: '5 Días / 4 Noches',
    priceInternacional: '$1,450',
    priceNacional: '$1,160',
    image: '/assets/exclusive-amazon.jpeg',
    includes: ['Alojamiento en eco-lodge', 'Guía naturalista profesional', 'Todas las comidas', 'Transporte fluvial', 'Excursiones mencionadas'],
    excludes: ['Vuelos internacionales', 'Gastos personales', 'Seguro de viaje', 'Propinas'],
    itinerary: [
      'Día 1 – Llegada a la Amazonía: Traslado en canoa hasta el eco-lodge y bienvenida.',
      'Día 2 – Exploración de la Selva: Caminata por el bosque tropical.',
      'Día 3 – Experiencia Cultural Achuar: Visita a comunidad Achuar.',
      'Día 4 – Navegación por el Río: Excursión en canoa.',
      'Día 5 – Regreso: Caminata y retorno a la ciudad.'
    ],
    activities: ['Caminatas en selva', 'Experiencia cultural', 'Navegación fluvial', 'Observación de fauna']
  },
  {
    id: '2',
    title: "Expedición Cultural Achuar – 8 Días",
    seoTitle: "Expedición Cultural Achuar – Tour Amazónico de 8 Días",
    metaDescription: "Descubre la cultura Achuar y la selva amazónica del Ecuador en una expedición única llena de naturaleza y tradiciones ancestrales.",
    description: "Una expedición completa para conocer la cultura del pueblo Achuar y explorar uno de los territorios más remotos de la Amazonía ecuatoriana.",
    region: 'Amazonía',
    duration: '8 Días / 7 Noches',
    priceInternacional: '$2,890',
    priceNacional: '$2,310',
    image: '/assets/cultural-achuar.jpeg',
    includes: ['Alojamiento', 'Alimentación completa', 'Guía especializado', 'Excursiones en la selva', 'Transporte fluvial'],
    excludes: ['Vuelos', 'Gastos personales', 'Seguro de viaje', 'Propinas'],
    itinerary: [
      'Día 1 – Llegada a la Amazonía',
      'Día 2 – Caminata por la selva',
      'Día 3 – Visita a comunidad Achuar',
      'Día 4 – Navegación por ríos amazónicos',
      'Día 5 – Exploración profunda de la selva',
      'Día 6 – Actividades culturales',
      'Día 7 – Observación de fauna y caminata nocturna',
      'Día 8 – Regreso'
    ],
    activities: ['Caminatas en selva', 'Experiencia cultural', 'Navegación fluvial', 'Observación de fauna']
  },
  {
    id: '3',
    title: "Aventura Amazónica – 3 Días",
    seoTitle: "Aventura Amazónica Ecuador – Experiencia de 3 Días en la Selva",
    metaDescription: "Vive una aventura corta en la Amazonía ecuatoriana explorando ríos, senderos y la increíble biodiversidad del bosque tropical.",
    description: "Un tour ideal para viajeros con poco tiempo que desean experimentar la magia de la Amazonía ecuatoriana.",
    region: 'Amazonía',
    duration: '3 Días / 2 Noches',
    priceInternacional: '$990',
    priceNacional: '$790',
    image: '/assets/birding-achuar.jpeg',
    includes: ['Alojamiento', 'Alimentación', 'Guía', 'Excursiones'],
    excludes: ['Vuelos', 'Gastos personales', 'Seguro', 'Propinas'],
    itinerary: [
      'Día 1 – Llegada al lodge y bienvenida',
      'Día 2 – Caminata por la selva y paseo en canoa',
      'Día 3 – Observación de fauna y regreso'
    ],
    activities: ['Caminatas en selva', 'Paseo en canoa', 'Observación de fauna']
  },
  {
    id: '4',
    title: "Expedición Selva Profunda – 6 Días",
    seoTitle: "Expedición Selva Profunda – Tour Amazónico de 6 Días",
    metaDescription: "Explora la Amazonía profunda del Ecuador con guías expertos y descubre su extraordinaria biodiversidad.",
    description: "Un viaje diseñado para explorar ecosistemas amazónicos remotos y observar la increíble vida silvestre de la selva.",
    region: 'Amazonía',
    duration: '6 Días / 5 Noches',
    priceInternacional: '$1,650',
    priceNacional: '$1,320',
    image: '/assets/home.jpeg',
    includes: ['Alojamiento', 'Alimentación', 'Guía', 'Transporte fluvial', 'Excursiones'],
    excludes: ['Vuelos', 'Gastos personales', 'Seguro', 'Propinas'],
    itinerary: [
      'Día 1 – Llegada a la Amazonía',
      'Día 2 – Caminata por la selva',
      'Día 3 – Exploración de ríos',
      'Día 4 – Observación de fauna',
      'Día 5 – Encuentro cultural',
      'Día 6 – Regreso'
    ],
    activities: ['Trekking en selva', 'Observación de fauna', 'Exploración de ríos', 'Cultura indígena']
  },
  {
    id: '5',
    title: "Cueva de los Tayos– 4 Días",
    seoTitle: "Cultura y Naturaleza Amazónica – Tour de 4 Días",
    metaDescription: "Descubre la biodiversidad de la Amazonía y la cultura indígena en una experiencia única en Ecuador.",
    description: "Un tour que combina observación de fauna y encuentros culturales con comunidades amazónicas.",
    region: 'Amazonía',
    duration: '4 Días / 3 Noches',
    priceInternacional: '$1,200',
    priceNacional: '$960',
    image: '/assets/cueva-tayos.jpeg',
    includes: ['Alojamiento', 'Guía', 'Alimentación', 'Excursiones'],
    excludes: ['Vuelos', 'Gastos personales', 'Seguro', 'Propinas'],
    itinerary: [
      'Día 1 – Llegada',
      'Día 2 – Caminata en la selva',
      'Día 3 – Visita a comunidad indígena',
      'Día 4 – Regreso'
    ],
    activities: ['Caminatas en selva', 'Observación de fauna', 'Cultura indígena']
  },
  {
    id: '6',
    title: "Experiencia Kapawi – Eco Lodge",
    seoTitle: "Experiencia Kapawi – Tour Amazónico en Eco Lodge",
    metaDescription: "Disfruta una experiencia única en Kapawi Eco Lodge explorando la Amazonía ecuatoriana con comodidad y naturaleza.",
    description: "Una experiencia amazónica premium que combina comodidad con exploración de la selva y cultura indígena.",
    region: 'Amazonía',
    duration: '6 Días / 5 Noches',
    priceInternacional: '$2,100',
    priceNacional: '$1,680',
    image: '/assets/extended-achuar.jpeg',
    includes: ['Alojamiento', 'Alimentación', 'Guía naturalista', 'Excursiones'],
    excludes: ['Vuelos', 'Gastos personales', 'Seguro', 'Propinas'],
    itinerary: [
      'Día 1 – Llegada a Kapawi',
      'Día 2 – Exploración de la selva',
      'Día 3 – Navegación en canoa',
      'Día 4 – Observación de fauna',
      'Día 5 – Experiencia cultural',
      'Día 6 – Regreso'
    ],
    activities: ['Caminatas en selva', 'Navegación fluvial', 'Observación de aves', 'Cultura Achuar']
  },
  {
    id: '7',
    title: "Tour Andes Ecuador – Volcanes y Cultura",
    seoTitle: "Tour Andes Ecuador – Volcanes, Cultura y Naturaleza",
    metaDescription: "Descubre la belleza de los Andes ecuatorianos con volcanes, paisajes únicos y cultura indígena.",
    description: "Explora los impresionantes paisajes de los Andes ecuatorianos visitando volcanes, pueblos tradicionales y mercados indígenas.",
    region: 'Andes',
    duration: '4 Días / 3 Noches',
    priceInternacional: '$1,100',
    priceNacional: '$880',
    image: '/assets/luxury-andes.jpeg',
    includes: ['Hotel', 'Guía', 'Transporte', 'Excursiones'],
    excludes: ['Vuelos', 'Gastos personales', 'Seguro', 'Propinas'],
    itinerary: [
      'Día 1 – City tour Quito',
      'Día 2 – Parque Nacional Cotopaxi',
      'Día 3 – Mercado indígena',
      'Día 4 – Regreso'
    ],
    activities: ['Caminatas en montaña', 'Visita a volcanes', 'Tours culturales']
  },
  {
    id: '8',
    title: "Tour Costa Ecuador – Playas y Cultura",
    seoTitle: "Tour Costa Ecuador – Playas y Cultura Costera",
    metaDescription: "Disfruta las playas del Ecuador, su gastronomía y la riqueza cultural de la costa del Pacífico.",
    description: "Un viaje para descubrir la belleza natural y cultural de la costa ecuatoriana.",
    region: 'Costa',
    duration: '4 Días / 3 Noches',
    priceInternacional: '$850',
    priceNacional: '$680',
    image: '/assets/luxury-rafting.jpeg',
    includes: ['Hotel', 'Guía', 'Transporte', 'Excursiones'],
    excludes: ['Vuelos', 'Gastos personales', 'Seguro', 'Propinas'],
    itinerary: [
      'Día 1 – Llegada a la costa',
      'Día 2 – Exploración de playas',
      'Día 3 – Observación de fauna marina',
      'Día 4 – Regreso'
    ],
    activities: ['Playa', 'Paseos en bote', 'Gastronomía local']
  },
  {
    id: '9',
    title: "Tour Galápagos – Aventura de 5 Días",
    seoTitle: "Tour Islas Galápagos – Aventura de 5 Días",
    metaDescription: "Explora las Islas Galápagos y descubre una de las reservas naturales más extraordinarias del mundo.",
    description: "Un viaje para observar la increíble fauna de las Galápagos y disfrutar de paisajes volcánicos únicos.",
    region: 'Galápagos',
    duration: '5 Días / 4 Noches',
    priceInternacional: '$2,400',
    priceNacional: '$1,920',
    image: '/assets/galapagos-signature.jpeg',
    includes: ['Hotel', 'Guía', 'Excursiones', 'Transporte'],
    excludes: ['Vuelos', 'Entrada al parque nacional', 'Gastos personales', 'Seguro'],
    itinerary: [
      'Día 1 – Llegada a Galápagos',
      'Día 2 – Exploración de islas',
      'Día 3 – Observación de fauna',
      'Día 4 – Snorkel',
      'Día 5 – Regreso'
    ],
    activities: ['Snorkel', 'Observación de fauna', 'Tours en islas']
  },
  {
    id: '10',
    title: "Ecuador Completo – Andes, Amazonía, Costa y Galápagos",
    seoTitle: "Tour Ecuador Completo – Andes, Amazonía, Costa y Galápagos",
    metaDescription: "Descubre Ecuador en un solo viaje visitando los Andes, la Amazonía, la costa y las Islas Galápagos.",
    description: "Un tour completo que permite conocer los principales destinos naturales y culturales del Ecuador.",
    region: 'Andes',
    duration: '10 Días / 9 Noches',
    priceInternacional: '$4,800',
    priceNacional: '$3,840',
    image: '/assets/ecuador-grand-luxury.jpeg',
    includes: ['Hoteles', 'Guía', 'Transporte', 'Excursiones', 'Alimentación durante tours en selva'],
    excludes: ['Vuelos', 'Gastos personales', 'Seguro', 'Propinas'],
    itinerary: [
      'Día 1 – Quito',
      'Día 2 – Andes',
      'Día 3 – Amazonía',
      'Día 4 – Actividades en la selva',
      'Día 5 – Costa',
      'Día 6 – Galápagos',
      'Día 7 – Regreso'
    ],
    activities: ['Andes', 'Amazonía', 'Costa', 'Galápagos']
  },
];
