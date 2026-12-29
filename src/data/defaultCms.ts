import type {
  CmsDensityOption,
  CmsPricingConfig,
  DynamicLotEstimateResult,
  SiteCmsData,
} from '../types/cms';

export const defaultSiteCms: SiteCmsData = {
  templateVersion: '2.1.0',
  updatedAt: '2026-12-28T12:00:00.000Z',
  theme: {
    primaryColor: '#B91C1C',
    primaryDarkColor: '#991B1B',
    accentColor: '#F59E0B',
    lightGreenColor: '#FCD34D',
    darkSurfaceColor: '#111113',
    darkCardColor: '#1B1C20',
  },
  business: {
    businessName: 'Rolling Steel Land Services',
    shortName: 'Rolling Steel',
    brandMonogram: 'RS',
    ownerName: 'Ian McCoy',
    assistantName: 'Gisele',
    primaryKeyword: {
      en: 'Quality You Can Build On.',
      es: 'Calidad Para Tu Proyecto.',
    },
    cityState: 'Loxahatchee & South Florida',
    serviceArea:
      'Loxahatchee, The Acreage, West Palm Beach, Wellington, Royal Palm Beach, Palm Beach Gardens, Jupiter & South Florida',
    serviceCities: [
      'Loxahatchee',
      'The Acreage',
      'West Palm Beach',
      'Wellington',
      'Royal Palm Beach',
      'Palm Beach Gardens',
      'Jupiter',
      'Palm Beach County',
      'South Florida',
    ],
    phone: '(561) 388-0059',
    phoneHref: 'tel:+15613880059',
    email: '',
    operatingHours: {
      en: 'Mon–Sat · Call for Scheduling & Free Estimates',
      es: 'Lun–Sáb · Llama para Agendar y Cotización Gratis',
    },
    googleRating: 5.0,
    googleReviewCount: 3,
    googleRatingLabel: {
      en: '5.0 Rating · Verified Reviews',
      es: '5.0 Estrellas · Reseñas Verificadas',
    },
    logoUrl: '/assets/rs/logo.webp',
    heroImageUrl: '/assets/rs/hero.jpg',
    assistantAvatarUrl: '/assets/rs/gisele-avatar.jpg',
    contractorToolPin: '1234',
  },
  pricing: {
    minimumMobilizationFee: 1100,
    bulkDiscountRate: 0.15,
    lotSizes: [
      {
        id: '0.25',
        acres: 0.25,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/4 Acre',
        labelEs: '1/4 de Acre',
        subtitleEn: 'Residential lot, pad prep or tight brush',
        subtitleEs: 'Lote residencial o plataforma compacta',
      },
      {
        id: '0.50',
        acres: 0.5,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/2 Acre',
        labelEs: '1/2 Acre',
        subtitleEn: 'Standard homesite, grading or driveway prep',
        subtitleEs: 'Terreno residencial, nivelación o camino',
      },
      {
        id: '1.00',
        acres: 1.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1 Acre',
        labelEs: '1 Acre',
        subtitleEn: 'Full acre clearing, mulching & finish grade',
        subtitleEs: 'Acre completo con desbroce y nivelación',
      },
      {
        id: '2.00',
        acres: 2.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '2 Acres',
        labelEs: '2 Acres',
        subtitleEn: 'The Acreage parcel clearing or site prep',
        subtitleEs: 'Parcela rural o preparación de terreno',
      },
      {
        id: '5.00',
        acres: 5.0,
        isFivePlus: true,
        isBulkDiscountEligible: true,
        pricingMode: 'perAcre',
        labelEn: '5+ Acres (Bulk)',
        labelEs: '5+ Acres (Descuento)',
        subtitleEn: 'Large tracts & estates · 15% bulk savings',
        subtitleEs: 'Fincas y terrenos amplios · 15% ahorro',
      },
    ],
    densities: [
      {
        id: 'light',
        icon: 'sprout',
        labelEn: 'Light Brush & Overgrowth',
        labelEs: 'Maleza Ligera y Sobrecimiento',
        descriptionEn: 'Tall grass, light brush, saplings & routine vegetation cleanup.',
        descriptionEs: 'Pasto alto, maleza ligera, brotes y limpieza rutinaria de vegetación.',
        fixedRates: {
          '0.25': [1100, 1400],
          '0.50': [1300, 1700],
          '1.00': [1600, 2100],
          '2.00': [2900, 3850],
        },
        perAcreRange: [1400, 1900],
      },
      {
        id: 'medium',
        icon: 'trees',
        labelEn: 'Moderate Brush & Palmettos',
        labelEs: 'Maleza Media y Palmetos',
        descriptionEn: 'Dense underbrush, vines, palmettos & invasive vegetation requiring mulching.',
        descriptionEs: 'Sotobosque denso, enredaderas, palmetos y vegetación invasora.',
        fixedRates: {
          '0.25': [1350, 1800],
          '0.50': [1650, 2250],
          '1.00': [2150, 2850],
          '2.00': [4000, 5300],
        },
        perAcreRange: [1900, 2500],
      },
      {
        id: 'heavy',
        icon: 'treepine',
        labelEn: 'Heavy Woods & Full Clearing',
        labelEs: 'Bosque Denso y Limpieza Total',
        descriptionEn: 'Thick trees, heavy canopy, stumps & full root system clearing.',
        descriptionEs: 'Arboleda cerrada, tocones y extracción completa de raíces.',
        fixedRates: {
          '0.25': [1700, 2250],
          '0.50': [2100, 2850],
          '1.00': [2850, 3750],
          '2.00': [5400, 7100],
        },
        perAcreRange: [2550, 3450],
      },
    ],
    addons: [
      {
        id: 'house-rv-pad',
        icon: 'truck',
        price: 750,
        labelEn: 'House / RV Pad & Grading Prep',
        labelEs: 'Preparación de Plataforma Casa / RV',
        descriptionEn: 'Leveling, fill placement & stabilization ready for construction or parking.',
        descriptionEs: 'Nivelación, relleno y compactado listo para construcción o RV.',
      },
      {
        id: 'culvert-drainage',
        icon: 'shovel',
        price: 650,
        labelEn: 'Culvert Install & Drainage Work',
        labelEs: 'Instalación de Alcantarilla y Drenaje',
        descriptionEn: 'Trenching, pipe placement, backfilling & driveway crossing stabilization.',
        descriptionEs: 'Zanjado, colocación de tubería, relleno y estabilización de acceso.',
      },
      {
        id: 'stump-root-rake',
        icon: 'disc',
        price: 495,
        labelEn: 'Stump Removal & Root Raking',
        labelEs: 'Extracción de Tocones y Rastrillado',
        descriptionEn: 'Complete stump digging, root raking & clean finished soil surface.',
        descriptionEs: 'Remoción de tocones, rastrillado de raíces y acabado limpio del terreno.',
      },
      {
        id: 'material-hauling',
        icon: 'wrench',
        price: 425,
        labelEn: 'Rock, Gravel, Fill & Dump Hauling',
        labelEs: 'Entrega de Grava, Relleno y Acarreo',
        descriptionEn: 'Material delivery (rock, gravel, fill, sand) or dump trailer haul-off.',
        descriptionEs: 'Entrega de piedra, grava, relleno o arena y acarreo con remolque.',
      },
    ],
  },
  sections: {
    hero: {
      trustLine: {
        en: 'Licensed & Insured · Serving All of South Florida · Free Estimates',
        es: 'Con Licencia y Seguro · Todo el Sur de Florida · Estimados Gratis',
      },
      licensedLabel: {
        en: 'Licensed & Insured · A-Rated BBB',
        es: 'Con Licencia y Seguro · Calificación A BBB',
      },
      spanishBadge: {
        en: 'Loxahatchee · The Acreage · South Florida',
        es: 'Loxahatchee · The Acreage · Sur de Florida',
      },
      subheadline: {
        en: 'Reliable land services for any project, big or small. Land clearing, forestry mulching, excavation, grading, house & RV pads, culvert installation, tree & stump removal, demolition, and material delivery across South Florida.',
        es: 'Servicios confiables de preparación de terrenos para proyectos grandes o pequeños: limpieza, triturado forestal, excavación, nivelación, plataformas para casa o RV, alcantarillas, demolición y entrega de materiales en el Sur de Florida.',
      },
      ctaEstimate: {
        en: 'Instant Estimate',
        es: 'Calcular Estimado',
      },
      ctaCall: {
        en: 'Call Now',
        es: 'Llamar Ahora',
      },
      serviceAreaPrefix: {
        en: 'Serving',
        es: 'Cobertura',
      },
      formTitle: {
        en: 'Get Your Free Estimate Today',
        es: 'Solicita Tu Estimado Gratis Hoy',
      },
      formSubtitle: {
        en: 'Tell us about your property—Ian and the Rolling Steel crew deliver clear, honest site work.',
        es: 'Cuéntanos sobre tu terreno: Ian y el equipo de Rolling Steel te ofrecen un plan claro y honesto.',
      },
    },
    estimator: {
      kicker: {
        en: 'Instant Transparent Pricing · Est. Ballpark',
        es: 'Estimador Transparente · Referencia Rápida',
      },
      title: {
        en: 'Instant Land Services Cost Estimator',
        es: 'Calcula Tu Proyecto al Instante',
      },
      subtitle: {
        en: 'Enter any property size, pick brush density, and toggle optional house/RV pad prep, culvert installation, stump removal, or material hauling. Volume savings apply automatically at 5+ acres.',
        es: 'Ingresa los acres de tu terreno, elige la densidad y agrega preparación de plataformas, alcantarillas, extracción de tocones o acarreo. Descuento automático desde 5 acres.',
      },
      bulkDiscountBadge: {
        en: '15% Volume Discount Applied (5+ Acres)',
        es: '15% de Descuento por Volumen Aplicado',
      },
      disclaimer: {
        en: 'Ballpark estimates include mobilization. Final pricing depends on site conditions, travel distance, access, and materials—confirmed with a free walk-through.',
        es: 'Los montos son estimados preliminares. El precio final depende de condiciones del sitio, distancia y materiales—confirmado con una visita gratuita.',
      },
      lockFormTitle: {
        en: 'Lock Estimate & Book Free Site Walk',
        es: 'Fija Tu Estimado y Agenda Visita Gratis',
      },
      lockFormSubtitle: {
        en: 'Send your specs straight to Ian McCoy and our field crew.',
        es: 'Envía los detalles directo a Ian McCoy y nuestro equipo.',
      },
    },
    calendar: {
      kicker: {
        en: 'Live Field Calendar · Zero Delays',
        es: 'Agenda en Vivo · Citas Rápidas',
      },
      title: {
        en: 'Schedule a Free On-Site Walk-Through',
        es: 'Agenda Tu Evaluación Gratuita en Sitio',
      },
      subtitle: {
        en: 'Pick an open day and arrival window so Ian can walk your property, inspect access, drainage & grade, and build your quote.',
        es: 'Elige fecha y horario para que Ian inspeccione tu terreno, accesos, drenaje y nivelación sin compromiso.',
      },
    },
    services: {
      kicker: {
        en: 'Heavy Equipment · Residential & Commercial',
        es: 'Maquinaria Pesada · Residencial y Comercial',
      },
      title: {
        en: 'Why Choose Rolling Steel Land Services',
        es: 'Servicios de Terreno Hechos para Durar',
      },
      subtitle: {
        en: 'From residential to commercial projects, we bring the equipment, skill, and knowledge to handle any job with competitive pricing and a strong work ethic.',
        es: 'Desde proyectos residenciales hasta comerciales, contamos con el equipo, la experiencia y el compromiso para realizar cada trabajo correctamente.',
      },
      requestAction: {
        en: 'Request Quote for This Service',
        es: 'Cotizar Este Servicio',
      },
    },
    gallery: {
      kicker: {
        en: 'Real Published Jobs Across South Florida',
        es: 'Trabajos Reales Publicados en el Sur de Florida',
      },
      title: {
        en: 'Our Work: Clearing, Grading & Excavation',
        es: 'Nuestro Trabajo: Limpieza, Nivelación y Excavación',
      },
      subtitle: {
        en: 'Authentic job-site photos from Rolling Steel Land Services in Loxahatchee, The Acreage & South Florida—tap any photo to zoom.',
        es: 'Fotografías reales de Rolling Steel Land Services en Loxahatchee, The Acreage y el Sur de Florida — toca cualquier imagen para ampliarla.',
      },
    },
    reviews: {
      kicker: {
        en: 'Customer Reviews · South Florida Property Owners',
        es: 'Reseñas de Clientes · Sur de Florida',
      },
      title: {
        en: "Don't Take Our Word for It",
        es: 'Lo Que Dicen Nuestros Clientes',
      },
      subtitle: {
        en: 'The real measure of our work is the trust our customers place in us. Read verified feedback from South Florida landowners who hired Rolling Steel.',
        es: 'La verdadera medida de nuestro trabajo es la confianza de nuestros clientes en Loxahatchee y el Sur de Florida.',
      },
      leaveReviewNote: {
        en: 'Connect with Rolling Steel Land Services on Google & Facebook',
        es: 'Conecta con Rolling Steel Land Services en Google y Facebook',
      },
    },
    faq: {
      kicker: {
        en: 'Clear Answers Before We Roll Equipment',
        es: 'Preguntas Frecuentes',
      },
      title: {
        en: 'Frequently Asked Questions',
        es: 'Dudas Comunes Sobre Nuestro Servicio',
      },
      subtitle: {
        en: 'Helpful details on land clearing, forestry mulching, culvert installation, house & RV pads, material delivery, and South Florida scheduling.',
        es: 'Información útil sobre limpieza de terrenos, triturado forestal, alcantarillas, plataformas para casa o RV y entrega de materiales.',
      },
    },
    footer: {
      tagline: {
        en: 'Quality you can build on. Reliable, licensed & insured land clearing, forestry mulching, grading, excavation, house & RV pads, culverts, demolition & hauling across Loxahatchee, The Acreage & South Florida.',
        es: 'Calidad sobre la que puedes construir. Empresa con licencia y seguro en limpieza de terrenos, triturado forestal, nivelación, excavación, alcantarillas y demolición en el Sur de Florida.',
      },
      rightsReserved: {
        en: 'All rights reserved.',
        es: 'Todos los derechos reservados.',
      },
    },
    assistant: {
      welcomeEn:
        'Hi! I’m Gisele with Rolling Steel Land Services. Ask me for a fast land clearing, forestry mulching, grading, or excavation estimate—or I can book your free on-site walk-through with Ian.',
      welcomeEs:
        '¡Hola! Soy Gisele de Rolling Steel Land Services. Pídeme un estimado rápido para limpieza de terreno, triturado forestal, nivelación o excavación, o agenda tu visita gratis con Ian.',
      extraInstructions:
        'Rolling Steel Land Services (legal entity: Rolling Steel LLC, active Florida LLC, USDOT #4236088, A-rated with BBB) is led by Ian McCoy out of 17105 78th Rd N, Loxahatchee, FL 33470 (The Acreage / Palm Beach County, serving all of South Florida). Tagline: "Quality you can build on." Licensed & Insured. Phone: (561) 388-0059. Core services: (1) Land Clearing & Forestry Mulching, (2) Grading & Site Preparation (house pads, RV pads, yard reshaping, fill placement), (3) Excavation & Digging Services (trenches, ponds, foundation prep, drainage), (4) Tree Removal, Stump Removal & Root Raking, (5) Culvert Installation & Drainage Solutions (trenching, pipe placement, backfilling, stabilization), (6) Demolition, Rock/Gravel/Fill/Sand Material Delivery & Dump Trailer Rentals/Hauling. Equipment includes John Deere 333G & 325G compact track loaders, John Deere 35P mini excavator, JCB 220X LC excavator, high-flow drum mulcher, and dump trailers. Do not fabricate an email address or exact business hours—direct customers to call (561) 388-0059 or schedule a free walk-through.',
    },
  },
  services: [
    {
      id: 'land-clearing-mulching',
      number: '01',
      icon: 'trees',
      titleEn: 'Land Clearing & Forestry Mulching',
      titleEs: 'Limpieza de Terrenos y Triturado Forestal',
      summaryEn:
        'Full vegetation, stump, and root clearing—or cost-effective forestry mulching that turns overgrowth and brush into a natural mulch layer without disturbing your soil.',
      summaryEs:
        'Limpieza completa de vegetación, tocones y raíces—o triturado forestal económico que convierte maleza y árboles en mantillo natural sin dañar el suelo.',
      highlightsEn: [
        'Full lot clearing & brush reduction',
        'No debris piles with forestry mulching',
        'Ideal for residential & acreage tracts',
      ],
      highlightsEs: [
        'Limpieza integral y reducción de maleza',
        'Sin pilas de escombros con triturado forestal',
        'Ideal para lotes residenciales y fincas',
      ],
    },
    {
      id: 'grading-site-prep',
      number: '02',
      icon: 'layers',
      titleEn: 'Grading, House Pads & RV Pads',
      titleEs: 'Nivelación y Plataformas Casa / RV',
      summaryEn:
        'Precision leveling and stabilization for house pads, building sites, RV pads, yard reshaping, and fill placement—built level, drained, and ready for the next phase.',
      summaryEs:
        'Nivelación y estabilización precisa para bases de casas, plataformas de RV, remodelación de patios y colocación de relleno listo para construir.',
      highlightsEn: [
        'House pads, barn pads & RV pads',
        'Elevation adjustments & drainage slope',
        'Clean compacted finished surface',
      ],
      highlightsEs: [
        'Plataformas para casas, graneros y RV',
        'Ajuste de elevación y pendiente pluvial',
        'Superficie firme, limpia y nivelada',
      ],
    },
    {
      id: 'excavation-digging',
      number: '03',
      icon: 'shovel',
      titleEn: 'Excavation & Digging Services',
      titleEs: 'Excavación y Movimiento de Tierra',
      summaryEn:
        'From small residential digs to large-scale site preparation—trenches, retention ponds, foundation prep, and drainage excavation with JCB and John Deere iron.',
      summaryEs:
        'Desde excavaciones residenciales pequeñas hasta preparación a gran escala: zanjas, estanques, cimientos y drenaje con maquinaria JCB y John Deere.',
      highlightsEn: [
        'JCB 220X LC & Deere 35P excavators',
        'Trenching, ponds & foundation prep',
        'Clean, safe, well-managed worksites',
      ],
      highlightsEs: [
        'Excavadoras JCB 220X LC y Deere 35P',
        'Zanjas, estanques y preparación de cimientos',
        'Obra limpia, segura y eficiente',
      ],
    },
    {
      id: 'tree-stump-removal',
      number: '04',
      icon: 'wheat',
      titleEn: 'Tree Removal, Stump Removal & Root Raking',
      titleEs: 'Tala de Árboles, Tocones y Rastrillado',
      summaryEn:
        'Dedicated removal of individual problem trees or pines, plus full stump extraction and root raking handled safely with care for surrounding structures.',
      summaryEs:
        'Remoción segura de árboles problemáticos o pinos, extracción completa de tocones y rastrillado de raíces cuidando las áreas circundantes.',
      highlightsEn: [
        'Single problem trees or full lots',
        'Complete stump & root system removal',
        'Finish-raked soil ready for turf or pads',
      ],
      highlightsEs: [
        'Árboles individuales o lotes completos',
        'Extracción de tocones y sistema radicular',
        'Terreno listo para césped o construcción',
      ],
    },
    {
      id: 'culvert-drainage',
      number: '05',
      icon: 'cloud-lightning',
      titleEn: 'Culvert Installation & Drainage Solutions',
      titleEs: 'Alcantarillas y Soluciones de Drenaje',
      summaryEn:
        'Full culvert installs—from trenching and grading to pipe placement, backfilling, and stabilization—keeping water flowing and driveways solid year-round.',
      summaryEs:
        'Instalación completa de alcantarillas: zanjado, nivelación, colocación de tubería, relleno y estabilización para mantener accesos firmes todo el año.',
      highlightsEn: [
        'New crossings & failed pipe replacement',
        'Proper water flow & swale shaping',
        'Built strong for heavy truck traffic',
      ],
      highlightsEs: [
        'Nuevos cruces y reemplazo de tuberías',
        'Flujo de agua correcto y drenajes',
        'Construido para tráfico pesado',
      ],
    },
    {
      id: 'demolition-delivery-hauling',
      number: '06',
      icon: 'wrench',
      titleEn: 'Demolition, Material Delivery & Hauling',
      titleEs: 'Demolición, Materiales y Acarreos',
      summaryEn:
        'Safe small-structure, shed, and concrete demolition, rock/gravel/fill/sand delivery, asphalt millings driveways, plus dump trailer rentals and debris hauling.',
      summaryEs:
        'Demolición segura de estructuras pequeñas, cobertizos y concreto, entrega de piedra/grava/relleno/arena, caminos de fresado asfáltico y alquiler de remolques.',
      highlightsEn: [
        'Rock, gravel, fill & sand delivery',
        'Shed, concrete & site demolition',
        'Dump trailer rentals & debris haul-off',
      ],
      highlightsEs: [
        'Entrega de piedra, grava, relleno y arena',
        'Demolición de concreto y estructuras',
        'Alquiler de remolque de volteo y acarreo',
      ],
    },
  ],
  workPhotos: [
    {
      id: 'work-01',
      url: '/assets/rs/work-01.jpg',
      titleEn: 'Excavation & Retention Pond Digging',
      titleEs: 'Excavación y Estanque de Retención',
      locationEn: 'Loxahatchee, FL',
      locationEs: 'Loxahatchee, FL',
      captionEn:
        'JCB 220X LC excavator and John Deere track loader carving a deep retention area and shaping banks on a residential South Florida parcel.',
      captionEs:
        'Excavadora JCB 220X LC y cargador John Deere abriendo y perfilando un estanque en propiedad residencial del Sur de Florida.',
    },
    {
      id: 'work-02',
      url: '/assets/rs/work-02.jpg',
      titleEn: 'Staked Limestone House Pad & Grading',
      titleEs: 'Plataforma de Piedra Caliza y Nivelación',
      locationEn: 'The Acreage, FL',
      locationEs: 'The Acreage, FL',
      captionEn:
        'Compacted white fill/limestone building pad laid out to survey stakes with smooth graded access around the perimeter.',
      captionEs:
        'Plataforma compactada de piedra caliza trazada con estacas topográficas y perímetro completamente nivelado.',
    },
    {
      id: 'work-03',
      url: '/assets/rs/work-03.jpg',
      titleEn: 'Before: Overgrown Brush & Low Area',
      titleEs: 'Antes: Maleza Densa y Área Baja',
      locationEn: 'Palm Beach County, FL',
      locationEs: 'Palm Beach County, FL',
      captionEn:
        'Thick South Florida vegetation, vines, and standing water before Rolling Steel Land Services mobilized for clearing and fill.',
      captionEs:
        'Vegetación densa, enredaderas y agua estancada antes de la intervención de limpieza y relleno.',
    },
    {
      id: 'work-04',
      url: '/assets/rs/work-04.jpg',
      titleEn: 'After: Cleared, Filled & Graded Yard',
      titleEs: 'Después: Patio Limpio, Relleno y Nivelado',
      locationEn: 'Palm Beach County, FL',
      locationEs: 'Palm Beach County, FL',
      captionEn:
        'Same residential lot completely transformed—cleared of overgrowth, filled, compacted, and finish-graded ready for use.',
      captionEs:
        'El mismo lote residencial transformado: despejado, rellenado, compactado y nivelado listo para usar.',
    },
    {
      id: 'work-05',
      url: '/assets/rs/work-05.jpg',
      titleEn: 'Crushed Shell & Rock Backyard Pad',
      titleEs: 'Plataforma de Grava y Concha Triturada',
      locationEn: 'Loxahatchee, FL',
      locationEs: 'Loxahatchee, FL',
      captionEn:
        'Clean rock and shell rock pad graded seamlessly around mature Florida pines, palms, and residential sod.',
      captionEs:
        'Base limpia de piedra y concha triturada nivelada cuidadosamente alrededor de pinos y palmeras existentes.',
    },
    {
      id: 'work-06',
      url: '/assets/rs/work-06.jpg',
      titleEn: 'Before: Dense Acreage Underbrush',
      titleEs: 'Antes: Sotobosque Denso en Parcela',
      locationEn: 'The Acreage, FL',
      locationEs: 'The Acreage, FL',
      captionEn:
        'Overgrown palmettos, brush, and dense saplings blocking usable acreage behind the property gate prior to mulching.',
      captionEs:
        'Palmetos y maleza cerrada impidiendo el uso del terreno detrás del portón antes del triturado forestal.',
    },
    {
      id: 'work-07',
      url: '/assets/rs/work-07.jpg',
      titleEn: 'After: Forestry Mulcher Opening the Lot',
      titleEs: 'Después: Trituradora Forestal Abriendo el Lote',
      locationEn: 'The Acreage, FL',
      locationEs: 'The Acreage, FL',
      captionEn:
        'Track loader equipped with a high-flow drum mulcher reclaiming the same property while preserving mature shade oaks.',
      captionEs:
        'Cargador sobre orugas con trituradora de tambor recuperando la misma propiedad y preservando los árboles maduros.',
    },
    {
      id: 'work-08',
      url: '/assets/rs/work-08.jpg',
      titleEn: 'Before: Open Lawn Driveway Layout',
      titleEs: 'Antes: Terreno Abierto para Entrada',
      locationEn: 'Loxahatchee, FL',
      locationEs: 'Loxahatchee, FL',
      captionEn:
        'Front yard area prior to stripping, base prep, and installing a curved compacted driveway for daily access.',
      captionEs:
        'Área frontal antes de la excavación, preparación de base e instalación de camino curvo compactado.',
    },
    {
      id: 'work-09',
      url: '/assets/rs/work-09.jpg',
      titleEn: 'After: Asphalt Millings Curved Driveway',
      titleEs: 'Después: Camino en Fresado Asfáltico',
      locationEn: 'Loxahatchee, FL',
      locationEs: 'Loxahatchee, FL',
      captionEn:
        'Smoothly graded and compacted asphalt millings driveway tying cleanly into the street and rear access gate.',
      captionEs:
        'Camino de fresado asfáltico compactado y nivelado que conecta limpiamente con la calle y el acceso trasero.',
    },
    {
      id: 'work-10',
      url: '/assets/rs/work-10.jpg',
      titleEn: 'Before: Stumps & Uneven Side Yard',
      titleEs: 'Antes: Tocones y Patio Desnivelado',
      locationEn: 'South Florida',
      locationEs: 'Sur de Florida',
      captionEn:
        'Multiple cut tree stumps and uneven terrain next to the residence before stump removal, root raking, and grading.',
      captionEs:
        'Varios tocones cortados y terreno irregular junto a la vivienda antes de la extracción y nivelación.',
    },
    {
      id: 'work-11',
      url: '/assets/rs/work-11.jpg',
      titleEn: 'After: Root Raked & Finish-Graded',
      titleEs: 'Después: Sin Tocones y Nivelación Final',
      locationEn: 'South Florida',
      locationEs: 'Sur de Florida',
      captionEn:
        'Same residential side yard with every stump removed, root raked clean, and smoothly graded ready for sod or concrete.',
      captionEs:
        'El mismo lateral sin tocones, libre de raíces y perfectamente nivelado listo para césped o losa de concreto.',
    },
    {
      id: 'work-12',
      url: '/assets/rs/work-12.jpg',
      titleEn: 'Dual John Deere Forestry Mulching Crew',
      titleEs: 'Equipo Doble John Deere de Triturado Forestal',
      locationEn: 'Palm Beach County, FL',
      locationEs: 'Palm Beach County, FL',
      captionEn:
        'Two John Deere 333G compact track loaders tackling thick Florida jungle, vines, and palmettos with speed and precision.',
      captionEs:
        'Dos cargadores John Deere 333G trabajando maleza densa, enredaderas y palmetos con rapidez y precisión.',
    },
  ],
  reviews: [
    {
      id: 'rev-1',
      author: 'Austin Fenn',
      location: 'South Florida',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Ian and his crew were amazing! He is a hard worker and great communicator. Ian is also very reasonable, true to his word and honest. We will definitely hire him again and we highly recommend him to anyone.',
      textEs:
        '¡Ian y su equipo fueron increíbles! Es muy trabajador y tiene excelente comunicación. También es muy razonable, cumple su palabra y es honesto. Definitivamente lo volveremos a contratar y lo recomendamos ampliamente.',
    },
    {
      id: 'rev-2',
      author: 'Anthony Coletti',
      location: 'South Florida',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'It’s been a pleasure working with Ian and his team over at Rolling Steel! Very professional and does what they say they’re going to do and then some. Highly recommend',
      textEs:
        '¡Ha sido un placer trabajar con Ian y su equipo en Rolling Steel! Muy profesionales, cumplen exactamente lo que prometen e incluso dan más. Totalmente recomendados.',
    },
    {
      id: 'rev-3',
      author: 'Tyler Nolan',
      location: 'South Florida',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Best In South Florida!! On time, reliable and do the best work! I have used them several times and they have always gone above and beyond! Highly Recommended!!!!!!',
      textEs:
        '¡¡Los mejores del Sur de Florida!! Puntuales, confiables y hacen el mejor trabajo. Los he contratado varias veces y siempre superan las expectativas. ¡¡Altamente recomendados!!',
    },
  ],
  faqs: [
    {
      id: 'faq-1',
      questionEn: 'What services does Rolling Steel Land Services provide?',
      questionEs: '¿Qué servicios ofrece Rolling Steel Land Services?',
      answerEn:
        'We handle land clearing & forestry mulching, grading & site preparation, house pads & RV pads, excavation & digging, tree removal, stump removal & root raking, culvert installation & drainage solutions, rock/gravel/fill/sand material delivery, demolition, and dump trailer rentals & hauling.',
      answerEs:
        'Realizamos limpieza de terrenos y triturado forestal, nivelación y preparación de sitios, plataformas para casa y RV, excavación, tala de árboles, extracción de tocones y raíces, instalación de alcantarillas y drenaje, entrega de piedra/grava/relleno/arena, demolición y alquiler de remolques de volteo.',
    },
    {
      id: 'faq-2',
      questionEn: 'What areas of South Florida do you serve?',
      questionEs: '¿Qué áreas del Sur de Florida atienden?',
      answerEn:
        'Based in Loxahatchee (The Acreage), FL 33470, we are licensed and insured to serve residential and commercial properties across Palm Beach County and all of South Florida—including West Palm Beach, Wellington, Royal Palm Beach, Palm Beach Gardens, Jupiter, and surrounding areas.',
      answerEs:
        'Ubicados en Loxahatchee (The Acreage), FL 33470, contamos con licencia y seguro para atender propiedades residenciales y comerciales en Palm Beach County y todo el Sur de Florida—incluyendo West Palm Beach, Wellington, Royal Palm Beach, Palm Beach Gardens y Jupiter.',
    },
    {
      id: 'faq-3',
      questionEn: 'What is the difference between land clearing and forestry mulching?',
      questionEs: '¿Cuál es la diferencia entre limpieza completa y triturado forestal?',
      answerEn:
        'Full land clearing removes unwanted vegetation, stumps, and root systems to create a stable foundation you can build on. Forestry mulching turns unwanted trees and brush into a natural mulch layer directly on the soil with no debris piles—ideal for overgrowth cleanup and vegetation management.',
      answerEs:
        'La limpieza completa elimina vegetación, tocones y raíces para dejar una base firme lista para construir. El triturado forestal convierte maleza y árboles en mantillo natural sobre el suelo sin dejar pilas de escombros.',
    },
    {
      id: 'faq-4',
      questionEn: 'Do you install culverts and handle drainage issues?',
      questionEs: '¿Instalan alcantarillas (culverts) y solucionan problemas de drenaje?',
      answerEn:
        'Yes! We handle full culvert installations from trenching and grading to pipe placement, backfilling, and stabilization—whether it’s a brand-new driveway crossing or replacing a failed pipe.',
      answerEs:
        'Sí. Hacemos instalaciones completas de alcantarillas desde el zanjado y nivelación hasta la colocación de tubería, relleno y estabilización, tanto para accesos nuevos como para reemplazo.',
    },
    {
      id: 'faq-5',
      questionEn: 'Can you deliver rock, gravel, fill, or sand and haul debris?',
      questionEs: '¿Entregan piedra, grava, relleno o arena y retiran escombros?',
      answerEn:
        'Yes! We offer rock, gravel, fill, and sand material delivery as well as demolition debris removal and dump trailer rentals & hauling for residential and commercial jobs.',
      answerEs:
        'Sí. Ofrecemos entrega de piedra, grava, relleno y arena, retiro de escombros de demolición y alquiler/acarreo con remolque de volteo para proyectos residenciales y comerciales.',
    },
    {
      id: 'faq-6',
      questionEn: 'Are you licensed & insured and do you offer free estimates?',
      questionEs: '¿Tienen licencia y seguro y ofrecen estimados gratis?',
      answerEn:
        'Yes! Rolling Steel Land Services (Rolling Steel LLC) is licensed & insured with an A rating on BBB. Call (561) 388-0059 or schedule a free on-site walk-through using our calendar.',
      answerEs:
        'Sí. Rolling Steel Land Services (Rolling Steel LLC) cuenta con licencia y seguro y calificación A en BBB. Llama al (561) 388-0059 o agenda tu visita gratuita en el calendario.',
    },
  ],
};

