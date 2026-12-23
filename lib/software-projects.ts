export type SoftwareVariant = "operations" | "laboratory" | "reservations" | "quotations";

type SoftwareProject = {
  id: string; name: string; category: string; title: string;
  description: string; focus: string; capabilities: string[];
  tags: string[]; logo: string; logoWidth: number; logoHeight: number;
  variant: SoftwareVariant; website?: string;
};

export const softwareProjects: SoftwareProject[] = [
  {
    id: "rerchar",
    variant: "operations",
    name: "RERCHAR",
    category: "Economía circular y gestión de materiales",
    title: "Trazabilidad de materiales y despachos.",
    description:
      "Una plataforma a medida para relacionar la gestión comercial con la operación de RERCHAR. Reúne clientes, cotizaciones, servicios, guías y materiales en un mismo entorno de trabajo.",
    focus:
      "El equipo ve qué cotizaciones siguen abiertas y qué ventas faltan por cerrar. Desde cada solicitud puede consultar las guías y los movimientos de material.",
    capabilities: [
      "Clientes, documentos y cotizaciones",
      "Solicitudes, agenda y despachos",
      "Control de guías y movimientos de material",
      "Stock, abastecimiento y seguimiento administrativo",
    ],
    tags: ["Operación", "Documentos", "Trazabilidad"],
    logo: "/software/rerchar-logo.png",
    logoWidth: 892,
    logoHeight: 311,
  },
  {
    id: "gm-especialistas",
    variant: "laboratory",
    name: "GM Especialistas",
    category: "Calibración y servicios técnicos",
    title: "Agenda de servicios e historial de calibración.",
    description:
      "Software de gestión para vincular la recepción de equipos, las órdenes de trabajo, los registros técnicos y los certificados. La información del laboratorio y la gestión comercial se organizan alrededor de cada servicio.",
    focus:
      "En el computador, el taller planifica las revisiones del mes. Desde el celular, el equipo consulta qué instrumentos corresponden a cada fecha.",
    capabilities: [
      "Recepción de equipos y órdenes de trabajo",
      "Historial de equipos y registros técnicos",
      "Certificados y programación de revisiones",
      "Clientes, cotizaciones y estados de pago",
    ],
    tags: ["Equipos", "Registros técnicos", "Certificados"],
    logo: "/software/gm-especialistas-logo.png",
    logoWidth: 500,
    logoHeight: 500,
  },
  {
    id: "martin-atacama-transfers",
    variant: "reservations",
    name: "Martín Atacama Transfers",
    category: "Reservas de traslados y pagos en línea",
    title: "Reservas de traslados con pago por Flow.",
    description: "Software de reservas integrado al sitio web para solicitar traslados, coordinar cada servicio y gestionar su pago mediante Flow. Reúne los datos del viaje, la comunicación con el pasajero y el seguimiento del equipo.",
    focus: "El pasajero solicita el viaje desde la web. El equipo revisa la disponibilidad y puede consultar el estado de la reserva y del pago.",
    capabilities: [
      "Origen, destino, fecha, horario y pasajeros",
      "Panel de administración y seguimiento de reservas",
      "Pagos de servicios integrados con Flow",
      "Confirmaciones y notificaciones por correo",
    ],
    tags: ["Reservas", "Flow", "Notificaciones"],
    logo: "/software/martin-atacama-logo.webp",
    logoWidth: 256,
    logoHeight: 256,
    website: "https://www.transferatacamachile.cl/",
  },
  {
    id: "sym-solar",
    variant: "quotations",
    name: "SyM Solar Chile",
    category: "Energía solar · Gestión comercial",
    title: "Multicotizador a medida con panel de gestión.",
    description:
      "Desarrollamos un multicotizador para que cada cliente pueda elegir varios kits y equipos solares, indicar las cantidades y enviar una sola solicitud por WhatsApp o correo. El equipo de SyM Solar recibe el detalle en su panel y puede retomar cada cotización sin tener que reconstruir el pedido desde los mensajes.",
    focus:
      "Desde un panel interno, el equipo de SyM Solar revisa qué equipos pidió cada cliente por WhatsApp o correo y actualiza el estado de su cotización.",
    capabilities: [
      "Detalle de productos, cantidades y precios por solicitud",
      "Búsqueda por cliente, tipo de solicitud o producto",
      "Filtros por estado y seguimiento de cada cotización",
      "Gestión de precios, disponibilidad y categorías desde el celular",
    ],
    tags: ["Multicotizador", "Panel interno", "Seguimiento"],
    logo: "/software/sym-solar-logo.webp",
    logoWidth: 237,
    logoHeight: 237,
    website: "https://www.symsolarchile.cl/",
  },
];
