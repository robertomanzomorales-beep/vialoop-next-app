export const sectors = {
  industria: "Industria y minería",
  transporte: "Transporte",
  comercio: "Comercio",
  turismo: "Turismo y hotelería",
  servicios: "Servicios",
  educacion: "Educación",
} as const;

export type Sector = keyof typeof sectors;
export type WebProject = { name: string; sector: Sector; type: string; description: string; href: string; image: string; portfolioOnly?: boolean };

export const recentWebProjects: WebProject[] = [
  {
    "name": "HotTap Chile",
    "sector": "industria",
    "type": "Hot Tapping y servicios industriales",
    "href": "https://hottapchileservicios.cl/",
    "image": "/projects/hottap-chile.webp",
    "description": "Sitio autoadministrable de Hot Tapping, Line Stop y reparación de tuberías en servicio."
  },
  {
    "name": "SyM Solar Chile",
    "sector": "comercio",
    "type": "Catálogo solar y multicotizador",
    "href": "https://www.symsolarchile.cl/",
    "image": "/projects/sym-solar-portada.webp",
    "description": "Catálogo autoadministrable de kits y equipos solares, comparador y multicotizador con solicitudes por WhatsApp y correo."
  },
  {
    "name": "JCM Servicios Mecánicos",
    "sector": "industria",
    "type": "Mecánica y servicios hidráulicos",
    "href": "https://jcmserviciosmecanicos.cl/",
    "image": "/projects/jcm-servicios-mecanicos-portada-v2.webp",
    "description": "Mecánica, climatización y soluciones hidráulicas para maquinaria minera y flotas."
  },
  {
    "name": "GM Especialistas",
    "sector": "industria",
    "type": "Calibración y seguridad industrial",
    "href": "https://gmespecialistas.cl/",
    "image": "/projects/gm-especialistas-portada-v2.webp",
    "description": "Calibración, arriendo de detectores y respaldo técnico para operaciones industriales."
  },
  {
    "name": "BVP Servicios",
    "sector": "industria",
    "type": "Arriendo de maquinaria pesada",
    "href": "https://bvpservicios.com/",
    "image": "/projects/bvp-servicios.webp",
    "description": "Maquinaria pesada y experiencia minera presentadas para obras y proyectos."
  },
  {
    "name": "PROMAQ",
    "sector": "industria",
    "type": "Izaje y servicios industriales",
    "href": "https://promaqserviciosindustriales.cl/",
    "image": "/projects/promaq.webp",
    "description": "Una presencia digital que muestra la fuerza de su operación, sus equipos y servicios."
  },
  {
    "name": "R&F Limitada",
    "sector": "industria",
    "type": "Servicios mineros e industriales",
    "href": "https://ryfgroup.cl/",
    "image": "/projects/ryf.webp",
    "description": "Servicios técnicos, cobertura y experiencia presentados con una identidad clara."
  },
  {
    "name": "Solterra",
    "sector": "industria",
    "type": "Movimiento de tierra y maquinarias",
    "href": "https://solterra.cl/",
    "image": "/projects/solterra.webp",
    "description": "Una web para presentar sus capacidades, experiencia y proyectos en el norte de Chile."
  },
  {
    "name": "Ferretería Río Loa",
    "sector": "comercio",
    "type": "Ferretería y construcción",
    "href": "https://www.ferreteriarioloa.cl/",
    "image": "/projects/rioloa.webp",
    "description": "Productos, marcas y atención local reunidos en una experiencia fácil de recorrer."
  },
  {
    "name": "T&S Grúas",
    "sector": "industria",
    "type": "Arriendo de grúas horquilla",
    "href": "https://www.gruastys.cl/",
    "image": "/projects/gruas.webp",
    "description": "Una presentación directa de sus equipos y soluciones para operaciones industriales."
  },
  {
    "name": "Elektrom",
    "sector": "industria",
    "type": "Soluciones eléctricas",
    "href": "https://elektrom.cl/",
    "image": "/projects/elektrom.webp",
    "description": "Servicios eléctricos y experiencia en terreno, con una presentación técnica y cercana."
  },
  {
    "name": "Martín Atacama Transfers",
    "sector": "transporte",
    "type": "Transporte y reservas",
    "href": "https://www.transferatacamachile.cl/",
    "image": "/projects/transfer.webp",
    "description": "Destinos, servicios y reservas de traslados en una experiencia conectada."
  },
  {
    "name": "Transportes Iquique",
    "sector": "transporte",
    "type": "Transporte de carga y equipos",
    "href": "https://www.transportesiquique.cl/",
    "image": "/projects/iquique.webp",
    "description": "Servicios de transporte y cobertura para cargas y operaciones de distintas escalas."
  },
  {
    "name": "Workmetal",
    "sector": "industria",
    "type": "Metalmecánica y servicios industriales",
    "href": "https://workmetal.cl/",
    "image": "/projects/workmetal.webp",
    "description": "Fabricación, reparación y precisión industrial con una identidad visual propia."
  },
  {
    "name": "Four Service",
    "sector": "servicios",
    "type": "Servicios integrales",
    "href": "https://fourservice.cl/",
    "image": "/projects/four.webp",
    "description": "Una presentación ordenada de sus servicios y capacidad de respuesta a empresas."
  },
  {
    "name": "Transportes San Andrés",
    "sector": "transporte",
    "type": "Transporte de pasajeros",
    "href": "https://www.transportesanandres.cl/",
    "image": "/projects/sanandres.webp",
    "description": "Traslados para empresas y turismo, con recorridos y canales de cotización claros."
  }
];