export function interpolateClearingRangeForAcres(
  pricing: CmsPricingConfig,
  density: CmsDensityOption,
  rawAcres: number
): [number, number] {
  const safeAcres = Math.min(500, Math.max(0.05, Number(rawAcres) || 1));

  const anchors: Array<{ acres: number; range: [number, number] }> = [];
  for (const lot of pricing.lotSizes) {
    if (!lot.isFivePlus && lot.pricingMode === 'fixed' && density.fixedRates[lot.id]) {
      anchors.push({
        acres: lot.acres,
        range: density.fixedRates[lot.id],
      });
    }
  }
  anchors.sort((a, b) => a.acres - b.acres);

  if (anchors.length === 0) {
    const min = Math.max(
      pricing.minimumMobilizationFee,
      Math.round((safeAcres * density.perAcreRange[0]) / 25) * 25
    );
    const max = Math.max(min, Math.round((safeAcres * density.perAcreRange[1]) / 25) * 25);
    return [min, max];
  }

  for (const anchor of anchors) {
    if (Math.abs(safeAcres - anchor.acres) < 0.001) {
      return [anchor.range[0], anchor.range[1]];
    }
  }

  if (safeAcres < anchors[0].acres) {
    const ratio = safeAcres / anchors[0].acres;
    const min = Math.max(
      pricing.minimumMobilizationFee,
      Math.round((anchors[0].range[0] * ratio) / 25) * 25
    );
    const max = Math.max(
      min,
      Math.round((anchors[0].range[1] * ratio) / 25) * 25
    );
    return [min, max];
  }

  const lastAnchor = anchors[anchors.length - 1];
  if (safeAcres <= lastAnchor.acres) {
    for (let i = 0; i < anchors.length - 1; i++) {
      const low = anchors[i];
      const high = anchors[i + 1];
      if (safeAcres >= low.acres && safeAcres <= high.acres) {
        const t = (safeAcres - low.acres) / Math.max(0.001, high.acres - low.acres);
        const min = Math.round((low.range[0] + t * (high.range[0] - low.range[0])) / 25) * 25;
        const max = Math.round((low.range[1] + t * (high.range[1] - low.range[1])) / 25) * 25;
        return [Math.max(pricing.minimumMobilizationFee, min), Math.max(min, max)];
      }
    }
  }

  const extraAcres = safeAcres - lastAnchor.acres;
  const minRaw = lastAnchor.range[0] + extraAcres * density.perAcreRange[0];
  const maxRaw = lastAnchor.range[1] + extraAcres * density.perAcreRange[1];
  const minRounded = Math.max(
    pricing.minimumMobilizationFee,
    Math.round(minRaw / 25) * 25
  );
  const maxRounded = Math.max(minRounded, Math.round(maxRaw / 25) * 25);
  return [minRounded, maxRounded];
}

