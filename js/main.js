/* =========================================================
   MADHURAA TECH — Main app logic (page-aware)
   ========================================================= */
import { projects, projectTitle } from "./projects.js";
import { mountLayout } from "./layout.js";

(function(){
  "use strict";

  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const page = (location.pathname.split("/").pop() || "index.html").toLowerCase();

  /* ---------- Shared data ---------- */
  const capabilities = [
    {n:"01", t:"Low Cost Automation", d:"Affordable automation solutions that increase output without heavy capital investment.", icon:"automation"},
    {n:"02", t:"Special Purpose Machines", d:"Custom SPM built for specific operations with PLC and SCADA integration.", icon:"spm"},
    {n:"03", t:"Jigs & Fixtures", d:"Precision tooling for repeatable, accurate machining and assembly operations.", icon:"fixture"},
    {n:"04", t:"Hydraulic & Pneumatic SPM", d:"Hydraulic and pneumatic powered machines with PLC control.", icon:"hydraulic"},
    {n:"05", t:"Testing Machines & Data Logging", d:"Functional testing with monitoring, data logging and barcode printing.", icon:"testing"},
    {n:"06", t:"Conveyor Automation", d:"Material handling and conveyor-based assembly line automation.", icon:"conveyor"},
    {n:"07", t:"Machine Redesign & Reconditioning", d:"Upgrading and rebuilding existing machines for extended life and performance.", icon:"rebuild"},
    {n:"08", t:"Inspection Gauges", d:"Precision gauges and inspection fixtures for quality assurance.", icon:"gauge"}
  ];

  const icons = {
    automation:'<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/><circle cx="12" cy="12" r="4"/></svg>',
    spm:'<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="10" rx="1"/><path d="M7 8V5h10v3M9 18v3M15 18v3M12 8v10"/></svg>',
    fixture:'<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/></svg>',
    hydraulic:'<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h14M7 4v16h10V4M9 9h6M9 13h6"/></svg>',
    testing:'<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h4l3 7 4-14 3 7h4"/></svg>',
    conveyor:'<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="16" r="3"/><circle cx="19" cy="16" r="3"/><path d="M5 16h14M8 13h8l-2-6h-4z"/></svg>',
    rebuild:'<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14 6l-7 7-3 5 5-3 7-7M14 6l4 4M18 10l2-2-4-4-2 2"/></svg>',
    gauge:'<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 12l5-4M12 7v1M12 16v1M7 12h1M16 12h1"/></svg>',
    tech:'<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M15 3v18M3 9h18M3 15h18"/></svg>'
  };

  const processSteps = [
    {n:"01", t:"Understand", d:"Customer Requirement"},
    {n:"02", t:"Design", d:"Engineering & Concept"},
    {n:"03", t:"Develop", d:"Manufacturing & Assembly"},
    {n:"04", t:"Test", d:"Inspection & Validation"},
    {n:"05", t:"Deliver", d:"Committed Delivery"},
    {n:"06", t:"Support", d:"After-Sales Coordination"}
  ];

  const manufactureCats = [
    {tag:"Category 1", title:"Automation & Machines", items:[
      "Low Cost Automation","Special Purpose Machines with PLC and SCADA","Hydraulic and Pneumatic Based SPM with PLC",
      "Testing Machines with Monitoring System","Data Logging Systems","Conveyor Automation","Machine Redesign and Reconditioning"
    ]},
    {tag:"Category 2", title:"Tooling & Fixtures", items:[
      "Jigs","Fixtures","Inspection Gauges","Special Fixtures","Product Development Support"
    ]},
    {tag:"Category 3", title:"Engineering Services", items:[
      "Value Engineering","Cost Reduction","Reverse Engineering","Duplication","Machine Development"
    ]}
  ];

  const facilities = [
    "VMC",
    "CNC Turning Machine",
    "Bridgeport Milling Machine (M1TR with DRO)",
    "Union Universal Milling Machine",
    "Radial Drilling Machine (Up to Ø50)",
    "Kirlosker Lathe",
    "HMT Vertical Milling Machine",
    "Hydraulic Surface Grinding Machine",
    "Cutting Machine",
    "Welding & Spray Painting",
    "Inspection Facilities (Vernier, Micrometer, Bore Gauge)",
    "Digital Height Gauges (0–300 & 0–600 Mitutoyo)",
    "Digital Vernier Caliper (0–1000)",
    "Cast Iron Surface Table (900 × 1200)",
    "DG Set 12.5 KVA",
    "Air Compressor",
    "Cylindrical Grinding (Sister Concern, Hosur)"
  ];

  const techList = ["AutoCAD","3D Modelling","3D Printing","PLC","SCADA","Hydraulic Systems","Pneumatic Systems","Data Logging","Barcode Systems","Automation","Inspection & Measurement","Reverse Engineering"];

  const customers = [
    {n:"UNO MINDA", l:"Seating Division — All Over India", logo:"assets/customerlogo/Minda.jpg"},
    {n:"Tsugami", l:"Precision Engineering India Pvt Ltd", logo:"assets/customerlogo/tsugami.jpg"},
    {n:"Caparo Engineering", l:"Metal Division, Chennai", logo:"assets/customerlogo/capparo_engg.jpg"},
    {n:"Neel Auto / JBM Group", l:"Hosur, Bangalore, Manesar", logo:"assets/customerlogo/jbm.webp"},
    {n:"Ultraviolette", l:"Automotive Private Limited", logo:"assets/customerlogo/ultra_violette.jpg"},
    {n:"India Nippon", l:"Electricals Ltd. — Hosur", logo:"assets/customerlogo/indian_nippon.jpg"},
    {n:"Royal Enfield", l:"Chennai", logo:"assets/customerlogo/royal_enfield.png"},
    {n:"Nash Industries", l:"Chennai", logo:"assets/customerlogo/nash.png"},
    {n:"Crafts Automation", l:"Hosur & Coimbatore", logo:"assets/customerlogo/craftsmann.jpg"},
    {n:"Prakash Techno Plastic", l:"Hosur", logo:"assets/customerlogo/prakash_plastic.jpg"},
    {n:"CRI Pumps", l:"Coimbatore and Perundurai SEZ", logo:"assets/customerlogo/cri_pump.png"},
    {n:"Metalman Auto", l:"Pvt Ltd — Hosur", logo:"assets/customerlogo/metal_man.jpg"},
    {n:"Surin Automotive", l:"Ltd. — Bangalore", logo:"assets/customerlogo/surin_automotive_private_limited_logo.jpg"},
    {n:"Marathwada Auto", l:"Component — Hosur", logo:"assets/customerlogo/marathwda_logo.jpg"},
    {n:"Tonglit Autogistic", l:"Pvt Ltd — Chennai", logo:"assets/customerlogo/tonglit_autogistic_logo.jpg"},
    {n:"Suprajit Engineering", l:"Ltd — Bangalore", logo:"assets/customerlogo/suprajith.jpg"}
  ];

  const sisters = [
    {t:"M/s Technolicks", d:"Janatic Pneumatic Dealer — hydraulics, pneumatics, hardware sales & services."},
    {t:"M/s Surender Industries", d:"Associated engineering and manufacturing support."},
    {t:"M/s Tool Craft Engineers", d:"Precision tooling and engineering partner."},
    {t:"M/s Ragul Industries Pvt Ltd", d:"Hosur — extended manufacturing capability."}
  ];

  const filterCats = ["All","Automation","Testing","Welding","Drilling","Assembly","Pressing","Inspection","Machining"];

  /* ---------- Helpers ---------- */
  const $ = (s,el)=> (el||document).querySelector(s);
  const $$ = (s,el)=> Array.from((el||document).querySelectorAll(s));

  function imgCard(src, alt, label, cls){
    const wrap = document.createElement("div");
    wrap.className = (cls||"") + " placeholder";
    wrap.setAttribute("data-label", label);
    const im = document.createElement("img");
    im.src = src; im.alt = alt; im.loading = "lazy";
    im.onerror = ()=>{ im.style.display="none"; wrap.classList.add("placeholder"); };
    im.onload  = ()=>{ if(im.naturalWidth>0 && im.complete){ wrap.classList.remove("placeholder"); } };
    wrap.appendChild(im);
    return wrap;
  }

  /* ---------- Reveal on scroll ---------- */
  let revealObs;
  function observeReveal(){
    if(!revealObs){
      revealObs = new IntersectionObserver(entries=>{
        entries.forEach(en=>{
          if(en.isIntersecting){ en.target.classList.add("in"); revealObs.unobserve(en.target); }
        });
      }, {threshold:0.12, rootMargin:"0px 0px -40px 0px"});
    }
    $$(".reveal:not(.in)").forEach(el=> revealObs.observe(el));
  }

  /* ---------- Counters ---------- */
  function initCounters(){
    const nums = $$(".stat-num[data-count]");
    if(!nums.length) return;
    const obs = new IntersectionObserver(entries=>{
      entries.forEach(en=>{
        if(!en.isIntersecting) return;
        const el = en.target;
        const target = parseInt(el.dataset.count,10);
        const suffix = el.dataset.suffix || "";
        if(reducedMotion){ el.textContent = target + suffix; obs.unobserve(el); return; }
        const dur = 1400, start = performance.now();
        (function tick(now){
          const p = Math.min((now-start)/dur, 1);
          el.textContent = Math.round((1-Math.pow(1-p,3)) * target) + suffix;
          if(p < 1) requestAnimationFrame(tick);
        })(start);
        obs.unobserve(el);
      });
    }, {threshold:0.5});
    nums.forEach(n=> obs.observe(n));
  }

  /* ---------- Founder image helper ---------- */
  function founderBlock(){
    return `<div class="photo-frame" data-img="assets/founder/founder.jpg" data-alt="Dr. M. Govindan, Proprietor" data-label="Dr. M. Govindan">
      <img src="assets/founder/founder.jpg" alt="Dr. M. Govindan, Proprietor of Madhuraa Tech" loading="lazy" onerror="this.style.display='none';this.parentElement.classList.add('placeholder')">
    </div>`;
  }

  /* ---------- Static placeholders ---------- */
  function initStaticPlaceholders(){
    $$("[data-img]").forEach(el=>{
      const im = el.querySelector("img");
      if(!im) return;
      im.addEventListener("error", ()=>{ im.style.display="none"; el.classList.add("placeholder"); });
      im.addEventListener("load", ()=>{ if(im.naturalWidth>0){ el.classList.remove("placeholder"); } });
    });
  }

  /* =====================================================
     PAGE: index.html  (short homepage)
     ===================================================== */
  function renderHome(){
    /* Hero image placeholder handling */
    initStaticPlaceholders();

    /* Capability preview — 4 selected */
    const capGrid = $("#homeCapGrid");
    if(capGrid){
      capGrid.innerHTML = "";
      capabilities.slice(0,4).forEach(c=>{
        const a = document.createElement("article");
        a.className = "cap-card reveal";
        a.innerHTML = `<div class="cap-num">${c.n}</div><div class="cap-icon">${icons[c.icon]||icons.tech}</div><h3>${c.t}</h3><p>${c.d}</p>`;
        capGrid.appendChild(a);
      });
    }

    /* Featured projects — 6 */
    const featGrid = $("#homeFeatGrid");
    if(featGrid){
      featGrid.innerHTML = "";
      projects.slice(0,6).forEach(p=> featGrid.appendChild(makeProjectCard(p)));
    }

    /* Customers preview — 8 */
    const custGrid = $("#homeCustGrid");
    if(custGrid){
      custGrid.innerHTML = "";
      customers.slice(0,8).forEach(c=>{
        const card = document.createElement("div");
        card.className = "cust-card reveal";
        card.innerHTML = `<div class="cust-logo"><img src="${c.logo}" alt="${c.n} logo" loading="lazy" onerror="this.closest('.cust-card').remove()"></div><h3>${c.n}</h3><p>${c.l}</p>`;
        custGrid.appendChild(card);
      });
    }

    initCounters();
    initLightbox();
  }

  function renderProcessSteps(){
    const ps = $("#processSteps");
    if(!ps) return;
    ps.innerHTML = "";
    processSteps.forEach(s=>{
      const li = document.createElement("li");
      li.className = "process-step reveal";
      li.innerHTML = `<span class="step-num">${s.n}</span><h3>${s.t}</h3><p>${s.d}</p>`;
      ps.appendChild(li);
    });
  }

  /* =====================================================
     PAGE: about.html
     ===================================================== */
  function renderAbout(){
    initStaticPlaceholders();
    const fp = $("#founderPhoto");
    if(fp) fp.innerHTML = founderBlock();
    initStaticPlaceholders();
    renderProcessSteps();
  }

  /* =====================================================
     PAGE: manufactures.html
     ===================================================== */
  function renderManufactures(){
    /* Capability cards */
    const capGrid = $("#capGrid");
    if(capGrid){
      capGrid.innerHTML = "";
      capabilities.forEach(c=>{
        const a = document.createElement("article");
        a.className = "cap-card reveal";
        a.innerHTML = `<div class="cap-num">${c.n}</div><div class="cap-icon">${icons[c.icon]||icons.tech}</div><h3>${c.t}</h3><p>${c.d}</p>`;
        capGrid.appendChild(a);
      });
    }

    /* Manufacture categories */
    const mc = $("#manufactureCats");
    if(mc){
      mc.innerHTML = "";
      manufactureCats.forEach(c=>{
        const div = document.createElement("div");
        div.className = "mcat reveal";
        div.innerHTML = `<span class="mcat-tag">${c.tag}</span><h3>${c.title}</h3><ul>${c.items.map(i=>`<li>${i}</li>`).join("")}</ul>`;
        mc.appendChild(div);
      });
    }

    /* Process steps */
    renderProcessSteps();

    /* Facilities */
    const fg = $("#facilitiesGrid");
    if(fg){
      fg.innerHTML = "";
      facilities.forEach(f=>{
        const li = document.createElement("li");
        li.className = "fac-item reveal";
        li.textContent = f;
        fg.appendChild(li);
      });
    }

    /* Technology */
    const tg = $("#techGrid");
    if(tg){
      tg.innerHTML = "";
      techList.forEach(t=>{
        const div = document.createElement("div");
        div.className = "tech-card reveal";
        div.innerHTML = `<div class="tech-ic">${icons.tech}</div><h3>${t}</h3>`;
        tg.appendChild(div);
      });
    }

    /* Sister concerns */
    const sg = $("#sisterGrid");
    if(sg){
      sg.innerHTML = "";
      sisters.forEach(s=>{
        const div = document.createElement("div");
        div.className = "sister-card reveal";
        div.innerHTML = `<h3>${s.t}</h3><p>${s.d}</p>`;
        sg.appendChild(div);
      });
    }
  }

  /* =====================================================
     PAGE: projects.html
     ===================================================== */
  let currentFilter = "all";

  function renderProjectsPage(){
    renderFilters();
    renderProjects();
    initLightbox();
  }

  function renderFilters(){
    const wrap = $("#filters");
    if(!wrap) return;
    wrap.innerHTML = "";
    filterCats.forEach(c=>{
      const b = document.createElement("button");
      b.className = "filter-btn" + (c.toLowerCase()===currentFilter ? " active" : "");
      b.textContent = c;
      b.setAttribute("role","tab");
      b.addEventListener("click", ()=>{
        currentFilter = c.toLowerCase();
        $$("#filters .filter-btn").forEach(x=>x.classList.remove("active"));
        b.classList.add("active");
        renderProjects();
        observeReveal();
      });
      wrap.appendChild(b);
    });
  }

  function getFiltered(){
    if(currentFilter === "all") return projects;
    return projects.filter(p => Array.isArray(p.category) && p.category.includes(currentFilter));
  }

  function renderProjects(){
    const grid = $("#projectsGrid");
    if(!grid) return;
    grid.innerHTML = "";
    const filtered = getFiltered();
    if(!filtered.length){
      grid.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:var(--muted);padding:40px">No projects in this category yet.</p>`;
      return;
    }
    filtered.forEach(p=> grid.appendChild(makeProjectCard(p)));
  }

  function makeProjectCard(p){
    const title = projectTitle(p);
    const card = document.createElement("article");
    card.className = "project-card reveal";
    card.setAttribute("tabindex","0");
    card.setAttribute("role","button");
    card.setAttribute("aria-label", "Open project: " + title);
    const cat = Array.isArray(p.category) ? p.category[0] : (p.category||"project");
    const thumb = imgCard(p.image, title, title, "project-thumb");
    const catTag = document.createElement("span");
    catTag.className = "project-cat";
    catTag.textContent = cat;
    thumb.appendChild(catTag);
    const body = document.createElement("div");
    body.className = "project-body";
    body.innerHTML = `<h3>${title}</h3>`;
    card.appendChild(thumb); card.appendChild(body);
    const idx = projects.indexOf(p);
    card.addEventListener("click", ()=> openLightbox(idx));
    card.addEventListener("keydown", e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); openLightbox(idx); } });
    return card;
  }

  /* ---------- Lightbox ---------- */
  let lbIndex = 0;
  let lbWired = false;
  function initLightbox(){
    if(lbWired) return;
    const lbEl = $("#lightbox");
    if(!lbEl) return;
    lbWired = true;
    $("#lbClose")?.addEventListener("click", closeLightbox);
    $("#lbPrev")?.addEventListener("click", ()=> navLightbox(-1));
    $("#lbNext")?.addEventListener("click", ()=> navLightbox(1));
    lbEl.addEventListener("click", e=>{ if(e.target === lbEl) closeLightbox(); });
    document.addEventListener("keydown", e=>{
      if(lbEl.hidden) return;
      if(e.key === "Escape") closeLightbox();
      else if(e.key === "ArrowLeft") navLightbox(-1);
      else if(e.key === "ArrowRight") navLightbox(1);
    });
  }
  function openLightbox(idx){
    lbIndex = idx;
    const lbEl = $("#lightbox");
    lbEl.hidden = false;
    document.body.style.overflow = "hidden";
    renderLightbox();
  }
  function closeLightbox(){
    const lbEl = $("#lightbox");
    lbEl.hidden = true;
    document.body.style.overflow = "";
  }
  function navLightbox(dir){
    lbIndex = (lbIndex + dir + projects.length) % projects.length;
    renderLightbox();
  }
  function renderLightbox(){
    const p = projects[lbIndex];
    const title = projectTitle(p);
    const cat = Array.isArray(p.category) ? p.category.join(" · ") : (p.category||"project");
    const wrap = $("#lbImageWrap");
    wrap.innerHTML = "";
    wrap.className = "lb-image-wrap";
    const im = document.createElement("img");
    im.src = p.image; im.alt = title;
    im.onerror = ()=>{ im.style.display="none"; wrap.classList.add("placeholder"); wrap.setAttribute("data-label", title); };
    im.onload = ()=>{ if(im.naturalWidth>0) wrap.classList.remove("placeholder"); };
    wrap.appendChild(im);
    $("#lbCat").textContent = cat;
    $("#lbTitle").textContent = title;
    $("#lbDesc").textContent = p.desc || "Automation solution engineered for industrial application.";
  }

  /* =====================================================
     PAGE: customers.html
     ===================================================== */
  function renderBeneficiaries(){
    const grid = $("#customersGrid");
    if(!grid) return;
    grid.innerHTML = "";
    customers.forEach(c=>{
      const card = document.createElement("div");
      card.className = "cust-card reveal";
      card.innerHTML = `<div class="cust-logo"><img src="${c.logo}" alt="${c.n} logo" loading="lazy" onerror="this.closest('.cust-card').remove()"></div><h3>${c.n}</h3><p>${c.l}</p>`;
      grid.appendChild(card);
    });
  }

  /* =====================================================
     PAGE: contact.html
     ===================================================== */
  function renderContact(){
    initForm();
  }

  function initForm(){
    const form = $("#contactForm");
    if(!form) return;
    const submitBtn = $("#cf-submit");
    const whatsappBtn = $("#cf-whatsapp");
    const note = $("#formNote");
    const web3FormsKey = (import.meta.env && import.meta.env.VITE_WEB3FORMS_KEY) || "";
    let isSubmitting = false;

    function setErr(id, msg){
      const span = form.querySelector(`.err[data-for="${id}"]`);
      const input = form.querySelector(`#${id}`);
      const field = input ? input.closest(".field") : null;
      if(span) span.textContent = msg || "";
      if(field) field.classList.toggle("invalid", !!msg);
    }

    function setNote(msg, state){
      if(!note) return;
      note.textContent = msg;
      note.classList.remove("is-success", "is-error");
      if(state === "success") note.classList.add("is-success");
      else if(state === "error") note.classList.add("is-error");
    }

    function getFormData(){
      return {
        name: $("#cf-name").value.trim(),
        company: $("#cf-company").value.trim(),
        email: $("#cf-email").value.trim(),
        phone: $("#cf-phone").value.trim(),
        requirement: $("#cf-req").value.trim(),
        message: $("#cf-msg").value.trim(),
        honeypot: ($("#cf-hp") && $("#cf-hp").value.trim()) || ""
      };
    }

    function validateForm(data){
      let ok = true;
      if(!data.name){ setErr("cf-name","Please enter your name."); ok=false; } else setErr("cf-name","");
      const emailOk = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email);
      if(!data.email){ setErr("cf-email","Please enter your email."); ok=false; }
      else if(!emailOk){ setErr("cf-email","Please enter a valid email."); ok=false; }
      else setErr("cf-email","");
      const phoneOk = /^[0-9 +()\-\s]{7,}$/.test(data.phone);
      if(!data.phone){ setErr("cf-phone","Please enter your phone number."); ok=false; }
      else if(!phoneOk){ setErr("cf-phone","Please enter a valid phone number."); ok=false; }
      else setErr("cf-phone","");
      return ok;
    }

    form.addEventListener("submit", async e=>{
      e.preventDefault();
      if(isSubmitting) return;
      const data = getFormData();
      if(data.honeypot) return;
      if(!validateForm(data)) return;

      if(!web3FormsKey){
        setNote("Email delivery is awaiting Web3Forms configuration (VITE_WEB3FORMS_KEY). Please use Send via WhatsApp or email madhuraatech@gmail.com directly.", "error");
        return;
      }

      isSubmitting = true;
      if(submitBtn){ submitBtn.disabled = true; submitBtn.textContent = "Sending..."; }
      setNote("Sending your enquiry...", "");

      try{
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify({
            access_key: web3FormsKey,
            subject: "Enquiry from " + data.name + (data.company ? " (" + data.company + ")" : ""),
            from_name: data.name,
            name: data.name,
            company: data.company || "N/A",
            email: data.email,
            phone: data.phone,
            requirement: data.requirement || "N/A",
            message: data.message || "N/A"
          })
        });
        const result = await res.json();
        if(res.ok && result.success){
          setNote("Thank you! Your enquiry has been sent to Madhuraa Tech.", "success");
          form.reset();
        } else {
          setNote(result.message || "Unable to send enquiry right now. Please try WhatsApp or email madhuraatech@gmail.com.", "error");
        }
      } catch {
        setNote("Network error while sending enquiry. Please check your connection or use Send via WhatsApp.", "error");
      } finally {
        isSubmitting = false;
        if(submitBtn){ submitBtn.disabled = false; submitBtn.textContent = "Send Enquiry"; }
      }
    });

    if(whatsappBtn){
      whatsappBtn.addEventListener("click", ()=>{
        const data = getFormData();
        if(data.honeypot) return;
        if(!validateForm(data)) return;
        const lines = [
          "Hello Madhuraa Tech,",
          "I would like to submit an enquiry:",
          "",
          "Name: " + data.name,
          "Company: " + (data.company || "-"),
          "Email: " + data.email,
          "Phone: " + data.phone,
          "Requirement: " + (data.requirement || "-"),
          "Message: " + (data.message || "-")
        ];
        const waUrl = "https://wa.me/919003567679?text=" + encodeURIComponent(lines.join("\n"));
        window.open(waUrl, "_blank", "noopener,noreferrer");
        setNote("WhatsApp opened with your prefilled enquiry. Please press Send in WhatsApp to complete.", "success");
      });
    }

    form.querySelectorAll("input,textarea").forEach(el=>{
      el.addEventListener("input", ()=> setErr(el.id, ""));
    });
  }

  /* ---------- Boot ---------- */
  document.addEventListener("DOMContentLoaded", ()=>{
    mountLayout();
    const routers = {
      "index.html": renderHome,
      "about.html": renderAbout,
      "manufactures.html": renderManufactures,
      "projects.html": renderProjectsPage,
      "customers.html": renderBeneficiaries,
      "contact.html": renderContact
    };
    (routers[page] || function(){})();
    observeReveal();
  });

})();
