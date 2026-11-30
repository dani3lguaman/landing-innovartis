import SectionTitle from "./SectionTitle";
import Tilt from "./Tilt";
import { WA_NUMBER } from "./constants";

// Destacados de la portada y de /planes (fuente: agencia/comercial/proforma/oferta-vigente.md).
// 30-nov-2026 (Daniel): la promo de noviembre (web de regalo hasta el vie 27-nov) VENCIÓ y en diciembre NO hay web
// de regalo (oferta-diciembre-BORRADOR.md, variante B). El regalo de cliente nuevo es 2 posts el primer mes.
// Básico de cliente nuevo (desde el 24-nov): 2 posts estáticos + 1 carrusel + 2 videos (≤45 s) + 2 posts de regalo
// solo el primer mes. USD 130 con material del cliente · USD 160 con 1 h de grabación. Sin IVA, mes a mes.
// Candados: el Básico es Facebook e Instagram (sin TikTok); nunca prometer números de resultados.
// Sin fechas calculadas en el render: si vuelve una promo con fecha, se quita del código cuando vence.

const wa = (t) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(t)}`;

const CARDS = [
  {
    tag: "Cliente nuevo",
    title: "2 posts de regalo el primer mes",
    body: "Al empezar el plan Básico, el primer mes recibe 2 posts más, sin costo, además de las piezas del plan.",
    img: "/portafolio/metallum/d-post-propuesta.webp",
    alt: "Post para redes de Metallum hecho por InnovArtis",
    href: wa("Hola InnovArtis, quiero información del plan Básico con los 2 posts de regalo del primer mes."),
  },
  {
    tag: "Nuevo servicio",
    title: "Google Ads",
    body: "Aparece cuando te buscan en Google. Campañas de búsqueda que llevan a tu WhatsApp o a una llamada.",
    img: "/portafolio/webs/fisioclub-quito-escritorio.webp",
    alt: "Página web de FisioClub Quito, cliente de Google Ads",
    href: "/google-ads",
  },
  {
    tag: "Plan más pedido",
    title: "Básico: USD 130 / 160",
    body: "2 posts estáticos, 1 carrusel y 2 videos cortos al mes, con 2 campañas en Meta Ads hacia el WhatsApp de su negocio. Sin IVA, mes a mes.",
    img: "/portafolio/medcentral/d-post-1.webp",
    alt: "Post para redes de MedCentral del plan Básico",
    href: "/planes",
  },
];

export default function OfertaMes({ id = "oferta" }) {
  return (
    <section id={id} className="section-y">
      <div className="max-w-[1200px] mx-auto px-6">
        <SectionTitle
          kicker="Destacados"
          title="Promociones y destacados"
          action={
            <a href="/planes" className="text-[14px] font-bold text-navy hover:text-accent-deep">
              Ver todos los planes →
            </a>
          }
        >
          <p>
            USD 130 al mes con su material o USD 160 con 1 hora de grabación en su negocio. Sin IVA y sin permanencia:
            el contrato es mes a mes.
          </p>
        </SectionTitle>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CARDS.map((c) => (
            <Tilt key={c.title}>
            <a
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="group relative block h-[340px] rounded-2xl overflow-hidden shadow-[0_8px_24px_rgba(44,74,99,0.14)]"
            >
              <img
                src={c.img}
                alt={c.alt}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-darker via-navy-darker/70 to-navy-darker/10" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <span className="badge bg-accent text-white mb-3">{c.tag}</span>
                <h3 className="text-[21px] font-extrabold leading-tight mb-2">{c.title}</h3>
                <p className="text-[13.5px] leading-[1.6] text-white/85">{c.body}</p>
              </div>
            </a>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  );
}
