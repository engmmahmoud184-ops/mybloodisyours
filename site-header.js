import { loadEmergencyTicker } from "./emergency-ticker.js?v=6";

const template = document.createElement("template");
template.innerHTML = `
<header class="v6-nav site-header" dir="ltr">
  <a class="v6-brand" href="index.html">
    <img src="assets/logo-64.png" alt="">
    <span>
      <strong lang="ar" dir="rtl">دمنا واحد</strong>
      <small lang="en">My Blood Is Yours</small>
    </span>
  </a>

  <button class="v6-menu"
          type="button"
          aria-expanded="false"
          aria-controls="v6NavLinks">
    <span aria-hidden="true">☰</span>
    <span lang="ar" dir="rtl">القائمة</span>
    <small lang="en">Menu</small>
  </button>

  <nav id="v6NavLinks" class="v6-nav-links">
    <a href="index.html#how"><span lang="ar" dir="rtl">كيف يعمل الموقع</span><small lang="en">How It Works</small></a>
    <a href="index.html#coverage"><span lang="ar" dir="rtl">مناطق التغطية</span><small lang="en">Lebanon Coverage</small></a>
    <a href="index.html#supporters"><span lang="ar" dir="rtl">الداعمون</span><small lang="en">Supporters</small></a>
    <a href="about.html"><span lang="ar" dir="rtl">عن المشروع</span><small lang="en">About Us</small></a>
    <a href="contact.html"><span lang="ar" dir="rtl">تواصل معنا</span><small lang="en">Contact Us</small></a>
    <a href="emergencies.html"><span lang="ar" dir="rtl">الحالات الطارئة</span><small lang="en">Urgent Requests</small></a>
    <a class="v6-nav-cta" href="search-wizard.html"><span lang="ar" dir="rtl">ابحث عن متبرع</span><small lang="en">Find a Blood Donor</small></a>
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
const footer = document.createElement("footer");
footer.className = "site-footer";
footer.dir = "rtl";
footer.lang = "ar";
footer.innerHTML = `
  <div class="site-footer-grid">
    <section>
      <a class="site-footer-brand" href="index.html">
        <img src="assets/logo-64.png" alt="" width="48" height="48">
        <span><strong>دمنا واحد</strong><small lang="en">My Blood Is Yours</small></span>
      </a>
      <p>مبادرة إنسانية تربط المحتاجين إلى الدم بالمتبرعين في لبنان.</p>
    </section>
    <nav aria-label="روابط التبرع">
      <h2>التبرع بالدم</h2>
      <a href="search-wizard.html">ابحث عن متبرع</a>
      <a href="add-yourself.html">سجّل كمتبرع</a>
      <a href="emergencies.html">الحالات الطارئة</a>
      <a href="emergency-request.html">أضف حالة طارئة</a>
    </nav>
    <nav aria-label="روابط المشروع">
      <h2>عن المشروع</h2>
      <a href="about.html">عن دمنا واحد</a>
      <a href="contact.html">تواصل معنا</a>
      <a href="privacy-policy.html">سياسة الخصوصية</a>
    </nav>
    <nav aria-label="مناطق التغطية">
      <h2>مناطق التغطية</h2>
      <a href="albekaa.html">البقاع</a>
      <a href="beirut.html">بيروت</a>
      <a href="north-lebanon.html">الشمال</a>
      <a href="south-lebanon.html">الجنوب</a>
    </nav>
    <section class="site-footer-contact">
      <h2>تابعنا وتواصل معنا</h2>
      <a href="tel:+96170530939"><bdi dir="ltr">+961 70 530 939</bdi></a>
      <a href="mailto:eng.mohamad.mahmoud1986@gmail.com">راسلنا بالبريد الإلكتروني</a>
    </section>
  </div>
  <div class="site-footer-bottom">
    <span>صدقة جارية عن روح المرحومة إسعاف عمر درويش</span>
    <small dir="ltr">© <span class="site-footer-year"></span> My Blood Is Yours</small>
  </div>
`;
footer.querySelector(".site-footer-year").textContent = String(new Date().getFullYear());
footer.querySelector(".site-footer-contact").append(social);
const previousFooter = document.querySelector("footer");
if (previousFooter) previousFooter.replaceWith(footer);
else document.body.append(footer);

if (!document.getElementById("cases")) {
  loadEmergencyTicker().catch(error => console.warn("Emergency requests unavailable:", error.message));
}
