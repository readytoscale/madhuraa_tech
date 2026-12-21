/* =========================================================
   MADHURAA TECH — Shared layout (header, footer, modal)
   Injects consistent header/footer across all pages.
   ========================================================= */

const NAV_ITEMS = [
  { href: "index.html", label: "Home" },
  { href: "about.html", label: "About" },
  { href: "manufactures.html", label: "Manufactures" },
  { href: "projects.html", label: "Projects" },
  { href: "customers.html", label: "Customers" },
  { href: "contact.html", label: "Contact Us" }
];

const LOGO_HTML = `<img src="assets/logo/logo.jpg" alt="Madhuraa Tech logo" class="logo-img" onerror="this.style.display='none';this.nextElementSibling.style.display='inline-flex'">
  <span class="logo-fallback" aria-hidden="true" style="display:none">
    <svg viewBox="0 0 48 48" width="44" height="44"><rect x="2" y="2" width="44" height="44" rx="6" fill="#17127A"/><path d="M12 34V14l8 11 8-11v20" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="36" cy="16" r="3" fill="#fff"/></svg>
  </span>`;

const MAILTO_ENQUIRY = "mailto:madhuraatech@gmail.com?subject=Enquiry%20to%20Madhuraa%20Tech&body=Hello%20Madhuraa%20Tech%2C%0A%0AI%20would%20like%20to%20enquire%20about%20your%20engineering%20and%20automation%20solutions.%0A%0ARequirement%3A%20";

export function buildHeader() {
  const page = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  const links = NAV_ITEMS.map(n =>
    `<li><a href="${n.href}" class="nav-link${n.href.toLowerCase() === page ? ' active' : ''}">${n.label}</a></li>`
  ).join("");
  return `
  <header class="site-header" id="siteHeader">
    <div class="container header-inner">
      <a href="index.html" class="logo" aria-label="Madhuraa Tech home">
        ${LOGO_HTML}
        <span class="logo-text">
          <span class="logo-name">MADHURAA TECH</span>
          <span class="logo-sub">Industrial Automation · Hosur</span>
        </span>
      </a>
      <nav class="main-nav" id="mainNav" aria-label="Primary navigation">
        <ul class="nav-list">${links}</ul>
      </nav>
      <a href="${MAILTO_ENQUIRY}" class="btn btn-primary header-cta">Get in Touch</a>
      <button class="hamburger" id="hamburger" aria-label="Open menu" aria-expanded="false" aria-controls="mainNav">
        <span></span><span></span><span></span>
      </button>
    </div>
  </header>`;
}

export function buildFooter() {
  return `
  <footer class="site-footer">
    <div class="container footer-grid">
      <div class="footer-brand">
        ${LOGO_HTML.replace('class="logo-img"', 'class="logo-img footer-logo-img"')}
        <p class="footer-name">MADHURAA TECH</p>
        <p class="footer-tag">Industrial Low Cost Automation. More Output.</p>
        <p class="footer-loc">Hosur, Tamil Nadu, India</p>
      </div>
      <nav class="footer-col" aria-label="Quick links">
        <h4>Quick Links</h4>
        <ul>
          <li><a href="index.html">Home</a></li>
          <li><a href="about.html">About</a></li>
          <li><a href="manufactures.html">Manufactures</a></li>
          <li><a href="projects.html">Projects</a></li>
          <li><a href="customers.html">Customers</a></li>
          <li><a href="contact.html">Contact Us</a></li>
        </ul>
      </nav>
      <nav class="footer-col" aria-label="Capabilities">
        <h4>Capabilities</h4>
        <ul>
          <li><a href="manufactures.html">Automation</a></li>
          <li><a href="manufactures.html">SPM</a></li>
          <li><a href="manufactures.html">Jigs &amp; Fixtures</a></li>
          <li><a href="manufactures.html">Inspection Gauges</a></li>
          <li><a href="about.html">Reverse Engineering</a></li>
          <li><a href="about.html">Value Engineering</a></li>
        </ul>
      </nav>
      <div class="footer-col">
        <h4>Contact</h4>
        <p>Hosur, Tamil Nadu</p>
        <p><a href="tel:9003567679">9003567679</a></p>
        <p><a href="tel:9626667679">9626667679</a></p>
        <p><a href="mailto:madhuraatech@gmail.com">madhuraatech@gmail.com</a></p>
      </div>
    </div>
    <div class="footer-bottom">
     <div class="container">
  © 2026 MADHURAA TECH. All Rights Reserved.
  <span style="opacity:0.5; margin:0 4px;">|</span>
  <span style="font-size:inherit; color:inherit;">
    Crafted with precision by
    <a href="https://gentrobyte.com/"
       target="_blank"
       rel="noopener"
       title="Website developed by Gentrobyte AI Labs"
       style="position:relative; display:inline-block; color:inherit; font-weight:600; text-decoration:none; transition:color 0.3s ease;"
       onmouseover="this.style.color='#FFD1E6'; this.style.textDecoration='underline'; this.style.textDecorationColor='#FFD1E6'; this.style.textUnderlineOffset='4px';"
       onmouseout="this.style.color='inherit'; this.style.textDecoration='none';">
      Gentrobyte AI Labs
    </a>
  </span>
</div>
    </div>
  </footer>`;
}

