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

const social = document.createElement("nav");
social.className = "site-social";
social.setAttribute("aria-label", "تابع دمنا واحد على وسائل التواصل");
social.innerHTML = `
  <a href="https://www.youtube.com/@MyBloodIsYours-lf2sp/featured" target="_blank" rel="noopener noreferrer" aria-label="يوتيوب" title="يوتيوب">
    <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="4" fill="#ff0033"/><path d="m10 9 5 3-5 3z" fill="#fff"/></svg>
  </a>
  <a href="https://www.facebook.com/profile.php?id=100080237373615" target="_blank" rel="noopener noreferrer" aria-label="فيسبوك" title="فيسبوك">
    <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#0866ff"/><path d="M13.5 22v-8h2.7l.4-3h-3.1V9.2c0-.9.3-1.5 1.6-1.5h1.6V5a18 18 0 0 0-2.3-.2c-2.5 0-4 1.5-4 4.1V11H8v3h2.4v8z" fill="#fff"/></svg>
  </a>
  <a href="https://www.instagram.com/mybloodisyourslb/" target="_blank" rel="noopener noreferrer" aria-label="إنستغرام" title="إنستغرام">
    <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="#c13584" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="#c13584" stroke-width="2"/><circle cx="17.5" cy="6.7" r="1.2" fill="#c13584"/></svg>
  </a>
`;
const footer = document.querySelector(".v6-footer-bottom, footer");
if (footer) {
  footer.append(social);
} else {
  document.body.append(social);
}

loadEmergencyTicker().catch(error => console.warn("Emergency requests unavailable:", error.message));
