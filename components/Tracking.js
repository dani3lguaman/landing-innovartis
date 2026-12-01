"use client";

// Medición de la web (1-dic-2026).
// - Etiqueta de Google GTM-NPWN7XDG: la creó Google Ads (cuenta 752-711-0613) y adentro trae AW-18597640647.
// - Píxel de Meta «Innovartis web» 2450353552041550 (negocio de la agencia).
// - Cada clic a WhatsApp o a «Llamar» se manda como evento: clic_whatsapp / clic_llamar en Google y Contact en Meta.
import Script from "next/script";
import { useEffect } from "react";

const GOOGLE_TAG = "GTM-NPWN7XDG";
const META_PIXEL = "2450353552041550";
// GA4 «InnovArtis web» = G-8C0C47B3M4: se carga desde la misma etiqueta GTM-NPWN7XDG (destino agregado en Google).
const ADS_CONVERSION = "AW-18597640647/UAm0CJOh-sIdEMfzhaRF";

export default function Tracking() {
  useEffect(() => {
    function onClick(e) {
      const a = e.target?.closest?.("a[href]");
      if (!a) return;
      const href = a.getAttribute("href") || "";
      let evento = null;
      if (/wa\.me|api\.whatsapp\.com|whatsapp:\/\//i.test(href)) evento = "clic_whatsapp";
      else if (href.startsWith("tel:")) evento = "clic_llamar";
      if (!evento) return;
      const pagina = window.location.pathname;
      try {
        window.gtag?.("event", evento, { link_url: href.split("?")[0], page_path: pagina });
        // Conversión de Google Ads «Clic WhatsApp web» (categoría Contacto, recuento «Una»).
        window.gtag?.("event", "conversion", { send_to: ADS_CONVERSION });
      } catch {}
      try {
        window.fbq?.("track", "Contact", { content_name: evento, page: pagina });
      } catch {}
    }
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return (
    <>
      <Script
        id="google-tag-src"
        src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_TAG}`}
        strategy="afterInteractive"
      />
      <Script id="google-tag" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
gtag('config', '${GOOGLE_TAG}');`}
      </Script>
      <Script id="meta-pixel" strategy="afterInteractive">
        {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${META_PIXEL}');
fbq('track', 'PageView');`}
      </Script>
    </>
  );
}