export const moreWebProjects: WebProject[] = [
  {
    "name": "Rincón de los Sueños",
    "sector": "educacion",
    "type": "Jardín infantil en Calama",
    "description": "Las familias pueden conocer el jardín, comparar los niveles por edad y consultar por la admisión desde el mismo sitio.",
    "href": "https://rincondelosuenos.cl/",
    "image": "/projects/rincon-de-los-suenos.webp",
    "portfolioOnly": true
  },
  {
    "name": "Gran Norte",
    "sector": "servicios",
    "type": "Servicios / Empresa",
    "description": "Sitio web para comunicar servicios, fortalecer presencia digital y facilitar el contacto con clientes.",
    "href": "https://grannorte.cl/",
    "image": "/portfolio/gran_norte_600x310.webp"
  },
  {
    "name": "Loa Rental",
    "sector": "industria",
    "type": "Industrial / Minería",
    "description": "Presencia corporativa para servicios industriales y operación en terreno.",
    "href": "https://loarental.cl/",
    "image": "/portfolio/trabajo_realizado_07_600px.webp"
  },
  {
    "name": "Romaa",
    "sector": "transporte",
    "type": "Transporte industrial",
    "description": "Web corporativa para operación segura, trazable y orientada a gran minería.",
    "href": "https://romaa.cl/",
    "image": "/portfolio/trabajo_realizado_02_600px.webp"
  },
  {
    "name": "Transportes CHR",
    "sector": "transporte",
    "type": "Carga / Logística",
    "description": "Sitio orientado a transporte confiable para clientes industriales y mineros.",
    "href": "https://transporteschr.cl/",
    "image": "/portfolio/trabajo_realizado_01_600px.webp"
  },
  {
    "name": "KLP Servicios",
    "sector": "industria",
    "type": "Servicios industriales",
    "description": "Sitio técnico para comunicar capacidades, experiencia y servicios en minería.",
    "href": "https://klpservicios.cl/",
    "image": "/portfolio/trabajo_realizado_05_600px.webp"
  },
  {
    "name": "Serven Chile",
    "sector": "comercio",
    "type": "Ferretería industrial",
    "description": "Plataforma corporativa para distribución, marcas líderes y soluciones industriales.",
    "href": "https://servenchile.cl/",
    "image": "/portfolio/trabajo_realizado_04_600px.webp"
  },
  {
    "name": "Divinity Lux",
    "sector": "comercio",
    "type": "Ecommerce",
    "description": "Tienda online elegante para ánforas de cremación con enfoque premium.",
    "href": "https://anforasdivinitylux.cl/",
    "image": "/portfolio/trabajo_realizado_divinitylux_600px.webp"
  },
  {
    "name": "Funeraria Pérez",
    "sector": "servicios",
    "type": "Servicios funerarios",
    "description": "Presencia digital sobria, clara y cercana para atención en momentos sensibles.",
    "href": "https://funerariaperez.cl/",
    "image": "/portfolio/trabajo_realizado_funeraria_perez_600px.webp"
  },
  {
    "name": "La Leonera Antofagasta",
    "sector": "turismo",
    "type": "Restaurant / Bar",
    "description": "Sitio con identidad fuerte, enfoque local y conexión directa con clientes.",
    "href": "https://laleoneraantofagasta.cl/",
    "image": "/portfolio/trabajo_realizado_09_600px.webp"
  },
  {
    "name": "Chelacabur",
    "sector": "turismo",
    "type": "Restaurant / Turismo",
    "description": "Sitio experiencial para destacar ambiente, ubicación y propuesta gastronómica.",
    "href": "https://chelacabur.cl/",
    "image": "/portfolio/trabajo_realizado_06_600px.webp"
  },
  {
    "name": "Power Diesel SPA",
    "sector": "industria",
    "type": "Servicios técnicos",
    "description": "Sitio web para servicios especializados, mantención y soluciones técnicas.",
    "href": "https://powerdieselspa.cl/",
    "image": "/portfolio/mockup_sitio_web_01_600x310.webp"
  },
  {
    "name": "Profleet Chile",
    "sector": "transporte",
    "type": "Flotas / Servicios",
    "description": "Web corporativa para comunicar soluciones profesionales orientadas a flotas.",
    "href": "https://profleetchile.cl/",
    "image": "/portfolio/mockup_sitio_web_02_600x310.webp"
  },
  {
    "name": "Rohuer Ingeniería",
    "sector": "industria",
    "type": "Ingeniería",
    "description": "Sitio profesional para presentar servicios técnicos, experiencia y soluciones de ingeniería.",
    "href": "https://rohueringenieria.cl/",
    "image": "/portfolio/mockup_sitio_web_03_600x310.webp"
  },
  {
    "name": "Transilver",
    "sector": "transporte",
    "type": "Transporte",
    "description": "Sitio para empresa de transporte con foco en confianza, operación y contacto comercial.",
    "href": "https://transilver.cl/",
    "image": "/portfolio/mockup_sitio_web_05_600x310.webp"
  },
  {
    "name": "Transportes M y V",
    "sector": "transporte",
    "type": "Transporte / Logística",
    "description": "Presencia web para servicios de transporte, logística y soluciones operativas.",
    "href": "https://transportesmyv.cl/",
    "image": "/portfolio/mockup_sitio_web_06_600x310.webp"
  },
  {
    "name": "Busoli",
    "sector": "servicios",
    "type": "Servicios",
    "description": "Sitio tipo landing para presentar servicios, propuesta comercial y contacto rápido.",
    "href": "https://busoli.cl/",
    "image": "/portfolio/mockup_sitio_web_08_600x310.webp"
  },
  {
    "name": "Empresas HC",
    "sector": "servicios",
    "type": "Grupo empresarial",
    "description": "Web corporativa para estructurar presencia empresarial, servicios y comunicación institucional.",
    "href": "https://empresashc.cl/",
    "image": "/portfolio/mockup_sitio_web_09_600x310.webp"
  },
  {
    "name": "Transportes Castillo SPA",
    "sector": "transporte",
    "type": "Transporte",
    "description": "Sitio empresarial para transporte, servicios operativos y contacto comercial.",
    "href": "https://transportescastillospa.cl/",
    "image": "/portfolio/mockup_sitio_web_10_600x310.webp"
  },
  {
    "name": "Funeraria Sagrado Corazón de Jesús",
    "sector": "servicios",
    "type": "Servicios funerarios",
    "description": "Sitio corporativo sobrio y claro para servicios funerarios y atención familiar.",
    "href": "https://funerariasagradocorazondejesus.cl/",
    "image": "/portfolio/mockup_sitio_web_lote2_01_600x310.webp"
  },
  {
    "name": "GSPECO Lavados Industriales",
    "sector": "industria",
    "type": "Lavados industriales",
    "description": "Sitio web enfocada en servicios industriales, claridad operativa y solicitud de contacto.",
    "href": "https://gspecolavadosindustriales.cl/",
    "image": "/portfolio/mockup_sitio_web_lote2_03_600x310.webp"
  },
  {
    "name": "Grúas y Servicios The Marine",
    "sector": "industria",
    "type": "Grúas / Servicios",
    "description": "Sitio tipo landing para servicios de grúas, operación en terreno y contacto rápido.",
    "href": "https://gruasyserviciosthemarine.cl/",
    "image": "/portfolio/mockup_sitio_web_lote2_06_600x310.webp"
  },
  {
    "name": "MGC Chile",
    "sector": "servicios",
    "type": "Servicios empresariales",
    "description": "Sitio profesional para servicios, presentación comercial y posicionamiento digital.",
    "href": "https://mgcchile.cl/",
    "image": "/portfolio/mockup_sitio_web_lote2_08_600x310.webp"
  },
  {
    "name": "Motel Elegance Calama",
    "sector": "turismo",
    "type": "Hotelería",
    "description": "Sitio empresarial para presentar espacios, servicios y experiencia de reserva.",
    "href": "https://motelelegancecalama.cl/",
    "image": "/portfolio/mockup_sitio_web_lote2_09_600x310.webp"
  },
  {
    "name": "Muba SPA",
    "sector": "servicios",
    "type": "Servicios",
    "description": "Sitio web para comunicar servicios, propuesta de valor y contacto comercial.",
    "href": "https://mubaspa.cl/",
    "image": "/portfolio/mockup_sitio_web_lote2_10_600x310.webp"
  },
  {
    "name": "Maryland SpA",
    "sector": "industria",
    "type": "Construcción / Minería",
    "description": "Sitio corporativo para presentar experiencia, servicios especializados, proyectos y capacidad operacional para la gran minería.",
    "href": "https://www.marylandspa.cl/",
    "image": "/mockup-maryland.webp"
  },
  {
    "name": "Transyt",
    "sector": "transporte",
    "type": "Transporte",
    "description": "Sitio web clara y directa para presentar servicios de transporte y contacto comercial.",
    "href": "https://transyt.cl/",
    "image": "/portfolio/mockup_sitio_web_lote3_03_600x310.webp"
  },
  {
    "name": "Anexus",
    "sector": "servicios",
    "type": "Empresa / Servicios",
    "description": "Web corporativa para comunicar servicios, estructura empresarial y propuesta comercial.",
    "href": "https://anexus.cl/",
    "image": "/portfolio/mockup_sitio_web_lote3_04_600x310.webp"
  }
];

export const webProjects = [...recentWebProjects, ...moreWebProjects];