export function calculateCustomAcreageEstimate(
  pricing: CmsPricingConfig,
  rawAcres: number,
  densityId: string,
  addonIds: string[]
): DynamicLotEstimateResult {
  const safeAcres = Math.min(500, Math.max(0.05, Number(rawAcres) || 1));
  const density =
    pricing.densities.find((d) => d.id === densityId) ?? pricing.densities[0];

  const [baseMin, baseMax] = interpolateClearingRangeForAcres(pricing, density, safeAcres);
  const hasBulkDiscount = safeAcres >= 5 - 0.001;

  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(pricing.minimumMobilizationFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = addonIds.reduce((sum, id) => {
    const found = pricing.addons.find((item) => item.id === id);
    return sum + (found?.price ?? 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: hasBulkDiscount,
    isPerAcreRate: safeAcres >= 5 - 0.001,
    perAcreRange: density.perAcreRange,
  };
}

export function calculateDynamicLotEstimate(
  pricing: CmsPricingConfig,
  lotSizeId: string,
  densityId: string,
  addonIds: string[]
): DynamicLotEstimateResult {
  const matchedLot = pricing.lotSizes.find((l) => l.id === lotSizeId);
  return calculateCustomAcreageEstimate(
    pricing,
    matchedLot?.acres ?? 1,
    densityId,
    addonIds
  );
}

export function createStarterTemplateCms(): SiteCmsData {
  const base = structuredClone(defaultSiteCms);
  base.updatedAt = new Date().toISOString();
  base.business.businessName = 'Your Land Clearing Co.';
  base.business.shortName = 'Your Land Clearing';
  base.business.brandMonogram = 'YLC';
  base.business.ownerName = 'Owner Name';
  base.business.assistantName = 'Gisele';
  base.business.cityState = 'Your City, FL';
  base.business.serviceArea = 'Your County & Surrounding Florida';
  base.business.serviceCities = ['Your City', 'Nearby Town', 'County Area'];
  base.business.phone = '(555) 000-0000';
  base.business.phoneHref = 'tel:+15550000000';
  base.business.email = '';
  base.business.logoUrl = '';
  base.business.heroImageUrl = '';
  base.business.assistantAvatarUrl = '';
  return base;
}
