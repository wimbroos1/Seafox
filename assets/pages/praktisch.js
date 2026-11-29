// Praktische info: de vragen die gasten het vaakst stellen. Alleen publieke info.
import { initSite } from "../site.js";

import { U, setMeta } from "../i18n.js";

const R = U.prak;

const PAGE = `
  <section class="page-hero solo" data-lights>
    <div class="wrap">
      <div>
        <span class="eyebrow">${U.c.footer.practical}</span>
        <h1>${R.h1}</h1>
        <p class="lead">${R.lead}</p>
        <div class="chips">
          ${R.chips.map(([ico, text]) => `<span class="chip"><span data-icon="${ico}"></span>${text}</span>`).join("\n          ")}
        </div>
      </div>
    </div>
  </section>

  <section class="tight">
    <div class="wrap faq">
      <nav class="faq-nav" aria-label="${R.topics}">
        ${[...R.groups, { id: "contact", icon: "mail", title: U.c.footer.contact }].map((g) => `<a href="#${g.id}"><span data-icon="${g.icon}"></span>${g.title}</a>`).join("\n        ")}
      </nav>

      <div>
        ${R.groups.map((g, gi) => `<div class="faq-group" id="${g.id}">
          <h2><i data-icon="${g.icon}"></i>${g.title}</h2>
          ${g.items.map(([q, ...ps], i) => `<details${gi + i ? "" : " open"}><summary>${q}</summary><div>${ps.map((p) => `<p>${p}</p>`).join("")}</div></details>`).join("\n          ")}
        </div>`).join("\n\n        ")}

        <div class="faq-group" id="contact" style="margin-bottom:0">
          <h2><i data-icon="mail"></i>${U.c.footer.contact}</h2>
          <div class="lock">
            <i data-icon="mail"></i>
            <div>
              <h3 style="margin-bottom:6px">${R.contact.h3}</h3>
              <p>${R.contact.text('<a class="link" id="mail" href="mailto:info@seafox.be">info@seafox.be</a>')}</p>
            </div>
          </div>
          <div class="lock" style="margin-top:12px">
            <i data-icon="phone"></i>
            <div>
              <h3 style="margin-bottom:6px">${R.guests.h3}</h3>
              <p>${R.guests.text}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section>
    <div class="wrap">
      <div class="cta-card reveal">
        <span class="eyebrow">${R.cta.eyebrow}</span>
        <h2>${R.cta.h2}</h2>
        <p>${U.home.cta.text}</p>
        <a class="btn" href="./#appartementen">${U.home.cta.button} <span data-icon="arrow"></span></a>
      </div>
    </div>
  </section>

  `;

const { site, S } = await initSite("praktisch", () => PAGE);
setMeta(R.title(S.edition));
const mail = document.getElementById("mail");
mail.textContent = site.email;
mail.href = `mailto:${site.email}`;
