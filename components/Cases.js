import Reveal from "./Reveal";
import Counter from "./Counter";

const cases = [
  {
    img: "/img/caso-remy.webp",
    kicker: "Extensiones de cabello · Gestión de redes",
    name: "Cabello Remy EC",
    body: "Contenido y campañas a WhatsApp para un negocio de extensiones con locales en Quito y Guayaquil: cada mensaje es una clienta preguntando por su servicio.",
    metric: { value: 9512, suffix: "", label: "conversaciones por WhatsApp en 12 meses, desde $0,32 c/u" },
    link: { href: "https://instagram.com/cabelloremyuio", label: "@cabelloremyuio" },
  },
  {
    img: "/img/caso-idefix.webp",
    kicker: "Plastics Ide · Marca creada desde cero",
    name: "Idefix",
    body: "Creamos la marca completa y producimos reels mostrando producto y aplicaciones reales.",
    metric: { value: 1000, suffix: "+", label: "reproducciones en un reel de producto" },
  },
  {
    img: "/img/caso-abbysal.webp",
    kicker: "Gastronomía · Cobertura de lanzamiento",
    name: "Abbysal Tentacle Cravings",
    body: "Cobertura del lanzamiento de local con contenido que capturó la energía del evento.",
    metric: { value: 74, suffix: "", label: "likes en el reel de lanzamiento" },
  },
];

