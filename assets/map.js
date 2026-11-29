// Schematische kaart van Blankenberge met Seafox bij het station. De namen op de kaart staan in assets/i18n/<taal>/ui.js.
import { U } from "./i18n.js";
const M = U.map;
export const MAP = `<svg viewBox="0 0 900 720" font-family="Manrope, sans-serif" role="img" aria-label="${M.alt}">
          <defs>
            <linearGradient id="m-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d3d55"/><stop offset="1" stop-color="#1b6b80"/></linearGradient>
            <pattern id="m-blocks" width="64" height="52" patternUnits="userSpaceOnUse"><rect width="64" height="52" fill="#0d2a3a"/><rect x="5" y="5" width="54" height="42" rx="5" fill="#123547"/></pattern>
          </defs>
          <rect width="900" height="720" fill="url(#m-blocks)"/>
          <rect width="900" height="178" fill="url(#m-sea)"/>
          <g fill="none" stroke="#cfe9ee" stroke-width="2" opacity=".35" stroke-linecap="round"><path d="M40 50q20-12 40 0t40 0 40 0M300 90q20-12 40 0t40 0 40 0M700 120q20-12 40 0t40 0 40 0M120 130q20-12 40 0t40 0M520 136q20-12 40 0t40 0 40 0"/></g>
          <text x="60" y="96" fill="#fff" font-size="15" letter-spacing="7" opacity=".85">${M.sea}</text>
          <path d="M0 172q150-14 300 0t300 0 300 0v52H0z" fill="#d9c193"/>
          <rect y="222" width="900" height="16" fill="#27576b"/><path d="M0 230h900" stroke="#62d6d8" stroke-width="2" stroke-dasharray="3 9"/>
          <text x="96" y="208" fill="#6b5a36" font-size="13" letter-spacing="4">${M.beach}</text>
          <text x="740" y="262" fill="#9ab3c0" font-size="12" letter-spacing="3">${M.promenade}</text>
          <g><rect x="300" y="192" width="10" height="12" fill="#ff6a3d"/><rect x="316" y="192" width="10" height="12" fill="#62d6d8"/><rect x="332" y="192" width="10" height="12" fill="#f5c451"/><rect x="348" y="192" width="10" height="12" fill="#ff6a3d"/><rect x="540" y="194" width="10" height="12" fill="#62d6d8"/><rect x="556" y="194" width="10" height="12" fill="#f5c451"/></g>
          <path d="M690 226V76" stroke="#eaf3f6" stroke-width="6"/><circle cx="690" cy="62" r="22" fill="#eaf3f6"/><circle cx="690" cy="62" r="9" fill="#ff6a3d"/>
          <text x="722" y="68" fill="#fff" font-size="16" font-weight="700" font-family="Sora, sans-serif">${M.pier}</text>
          <path d="M40 238h110v190q-60 26-110 0z" fill="#1b6b80"/><g stroke="#fff" stroke-width="3" opacity=".7"><path d="M66 280h56M66 320h56M66 360h56"/></g>
          <text x="48" y="468" fill="#62d6d8" font-size="16" font-weight="700" font-family="Sora, sans-serif">${M.marina}</text>
          <g stroke="#1c4558" stroke-width="12" fill="none" stroke-linecap="round"><path d="M455 238V470"/><path d="M190 330h660M190 420h660"/><path d="M260 238v280M650 238v280"/></g>
          <rect x="560" y="470" width="150" height="96" rx="16" fill="#14503f"/><g fill="#1f7a5e"><circle cx="596" cy="504" r="12"/><circle cx="640" cy="528" r="14"/><circle cx="676" cy="498" r="10"/></g>
          <path d="M0 640q260-30 430-30t470 34" fill="none" stroke="#62d6d8" stroke-width="4" stroke-dasharray="14 8"/>
          <text x="60" y="664" fill="#62d6d8" font-size="12" letter-spacing="3">${M.tram}</text>
          <rect x="372" y="470" width="166" height="62" rx="10" fill="#1c4558"/>
          <g stroke="#4d7385" stroke-width="3"><path d="M430 600v120M455 600v120M480 600v120"/></g><g stroke="#4d7385" stroke-width="2"><path d="M422 660h66M422 684h66M422 708h66"/></g>
          <rect x="386" y="560" width="138" height="40" rx="6" fill="#eaf3f6"/><text x="455" y="585" fill="#0a2230" font-weight="700" font-size="12" letter-spacing="4" text-anchor="middle">${M.station}</text>
          <path d="M455 440V246" fill="none" stroke="#ff6a3d" stroke-width="4" stroke-dasharray="2 10" stroke-linecap="round"/>
          <g transform="translate(476 360)"><rect width="150" height="30" rx="15" fill="#0a2230" stroke="#ff6a3d"/><text x="75" y="20" fill="#ff6a3d" font-size="11" letter-spacing="2" text-anchor="middle">${M.toBeach}</text></g>
          <text x="438" y="316" fill="#9ab3c0" font-size="11" letter-spacing="3" transform="rotate(-90 438 316)" text-anchor="middle">${M.shops}</text>
          <circle class="pulse" cx="455" cy="478" r="16" fill="#ff6a3d"/>
          <path d="M455 512c-20-24-30-38-30-52a30 30 0 0 1 60 0c0 14-10 28-30 52z" fill="#ff6a3d" stroke="#eaf3f6" stroke-width="3"/>
          <g transform="translate(441 444) scale(.7)"><path d="M6 5l9 9h10l9-9-2 17-12 12L8 22z" fill="#fdfaf4"/></g>
          <g transform="translate(296 482)"><rect width="112" height="40" rx="20" fill="#eaf3f6"/><text x="56" y="26" fill="#0a2230" font-size="17" text-anchor="middle" font-family="Sora, sans-serif" font-weight="700">Seafox</text></g>
          <g transform="translate(828 650)" fill="none" stroke="#eaf3f6" stroke-width="1.5"><circle r="30" fill="#0a2230"/><path d="M0-24l7 24-7 24-7-24z" fill="#eaf3f6"/><path d="M-24 0l24-7 24 7-24 7z" fill="#0a2230"/></g>
          <text x="828" y="610" fill="#eaf3f6" font-size="13" text-anchor="middle">N</text>
        </svg>`;
