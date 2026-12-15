/** Recreate the requests view with sample orders, keeping customer records out of the portfolio. */
export default function SolarQuotePreview() {
  return (
    <svg
      viewBox="0 0 960 536" width="100%" height="100%"
      role="img" aria-label="Panel de SyM Solar con dos cotizaciones de ejemplo, los equipos solicitados y su estado de gestión"
      fontFamily="Arial, sans-serif" fontSize="18" fill="#0a2035"
    >
      <rect width="960" height="536" fill="#f4f8fa" />
      <rect width="209" height="536" fill="#081c31" />
      <rect x="18" y="18" width="48" height="48" rx="9" fill="white" />
      <image href="/software/sym-solar-logo.webp" x="23" y="23" width="38" height="38" />
      <text x="78" y="39" fill="white" fontSize="21" fontWeight="700">SyM Solar</text>
      <g fill="#adc0d1" fontSize="16">
        <text x="78" y="59">Administración</text>
        <text x="24" y="122">Gestión</text>
        <text x="24" y="366">Sitio web</text>
      </g>
      <path d="M18 84H191" stroke="#3a4c60" />
      <rect x="11" y="234" width="187" height="44" rx="9" fill="#143945" />
      <g fill="#e1ecf6">
        <text x="58" y="170">Productos</text>
        <text x="58" y="216">Categorías</text>
        <text x="58" y="262" fill="#80e7c2" fontWeight="700">Solicitudes</text>
        <text x="58" y="308">Estadísticas</text>
        <text x="58" y="412">Inicio</text>
        <text x="58" y="458">Servicios</text>
      </g>
      <g stroke="#cfdeec" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M26 159l9-5 9 5v10l-9 5-9-5z M26 159l9 5 9-5m-9 5v10" />
        <path d="M25 203h7l3 3h10v12H25z M25 216l4-6h16" />
        <path stroke="#80e7c2" d="M31 248h-4v18h16v-18h-4m-7-2h6v4h-6z M31 255h8m-8 5h5" />
        <path d="M26 293v18h19m-13-5v-5m5 5v-12m5 12v-8 M25 405l10-9 10 9m-17-2v12h14v-12" />
        <path d="M27 446h16v14H27z M31 446v-4h8v4 M27 452h16" />
      </g>

      <rect x="209" width="751" height="76" fill="white" />
      <text x="244" y="49" fontSize="30" fontWeight="700">Solicitudes</text>
      <path d="M649 38l5 5 11-12" stroke="#087b61" strokeWidth="2.5" fill="none" />
      <text x="675" y="44" fill="#087b61">Al día</text>
      <g fill="white" stroke="#cfdbe1" strokeWidth="1.5">
        <rect x="755" y="16" width="165" height="44" rx="10" />
        <rect x="245" y="151" width="414" height="49" rx="10" />
        <rect x="671" y="151" width="249" height="49" rx="10" />
        <rect x="245" y="219" width="675" height="187" rx="16" />
        <rect x="245" y="422" width="675" height="90" rx="16" />
      </g>
      <path d="M796 36a9 9 0 1 0-1 7m1-14v7h-7" fill="none" stroke="#143146" strokeWidth="2" />
      <text x="808" y="44" fontWeight="600">Actualizar</text>
      <g fill="#53697b">
        <text x="245" y="127" fontSize="20">2 solicitudes · 1 nueva</text>
        <text x="294" y="182">Buscar por nombre, tipo o producto</text>
        <text x="690" y="182">Todos los estados</text>
        <text x="313" y="288">Cotización · WhatsApp</text>
        <text x="313" y="490">Cotización · Correo</text>
      </g>
      <g fill="none" stroke="#506779" strokeWidth="2.2" strokeLinejoin="round">
        <circle cx="270" cy="174" r="8" />
        <path d="M276 180l6 6 M881 173l7 7 7-7" />
        <path d="M271 272l2-8a12 12 0 1 1 5 6z M271 456h24v18h-24z M271 457l12 9 12-9" />
      </g>
      <g fontSize="22" fontWeight="700">
        <text x="313" y="262">Proyecto residencial</text>
        <text x="313" y="464">Proyecto comercial</text>
      </g>
      <rect x="637" y="245" width="140" height="38" rx="19" fill="#d9f6ec" />
      <rect x="637" y="448" width="112" height="38" rx="19" fill="#e1eeff" />
      <circle cx="657" cy="264" r="4" fill="#057c61" />
      <circle cx="657" cy="467" r="4" fill="#2566b1" />
      <text x="671" y="270" fill="#06644f" fontWeight="700">En gestión</text>
      <text x="671" y="473" fill="#205b9e" fontWeight="700">Nueva</text>
      <path d="M269 307H895" stroke="#dce6eb" />
      <g fontSize="19">
        <text x="271" y="345">1 × Kit fotovoltaico Off-Grid de 4000 W</text>
        <text x="271" y="380">2 × Panel solar fotovoltaico</text>
      </g>
    </svg>
  );
}