export default function Cases() {
  return (
    <section id="casos" className="max-w-[1200px] mx-auto px-4 md:px-6 section-y">
      {/* Caso estrella: campañas + CRM */}
      <Reveal>
        <div className="border border-accent bg-white grid md:grid-cols-[1fr_1.1fr]">
          <div className="p-8 md:p-10 flex flex-col justify-center">
            <p className="kicker mb-4">Caso destacado · Campañas con CRM</p>
            <h3 className="font-heading text-navy text-[28px] leading-tight mb-4">
              De $1.000 en pauta a 50 clientes nuevos cada mes
            </h3>
            <div className="flex items-baseline gap-6 mb-5">
              <div>
                <p className="display-num text-accent-deep text-[52px] leading-none">
                  <Counter value={700} />
                </p>
                <p className="text-[13px] text-ink-soft mt-1">leads captados</p>
              </div>
              <div>
                <p className="display-num text-accent-deep text-[52px] leading-none">
                  <Counter value={50} />
                </p>
                <p className="text-[13px] text-ink-soft mt-1">clientes cerrados al mes</p>
              </div>
            </div>
            <p className="text-[15px] leading-[1.8] text-ink-soft">
              Con <strong className="text-ink">$1.000 de pauta</strong> generamos ≈700 leads y 50
              cierres mensuales, cada contacto con seguimiento ordenado en HubSpot CRM.{" "}
              <strong className="text-ink">El método no cambia según el rubro:</strong> lo aplicamos en salud,
              servicios, industria, retail y educación.
            </p>
          </div>
          <figure className="plate !border-0 !border-l border-line m-0">
            <img src="/img/caso-academia.webp" alt="Cuenta de TikTok del cliente con videos de cientos de miles de vistas" />
          </figure>
        </div>
      </Reveal>

      {/* Caso real con captura del Administrador de anuncios (27-oct-2026). El importe gastado va tapado: es dato del cliente. */}
      <Reveal>
        <div className="mt-8 border border-accent bg-white grid md:grid-cols-[1fr_1.1fr]">
          <div className="p-8 md:p-10 flex flex-col justify-center">
            <p className="kicker mb-4">Caso real · Venta de lotes en el sur de Quito</p>
            <h3 className="font-heading text-navy text-[28px] leading-tight mb-4">
              4 lotes vendidos en un mes con campañas a WhatsApp
            </h3>
            <div className="flex items-baseline gap-6 mb-5">
              <div>
                <p className="display-num text-accent-deep text-[52px] leading-none">
                  <Counter value={194} />
                </p>
                <p className="text-[13px] text-ink-soft mt-1">conversaciones por WhatsApp</p>
              </div>
              <div>
                <p className="display-num text-accent-deep text-[52px] leading-none">$0,27</p>
                <p className="text-[13px] text-ink-soft mt-1">por conversación</p>
              </div>
            </div>
            <p className="text-[15px] leading-[1.8] text-ink-soft">
              <strong className="text-ink">Horizonte Andino</strong> vende lotes en el sur de Quito. Con fotos reales
              del terreno, su página web y una campaña directa a WhatsApp, del 1 al 27 de octubre llegaron 194
              conversaciones y, según la clienta, <strong className="text-ink">4 lotes vendidos</strong>. Meta reporta un
              costo por conversación <strong className="text-ink">56 % más bajo</strong> que el de anunciantes parecidos.
            </p>
          </div>
          <figure className="plate !border-0 !border-l border-line m-0 flex flex-col justify-center">
            <img
              src="/portafolio/ads/horizonte-andino-oct.webp"
              alt="Captura real del Administrador de anuncios: 194 conversaciones a $0,27 entre el 1 y el 27 de octubre de 2026"
            />
            <figcaption className="px-5 py-3 text-[11.5px] leading-relaxed text-ink-soft border-t border-line">
              Captura del Administrador de anuncios del cliente, del 1 al 27 de octubre de 2026. Tapamos el importe
              gastado: es dato del cliente.
            </figcaption>
          </figure>
        </div>
      </Reveal>

      {/* Caso real con captura del Administrador de anuncios (25-nov-2026). Importe gastado tapado: es dato del cliente. */}
      <Reveal>
        <div className="mt-8 border border-accent bg-white grid md:grid-cols-[1fr_1.1fr]">
          <div className="p-8 md:p-10 flex flex-col justify-center">
            <p className="kicker mb-4">Caso real · Celulares a crédito en el sur de Quito</p>
            <h3 className="font-heading text-navy text-[28px] leading-tight mb-4">
              180 conversaciones por WhatsApp en cinco días
            </h3>
            <div className="flex items-baseline gap-6 mb-5">
              <div>
                <p className="display-num text-accent-deep text-[52px] leading-none">
                  <Counter value={180} />
                </p>
                <p className="text-[13px] text-ink-soft mt-1">conversaciones por WhatsApp</p>
              </div>
              <div>
                <p className="display-num text-accent-deep text-[52px] leading-none">$0,07</p>
                <p className="text-[13px] text-ink-soft mt-1">por conversación</p>
              </div>
            </div>
            <p className="text-[15px] leading-[1.8] text-ink-soft">
              <strong className="text-ink">Créditos Express</strong> vende celulares a crédito en Guamaní, al sur de Quito.
              Con un reel y una campaña directa a su WhatsApp, en su primer mes (10 de noviembre al 10 de diciembre) llegaron{" "}
              <strong className="text-ink">773 conversaciones</strong>, a $0,08 cada una.
            </p>
          </div>
          <figure className="plate !border-0 !border-l border-line m-0 flex flex-col justify-center">
            <img
              src="/portafolio/ads/creditos-express-dic.webp"
              alt="Captura real del Administrador de anuncios: 773 conversaciones entre el 10 de noviembre y el 10 de diciembre de 2026"
            />
            <figcaption className="px-5 py-3 text-[11.5px] leading-relaxed text-ink-soft border-t border-line">
              Captura del Administrador de anuncios del cliente, del 10 de noviembre al 10 de diciembre de 2026.
            </figcaption>
          </figure>
        </div>
      </Reveal>

      {/* Caso real: Deco Mundo noviembre (2-nov a 1-dic-2026), captura del 2-dic. Importe gastado tapado. */}
      <Reveal>
        <div className="mt-8 border border-accent bg-white grid md:grid-cols-[1fr_1.1fr]">
          <div className="p-8 md:p-10 flex flex-col justify-center">
            <p className="kicker mb-4">Caso real · Noviembre 2026 · Pisos y decoración</p>
            <h3 className="font-heading text-navy text-[28px] leading-tight mb-4">
              1.073 conversaciones en un mes, y la última semana creció 73 %
            </h3>
            <div className="flex items-baseline gap-6 mb-5">
              <div>
                <p className="display-num text-accent-deep text-[52px] leading-none">
                  <Counter value={1073} />
                </p>
                <p className="text-[13px] text-ink-soft mt-1">conversaciones por WhatsApp</p>
              </div>
              <div>
                <p className="display-num text-accent-deep text-[52px] leading-none">$0,19</p>
                <p className="text-[13px] text-ink-soft mt-1">por conversación</p>
              </div>
            </div>
            <p className="text-[15px] leading-[1.8] text-ink-soft">
              En noviembre, <strong className="text-ink">Deco Mundo</strong> recibió{" "}
              <strong className="text-ink">1.073 conversaciones</strong> por WhatsApp, a $0,19 cada una. Entre el 22 y el
              24 de noviembre ajustamos la campaña. La semana siguiente, del 25 de noviembre al 1 de diciembre, pasó de 33 a{" "}
              <strong className="text-ink">57 conversaciones diarias</strong>: un 73 % más.
            </p>
          </div>
          <figure className="plate !border-0 !border-l border-line m-0 flex flex-col justify-center">
            <img
              src="/portafolio/ads/deco-mundo-nov.webp"
              alt="Captura real del Administrador de anuncios: 1.073 conversaciones a $0,19 entre el 2 de noviembre y el 1 de diciembre de 2026, con el salto después del 24 de noviembre"
            />
            <figcaption className="px-5 py-3 text-[11.5px] leading-relaxed text-ink-soft border-t border-line">
              Captura del Administrador de anuncios del cliente, del 2 de noviembre al 1 de diciembre de 2026. Las marcas
              sobre el 24 de noviembre son nuestros ajustes. Tapamos el importe gastado: es dato del cliente.
            </figcaption>
          </figure>
        </div>
      </Reveal>

      {/* Noviembre 2026: más resultados reales (capturas del 2-dic, importe tapado). */}
      <Reveal>
        <div className="mt-8">
          <p className="kicker mb-4">Más resultados de noviembre 2026 · capturas reales del Administrador de anuncios</p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { img: "home-play-nov", t: "Home Play · electrodomésticos a crédito", n: "894 conversaciones", c: "$0,31 c/u", d: "Del 2 de noviembre al 1 de diciembre; cerró el mes en su pico." },
              { img: "creditos-express-nov", t: "Créditos Express · celulares a crédito", n: "417 conversaciones", c: "$0,08 c/u", d: "En 11 días desde que arrancó la campaña, con picos de 60 al día." },
              { img: "inyecpro-nov", t: "InyecPro · fábrica de plásticos", n: "304 conversaciones", c: "$0,34 c/u", d: "Unos 10 clientes al día escribiendo durante todo el mes." },
              { img: "pachy-dic", t: "Pachy / DeepClean · campaña en alto rendimiento", n: "820 conversaciones", c: "$0,38 c/u", d: "Del 12 de noviembre al 17 de diciembre, con la campaña marcada «Rendimiento alto» por Meta. Es lo que podemos hacer para su negocio." },
              { img: "maderas-nov", t: "Maderas Alemanas · piso flotante", n: "48 conversaciones", c: "de 1 a 11 chats al día", d: "Campaña nueva: en su primera semana completa multiplicó los mensajes diarios." },
              { img: "auto-spa-nov", t: "Auto Spa · lavado de autos", n: "224 conversaciones", c: "$0,27 c/u", d: "Estable todo el mes y cerró en su máximo." },
            ].map((x) => (
              <figure key={x.img} className="plate border border-line bg-white m-0 flex flex-col">
                <img src={`/portafolio/ads/${x.img}.webp`} alt={`Captura real del Administrador de anuncios: ${x.t}, ${x.n} a ${x.c}, noviembre 2026`} />
                <figcaption className="px-5 py-4 border-t border-line">
                  <p className="font-heading text-navy text-[17px] leading-tight">{x.t}</p>
                  <p className="text-accent-deep font-semibold text-[15px] mt-1">{x.n} · {x.c}</p>
                  <p className="text-[12.5px] text-ink-soft mt-1">{x.d} Tapamos el importe gastado: es dato del cliente.</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Caso real con captura del Administrador de anuncios (23-nov-2026). Importe gastado tapado: es dato del cliente. */}
      <Reveal>
        <div className="mt-8 border border-accent bg-white grid md:grid-cols-[1fr_1.1fr]">
          <div className="p-8 md:p-10 flex flex-col justify-center">
            <p className="kicker mb-4">Caso real · Pisos y decoración en Portoviejo y Santo Domingo</p>
            <h3 className="font-heading text-navy text-[28px] leading-tight mb-4">
              1.441 conversaciones por WhatsApp en seis semanas
            </h3>
            <div className="flex items-baseline gap-6 mb-5">
              <div>
                <p className="display-num text-accent-deep text-[52px] leading-none">
                  <Counter value={1441} />
                </p>
                <p className="text-[13px] text-ink-soft mt-1">conversaciones por WhatsApp</p>
              </div>
              <div>
                <p className="display-num text-accent-deep text-[52px] leading-none">$0,23</p>
                <p className="text-[13px] text-ink-soft mt-1">por conversación</p>
              </div>
            </div>
            <p className="text-[15px] leading-[1.8] text-ink-soft">
              <strong className="text-ink">Deco Mundo</strong> vende pisos, planchas PVC y decoración en sus tiendas de
              Portoviejo y Santo Domingo. Con reels de sus propias instalaciones y una campaña por ciudad directa al
              WhatsApp de cada tienda, del 11 de octubre al 23 de noviembre llegaron{" "}
              <strong className="text-ink">1.441 conversaciones</strong>, a $0,23 cada una. Solo Portoviejo sumó 1.216, a $0,18.
            </p>
          </div>
          <figure className="plate !border-0 !border-l border-line m-0 flex flex-col justify-center">
            <img
              src="/portafolio/ads/deco-mundo-oct-nov.webp"
              alt="Captura real del Administrador de anuncios: 1.441 conversaciones a $0,23 entre el 11 de octubre y el 23 de noviembre de 2026"
            />
            <figcaption className="px-5 py-3 text-[11.5px] leading-relaxed text-ink-soft border-t border-line">
              Captura del Administrador de anuncios del cliente, del 11 de octubre al 23 de noviembre de 2026. Tapamos el
              importe gastado: es dato del cliente.
            </figcaption>
          </figure>
        </div>
      </Reveal>

      {/* Caso real con captura del Administrador de anuncios (28-oct-2026). El importe gastado va tapado: es dato del cliente. */}
      <Reveal>
        <div className="mt-8 border border-accent bg-white grid md:grid-cols-[1fr_1.1fr]">
          <div className="p-8 md:p-10 flex flex-col justify-center">
            <p className="kicker mb-4">Caso real · Tecnología a crédito en Quito</p>
            <h3 className="font-heading text-navy text-[28px] leading-tight mb-4">
              303 conversaciones por WhatsApp en 10 días
            </h3>
            <div className="flex items-baseline gap-6 mb-5">
              <div>
                <p className="display-num text-accent-deep text-[52px] leading-none">
                  <Counter value={303} />
                </p>
                <p className="text-[13px] text-ink-soft mt-1">conversaciones por WhatsApp</p>
              </div>
              <div>
                <p className="display-num text-accent-deep text-[52px] leading-none">$0,21</p>
                <p className="text-[13px] text-ink-soft mt-1">por conversación</p>
              </div>
            </div>
            <p className="text-[15px] leading-[1.8] text-ink-soft">
              <strong className="text-ink">Home Play</strong> vende tecnología, línea blanca y motos a crédito, con pagos
              semanales, en sus dos locales de Quito. Con dos piezas gráficas y una campaña directa a WhatsApp, del 19 al
              28 de octubre llegaron <strong className="text-ink">303 conversaciones</strong>, a $0,21 cada una.
            </p>
          </div>
          <figure className="plate !border-0 !border-l border-line m-0 flex flex-col justify-center">
            <img
              src="/portafolio/ads/home-play-oct.webp"
              alt="Captura real del Administrador de anuncios: 303 conversaciones a $0,21 entre el 19 y el 28 de octubre de 2026"
            />
            <figcaption className="px-5 py-3 text-[11.5px] leading-relaxed text-ink-soft border-t border-line">
              Captura del Administrador de anuncios del cliente, del 19 al 28 de octubre de 2026. Tapamos el importe
              gastado: es dato del cliente.
            </figcaption>
          </figure>
        </div>
      </Reveal>

      <div className="mt-8 grid md:grid-cols-2 gap-6">
        {cases.map((c, i) => (
          <Reveal key={c.name} delay={i * 90}>
            <article className="group border border-line bg-white h-full flex flex-col hover:border-accent transition-colors">
              <figure className="plate card-zoom !border-0 !border-b border-line">
                <img src={c.img} alt={`Evidencia real del caso ${c.name}`} />
              </figure>
              <div className="p-7 flex flex-col flex-1">
                <p className="kicker !text-[10.5px] mb-2">{c.kicker}</p>
                <h3 className="font-heading text-navy text-[24px] mb-2.5">{c.name}</h3>
                <p className="text-[14.5px] leading-[1.75] text-ink-soft flex-1">{c.body}</p>
                <div className="mt-5 pt-4 border-t border-line flex items-baseline gap-2.5">
                  <span className="display-num text-accent-deep text-[30px] leading-none">
                    <Counter value={c.metric.value} suffix={c.metric.suffix} />
                  </span>
                  <span className="text-[12.5px] text-ink-soft">{c.metric.label}</span>
                </div>
                {c.link && (
                  <a
                    href={c.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline mt-3 text-[13.5px] text-accent-deep w-fit"
                  >
                    {c.link.label}
                  </a>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <p className="mt-8 text-[14px] text-ink-soft italic border border-line bg-paper-soft px-6 py-4">
          Y más casos documentados: Pachy Limpieza, InyecPro, Damavid Aqua y otros clientes con
          resultados y evidencia disponibles.
        </p>
      </Reveal>
    </section>
  );
}
