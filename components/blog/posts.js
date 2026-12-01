import PostPublicidadFacebook from "./PostPublicidadFacebook";
import PostPaginaWebQuito from "./PostPaginaWebQuito";
import PostClientesWhatsApp from "./PostClientesWhatsApp";
import PostMarketingConstructoras from "./PostMarketingConstructoras";
import PostGoogleAdsEmpresas from "./PostGoogleAdsEmpresas";

// Guías del blog. El orden es el del índice /blog (lo más nuevo arriba).
export const POSTS = [
  {
    slug: "marketing-para-constructoras-e-inmobiliarias-quito",
    title: "Marketing para constructoras e inmobiliarias en Quito",
    description:
      "Qué contenido y qué campañas sí mueven a un comprador de vivienda en Quito y los valles, cómo filtrar curiosos y el seguimiento que más ventas pierde.",
    seoTitle: "Marketing para constructoras e inmobiliarias en Quito",
    seoDescription:
      "Contenido de obra, campañas en Meta y Google y filtro por WhatsApp: qué funciona para vender proyectos inmobiliarios en Quito y los valles.",
    kicker: "Inmobiliario",
    date: "2026-12-01",
    readingMinutes: 6,
    ctaTitulo: "¿Revisamos cómo se está vendiendo tu proyecto?",
    Body: PostMarketingConstructoras,
  },
  {
    slug: "google-ads-para-empresas-ecuador",
    title: "Google Ads para empresas en Ecuador: cuándo conviene y cuánto cuesta",
    description:
      "Para empresas que venden a otras empresas: cuándo anunciar en Google, cuánto cuesta en Ecuador y los 4 errores que hacen perder plata en clics que no sirven.",
    seoTitle: "Google Ads para empresas en Ecuador: costo y errores",
    seoDescription:
      "Cuándo conviene anunciar en Google si vendes a otras empresas, cuánto cuesta en Ecuador y los 4 errores que hacen perder plata en clics inútiles.",
    kicker: "Google Ads",
    date: "2026-12-01",
    readingMinutes: 5,
    ctaTitulo: "¿Tu sector tiene búsquedas suficientes en Google?",
    Body: PostGoogleAdsEmpresas,
  },
  {
    slug: "cuanto-cuesta-publicidad-facebook-ecuador",
    title: "¿Cuánto cuesta la publicidad en Facebook en Ecuador?",
    description:
      "Pauta, gestión y costo por cliente: qué compone el precio de anunciar en Facebook e Instagram en Ecuador, rangos reales y de qué depende que tu dinero rinda.",
    // seoTitle / seoDescription: solo para Google (50-60 y 140-155 caracteres); el título visible no cambia.
    seoTitle: "¿Cuánto cuesta anunciar en Facebook en Ecuador?",
    seoDescription:
      "Pauta, gestión y costo por cliente: qué compone el precio de anunciar en Facebook e Instagram en Ecuador, rangos reales y de qué depende que rinda.",
    kicker: "Publicidad",
    date: "2026-10-06",
    readingMinutes: 6,
    ctaTitulo: "¿Cuánto tendría sentido invertir en tu negocio?",
    Body: PostPublicidadFacebook,
  },
  {
    slug: "cuanto-cuesta-pagina-web-quito",
    title: "¿Cuánto cuesta una página web en Quito?",
    description:
      "Diseño, dominio y hosting explicados sin letra pequeña. Precios claros: Express $60, Profesional $120 con tu .com a tu nombre y tienda online $250.",
    kicker: "Páginas web",
    date: "2026-10-06",
    readingMinutes: 6,
    ctaTitulo: "¿Qué página necesita tu negocio?",
    Body: PostPaginaWebQuito,
  },
  {
    slug: "como-conseguir-clientes-por-whatsapp",
    title: "Cómo conseguir clientes por WhatsApp",
    description:
      "Guía práctica para negocios en Ecuador: WhatsApp Business bien configurado, campañas que llevan a tu chat, respuestas rápidas y seguimiento para no perder a nadie.",
    seoTitle: "Cómo conseguir clientes por WhatsApp en Ecuador",
    seoDescription:
      "Guía para negocios en Ecuador: WhatsApp Business bien configurado, campañas que llevan a tu chat, respuestas rápidas y seguimiento para no perder a nadie.",
    kicker: "Ventas por WhatsApp",
    date: "2026-10-06",
    readingMinutes: 6,
    ctaTitulo: "¿Revisamos cómo usas WhatsApp hoy?",
    Body: PostClientesWhatsApp,
  },
];

export function getPost(slug) {
  return POSTS.find((p) => p.slug === slug);
}

export function formatDate(iso) {
  return new Date(`${iso}T12:00:00`).toLocaleDateString("es-EC", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