export function buildWelcomeModal() {
  return `
  <div class="welcome-modal" id="welcomeModal" hidden role="dialog" aria-modal="true" aria-labelledby="wmTitle">
    <div class="wm-backdrop" data-close></div>
    <div class="wm-card">
      <button class="wm-close" id="wmClose" aria-label="Close welcome message">&times;</button>
      <div class="wm-logo">${LOGO_HTML.replace('class="logo-img"', 'class="logo-img wm-logo-img"')}</div>
      <p class="wm-eyebrow">Welcome to</p>
      <h2 class="wm-title" id="wmTitle">MADHURAA TECH</h2>
      <p class="wm-slogan">Industrial Low Cost Automation. More Output.</p>
      <p class="wm-msg">Welcome to Madhuraa Tech. We are ready to support your engineering and automation requirements.</p>
    </div>
  </div>`;
}

/* Mount header, footer, modal and wire up interactions */
export function mountLayout() {
  const hMount = document.getElementById("headerMount");
  const fMount = document.getElementById("footerMount");
  const mMount = document.getElementById("modalMount");
  const wm = document.createElement("div");
  wm.className = "logo-watermark";
  wm.setAttribute("aria-hidden", "true");
  wm.innerHTML = `<img src="assets/logo/logo.jpg" alt="">`;
  document.body.prepend(wm);
  if (hMount) hMount.innerHTML = buildHeader();
  if (fMount) fMount.innerHTML = buildFooter();
  if (mMount) mMount.innerHTML = buildWelcomeModal();
  initHeader();
  initWelcomeModal();
}

function initHeader() {
  const header = document.getElementById("siteHeader");
  const ham = document.getElementById("hamburger");
  const nav = document.getElementById("mainNav");
  if (!header) return;

  const onScroll = () => {
    if (window.scrollY > 30) header.classList.add("scrolled");
    else header.classList.remove("scrolled");
    const top = document.getElementById("toTop");
    if (top) {
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const threshold = Math.min(600, Math.max(220, Math.round(maxScroll * 0.5)));
      if (maxScroll > 220 && window.scrollY > threshold) top.classList.add("show");
      else top.classList.remove("show");
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (ham && nav) {
    ham.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      ham.classList.toggle("open", open);
      ham.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    });
    nav.querySelectorAll(".nav-link").forEach(a => {
      a.addEventListener("click", () => {
        nav.classList.remove("open");
        ham.classList.remove("open");
        ham.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });
  }

  const top = document.getElementById("toTop");
  if (top) {
    top.addEventListener("click", () => window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }));
  }
}

let wmTimer = null;
function initWelcomeModal() {
  const modal = document.getElementById("welcomeModal");
  if (!modal) return;

  function show() {
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => modal.classList.add("open"));
    wmTimer = setTimeout(close, 10000);
  }
  function close() {
    if (wmTimer) { clearTimeout(wmTimer); wmTimer = null; }
    modal.classList.remove("open");
    document.body.style.overflow = "";
    setTimeout(() => { modal.hidden = true; }, 300);
  }

  if (!sessionStorage.getItem("welcomeShown")) {
    sessionStorage.setItem("welcomeShown", "true");
    setTimeout(show, 400);
  }

  document.getElementById("wmClose")?.addEventListener("click", close);
  modal.querySelectorAll("[data-close]").forEach(el => el.addEventListener("click", close));
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && !modal.hidden) close();
  });
}
