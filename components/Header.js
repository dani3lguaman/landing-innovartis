"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV, WA_LINK, WA_ASESORIA, WA_NUMBER_DISPLAY, WA_TEL_INTL } from "./constants";

// Cabecera estilo AQUABEC v2: franja de datos + barra blanca con logo + barra navy con las páginas.
// 30-nov-2026: en el celular, botones de WhatsApp y de llamar al lado del menú (antes solo quedaba «☰»).
// Único número: el de ventas, WA_NUMBER / WA_TEL_INTL de constants.js.

const WA_PATH =
  "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12.004 2C6.48 2 2 6.478 2 12c0 1.764.46 3.484 1.336 5.001L2 22l5.117-1.312A9.96 9.96 0 0 0 12.004 22C17.525 22 22 17.522 22 12S17.525 2 12.004 2zm0 18.16a8.13 8.13 0 0 1-4.15-1.137l-.297-.177-3.037.779.81-2.96-.194-.304A8.13 8.13 0 0 1 3.84 12c0-4.502 3.662-8.16 8.164-8.16 4.5 0 8.16 3.658 8.16 8.16s-3.66 8.16-8.16 8.16z";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const path = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);


  const isActive = (href) => (href === "/" ? path === "/" : path?.startsWith(href));

  return (
    <header className={`sticky top-0 z-50 bg-white ${scrolled ? "shadow-[0_2px_16px_rgba(44,74,99,0.12)]" : ""}`}>
      {/* Franja de datos */}
      <div className="hidden md:block bg-paper-soft border-b border-line text-[12.5px] text-ink-soft">
        <div className="max-w-[1200px] mx-auto px-6 h-9 flex items-center justify-between">
          <p>Agencia de marketing · Quito, Ecuador · Atendemos todo el país</p>
          <div className="flex items-center gap-6">
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="hover:text-accent-deep">
              WhatsApp {WA_NUMBER_DISPLAY}
            </a>
            <a href="mailto:innuevate@gmail.com" className="hover:text-accent-deep">
              innuevate@gmail.com
            </a>
            <a href="/planes" className="bg-navy text-white px-3 h-9 inline-flex items-center font-semibold">
              Ver planes
            </a>
          </div>
        </div>
      </div>

      {/* Logo + acciones */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 h-[68px] flex items-center justify-between gap-2 md:gap-6">
        <Link href="/" className="text-[19px] min-[400px]:text-[21px] md:text-[24px] font-extrabold tracking-[0.06em] text-navy shrink-0" aria-label="INNOVARTIS, inicio">
          <span className="text-accent">INNOV</span>ARTIS
        </Link>
        <div className="hidden md:flex items-center gap-5">
          <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="text-[14px] font-semibold text-navy hover:text-accent-deep">
            {WA_NUMBER_DISPLAY}
          </a>
          <a href={WA_ASESORIA} target="_blank" rel="noopener noreferrer" className="btn-solid !py-2.5 !px-6">
            Quiero mi asesoría gratis
          </a>
        </div>
        {/* Celular: WhatsApp + llamar, siempre a la vista */}
        <div className="md:hidden flex items-center gap-1.5 ml-auto">
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Escribir por WhatsApp al ${WA_NUMBER_DISPLAY}`}
            className="inline-flex items-center gap-1.5 h-9 px-2.5 min-[360px]:px-3 rounded-full bg-wa text-white text-[13px] font-semibold"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 shrink-0" aria-hidden="true">
              <path d={WA_PATH} />
            </svg>
            <span className="max-[359px]:sr-only">WhatsApp</span>
          </a>
          <a
            href={`tel:${WA_TEL_INTL}`}
            aria-label={`Llamar al ${WA_NUMBER_DISPLAY}`}
            className="inline-flex items-center gap-1.5 h-9 px-2.5 min-[400px]:px-3 rounded-full border border-navy text-navy text-[13px] font-semibold"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 shrink-0" aria-hidden="true">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            <span className="hidden min-[400px]:inline">Llamar</span>
          </a>
        </div>
        <button
          className="md:hidden text-navy text-[24px] leading-none w-10 h-10 shrink-0"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* Barra de páginas */}
      <nav className="hidden md:block bg-navy" aria-label="Páginas">
        <ul className="max-w-[1200px] mx-auto px-6 flex items-center justify-center gap-1">
          {NAV.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                aria-current={isActive(l.href) ? "page" : undefined}
                className={`inline-flex items-center gap-1.5 px-3.5 h-11 text-[13.5px] font-semibold transition-colors ${
                  isActive(l.href) ? "text-white bg-white/10 shadow-[inset_0_-3px_0_#ee7b4d]" : "text-white/85 hover:text-white hover:bg-white/5"
                }`}
              >
                {l.label}
                {l.badge && <span className="badge bg-accent text-white !text-[9px] !px-1.5 !py-0.5">{l.badge}</span>}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {open && (
        <nav className="md:hidden border-t border-line bg-white px-6 py-3 flex flex-col" aria-label="Páginas">
          {NAV.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`py-3 border-b border-line text-[15px] font-semibold flex items-center gap-2 ${
                isActive(l.href) ? "text-accent-deep" : "text-navy"
              }`}
            >
              {l.label}
              {l.badge && <span className="badge bg-accent text-white !text-[9px] !px-1.5 !py-0.5">{l.badge}</span>}
            </Link>
          ))}
          <a href={WA_ASESORIA} target="_blank" rel="noopener noreferrer" className="btn-solid mt-4 mb-2">
            Quiero mi asesoría gratis
          </a>
        </nav>
      )}
    </header>
  );
}
