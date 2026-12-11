import { loadEmergencyTicker } from "./emergency-ticker.js?v=5";

const template = document.createElement("template");
template.innerHTML = `
<header class="v6-nav site-header" dir="ltr">
  <a class="v6-brand" href="index.html">
    <img src="assets/logo-64.png" alt="My Blood Is Yours logo">
    <span>
      <strong>My Blood Is Yours</strong>
      <small>دمنا واحد</small>
    </span>
  </a>

  <button class="v6-menu"
          type="button"
          aria-label="Open menu"
          aria-expanded="false"
          aria-controls="v6NavLinks">
    ☰
  </button>

<nav id="v6NavLinks" class="v6-nav-links">
    <a href="index.html#how">How It Works</a>
    <a href="index.html#coverage">Lebanon Coverage</a>
    <a href="index.html#supporters">Supporters</a>
    <a href="about.html">About</a>
    <a href="contact.html">Contact</a>
    <a href="emergency-request.html" lang="ar">أضف حالة طارئة</a>
    <a class="v6-nav-cta" href="search-wizard.html">Find Blood Donor</a>
  </nav>
</header>
  <section id="emergencyTicker" class="v6-shell urgent-ticker" hidden lang="ar" dir="rtl" aria-label="الحالات الطارئة">
    <strong>حالات طارئة</strong>
    <div class="urgent-ticker-window">
      <div id="emergencyItems" class="urgent-ticker-items"></div>
    </div>
  </section>
  <dialog id="emergencyDetails" class="urgent-details" lang="ar" dir="rtl" aria-labelledby="emergencyTitle">
    <h2 id="emergencyTitle">تفاصيل الحالة الطارئة</h2>
    <p id="emergencyInfo"></p>
    <p id="emergencyLinks"></p>
    <form method="dialog"><button class="btn btn-secondary">إغلاق</button></form>
  </dialog>
`;

const skipLink = document.querySelector("body > .skip-link");
if (skipLink) {
  skipLink.after(template.content);
} else {
  document.body.prepend(template.content);
}

const menu = document.querySelector(".site-header .v6-menu");
const nav = document.getElementById("v6NavLinks");
menu.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});

loadEmergencyTicker().catch(error => console.warn("Emergency requests unavailable:", error.message));
