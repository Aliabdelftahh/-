const inWebsiteDirectory = window.location.pathname.replace(/\\/g, "/").includes("/website/");
const pagePrefix = inWebsiteDirectory ? "" : "website/";
const mediaPrefix = inWebsiteDirectory ? "./medea/" : "website/medea/";

const sharedPages = [
  ["index.html", "الرئيسية"],
  ["about.html", "من نحن"],
  ["services.html", "الخدمات"],
  ["products.html", "المنتجات"],
  ["quality.html", "الجودة"],
  ["contact.html", "تواصل معنا"]
];

function pageHref(href) {
  if (href === "index.html") {
    return inWebsiteDirectory ? "../index.html" : "index.html";
  }
  return `${pagePrefix}${href}`;
}

function pageName() {
  return window.location.pathname.split("/").pop() || "index.html";
}

function buildNavigation() {
  const current = pageName();
  return sharedPages
    .map(([href, label]) => `<a class="${current === href ? "active" : ""}" href="${pageHref(href)}">${label}</a>`)
    .join("");
}

function renderShell() {
  const header = document.querySelector("[data-site-header]");
  const footer = document.querySelector("[data-site-footer]");
  const nav = buildNavigation();

  if (header) {
    header.innerHTML = `
      <div class="topbar">
        <div class="container topbar__inner">
          <span>حلول هندسية وتصنيعية موجهة لقطاع الأعمال</span>
          <span>ساعات العمل: السبت - الخميس | 8:00 ص - 5:00 م</span>
          <span>واتساب مباشر: 01096798285</span>
        </div>
      </div>
      <div class="navbar-shell">
        <div class="container navbar__inner">
          <a class="brand" href="${pageHref("index.html")}" aria-label="الحبيب للصناعات الهندسية">
            <span class="brand-mark">
              <img src="${mediaPrefix}WhatsApp Image 2026-04-06 at 2.26.28 PM.jpeg" alt="شعار الحبيب للصناعات الهندسية" />
            </span>
            <span class="brand-text">
              <strong>الحبيب للصناعات الهندسية</strong>
              <span>تصنيع هندسي وحلول صناعية بمعايير مؤسسية</span>
            </span>
          </a>
          <nav class="nav-links" data-nav-links>${nav}</nav>
          <div class="header-actions">
            <a class="button button--ghost" href="${pageHref("contact.html")}">تواصل معنا</a>
            <a class="button button--primary" href="${pageHref("quote.html")}">اطلب عرض سعر</a>
          </div>
          <button class="mobile-toggle" type="button" data-mobile-toggle>القائمة</button>
        </div>
      </div>
    `;
  }

  if (footer) {
    footer.innerHTML = `
      <div class="container footer__grid">
        <div>
          <div class="brand" style="margin-bottom:14px;">
            <span class="brand-mark">
              <img src="${mediaPrefix}WhatsApp Image 2026-04-06 at 2.26.28 PM.jpeg" alt="شعار الحبيب للصناعات الهندسية" />
            </span>
            <span class="brand-text">
              <strong style="color:white;">الحبيب للصناعات الهندسية</strong>
              <span style="color:rgba(255,255,255,.68);">شريك موثوق للتصنيع الهندسي والحلول الصناعية</span>
            </span>
          </div>
          <p>نقدم حلولًا هندسية وتصنيعية تركز على الجودة، الدقة، والالتزام التشغيلي، مع جاهزية لتلبية احتياجات المصانع والمشروعات.</p>
        </div>
        <div><h4>روابط سريعة</h4><div class="list">${sharedPages.map(([href, label]) => `<a href="${pageHref(href)}">${label}</a>`).join("")}</div></div>
        <div><h4>الخدمات الرئيسية</h4><div class="list"><span>التصنيع الهندسي</span><span>التوريد والتركيب</span><span>التشغيل والتشكيل</span><span>الدعم الفني والصيانة</span></div></div>
        <div><h4>بيانات التواصل</h4><div class="list"><span>الهاتف: 01096798285</span><span>واتساب: 01096798285</span><span>مصر | الشرقية | العاشر من رمضان</span><a href="${pageHref("quote.html")}">طلب عرض سعر</a></div></div>
      </div>
      <div class="container footer-bottom">
        <span>© 2026 الحبيب للصناعات الهندسية. جميع الحقوق محفوظة.</span>
        <span><a href="#">سياسة الخصوصية</a> | <a href="#">الشروط والأحكام</a></span>
      </div>
      <a class="floating-whatsapp" href="https://wa.me/201096798285" aria-label="واتساب">WA</a>
    `;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  renderShell();
  const toggle = document.querySelector("[data-mobile-toggle]");
  const links = document.querySelector("[data-nav-links]");
  if (toggle && links) toggle.addEventListener("click", () => links.classList.toggle("is-open"));
});
