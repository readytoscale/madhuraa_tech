/* =========================================================
   MADHURAA TECH — Main JS
   Pure vanilla JavaScript. No dependencies.
   ========================================================= */
import { projects, projectTitle } from "./projects.js";

(function(){
  "use strict";

  /* ---------- Data ---------- */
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
    {img:"assets/facilities/milling.jpg", t:"Bridgeport Milling Machine", d:"M1TR with 0.005 micron DRO"},
    {img:"assets/facilities/milling.jpg", t:"Union Universal Milling Machine", d:"Versatile milling capability"},
    {img:"assets/facilities/drilling.jpg", t:"Radial Drilling Machine", d:"Up to Ø50"},
    {img:"assets/facilities/lathe.jpg", t:"Kirlosker Lathe", d:"Precision turning"},
    {img:"assets/facilities/milling.jpg", t:"HMT Vertical Milling Machine", d:"Vertical milling operations"},
    {img:"assets/facilities/grinding.jpg", t:"Hydraulic Surface Grinding Machine", d:"Fine surface finishing"},
    {img:"assets/facilities/cutting-machine.jpg", t:"Cutting Machine", d:"Material preparation"},
    {img:"assets/facilities/welding.jpg", t:"Welding & Spray Painting", d:"Fabrication and finishing"},
    {img:"assets/facilities/inspection.jpg", t:"Inspection Facilities", d:"Vernier, micrometer and bore gauge"},
    {img:"assets/facilities/inspection.jpg", t:"Digital Height Gauges", d:"0–300 & 0–600 Mitutoyo"},
    {img:"assets/facilities/inspection.jpg", t:"Digital Vernier Caliper", d:"0–1000 range"},
    {img:"assets/facilities/milling.jpg", t:"Cast Iron Surface Table", d:"900 × 1200"},
    {img:"assets/facilities/milling.jpg", t:"DG Set 12.5 KVA", d:"Backup power"},
    {img:"assets/facilities/milling.jpg", t:"Air Compressor", d:"Pneumatic supply"},
    {img:"assets/facilities/grinding.jpg", t:"Cylindrical Grinding", d:"Via sister concern at Hosur"}
  ];

  const techList = ["AutoCAD","3D Modelling","3D Printing","PLC","SCADA","Hydraulic Systems","Pneumatic Systems","Data Logging","Barcode Systems","Automation","Inspection & Measurement","Reverse Engineering"];

  const customers = [
    {n:"UNO MINDA", l:"Seating Division — All Over India"},
    {n:"Tsugami", l:"Precision Engineering India Pvt Ltd"},
    {n:"Caparo Engineering", l:"Metal Division, Chennai"},
    {n:"Neel Auto / JBM Group", l:"Hosur, Bangalore, Manesar"},
    {n:"Ultraviolette", l:"Automotive Private Limited"},
    {n:"India Nippon", l:"Electricals Ltd. — Hosur"},
    {n:"Royal Enfield", l:"Chennai"},
    {n:"Nash Industries", l:"Chennai"},
    {n:"Crafts Automation", l:"Hosur & Coimbatore"},
    {n:"Prakash Techno Plastic", l:"Hosur"},
    {n:"CRI Pumps", l:"Coimbatore and Perundurai SEZ"},
    {n:"Metalman Auto", l:"Pvt Ltd — Hosur"},
    {n:"Surin Automotive", l:"Ltd. — Bangalore"},
    {n:"Marathwada Auto", l:"Component — Hosur"},
    {n:"Tonglit Autogistic", l:"Pvt Ltd — Chennai"},
    {n:"Suprajit Engineering", l:"Ltd — Bangalore"}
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
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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

  /* ---------- Render capabilities ---------- */
  function renderCapabilities(){
    const grid = $("#capabilitiesGrid"); if(!grid) return;
    grid.innerHTML = "";
    capabilities.forEach(c=>{
      const a = document.createElement("article");
      a.className = "cap-card reveal";
      a.innerHTML = `<div class="cap-num">${c.n}</div>
        <div class="cap-icon">${icons[c.icon]||icons.tech}</div>
        <h3>${c.t}</h3><p>${c.d}</p>`;
      grid.appendChild(a);
    });
  }

  /* ---------- Render process ---------- */
  function renderProcess(){
    const ol = $("#processSteps"); if(!ol) return;
    ol.innerHTML = "";
    processSteps.forEach(s=>{
      const li = document.createElement("li");
      li.className = "process-step reveal";
      li.innerHTML = `<span class="step-num">${s.n}</span><h3>${s.t}</h3><p>${s.d}</p>`;
      ol.appendChild(li);
    });
  }

  /* ---------- Render manufactures ---------- */
  function renderManufactures(){
    const wrap = $("#manufactureCats"); if(!wrap) return;
    wrap.innerHTML = "";
    manufactureCats.forEach(c=>{
      const div = document.createElement("div");
      div.className = "mcat reveal";
      const items = c.items.map(i=>`<li>${i}</li>`).join("");
      div.innerHTML = `<span class="mcat-tag">${c.tag}</span><h3>${c.title}</h3><ul>${items}</ul>`;
      wrap.appendChild(div);
    });
  }

  /* ---------- Render facilities ---------- */
  function renderFacilities(){
    const grid = $("#facilitiesGrid"); if(!grid) return;
    grid.innerHTML = "";
    facilities.forEach(f=>{
      const card = document.createElement("article");
      card.className = "fac-card reveal";
      const imgWrap = imgCard(f.img, f.t, f.t, "fac-img");
      const body = document.createElement("div");
      body.className = "fac-body";
      body.innerHTML = `<h3>${f.t}</h3><p>${f.d}</p>`;
      card.appendChild(imgWrap);
      card.appendChild(body);
      grid.appendChild(card);
    });
  }

  /* ---------- Render technology ---------- */
  function renderTech(){
    const grid = $("#techGrid"); if(!grid) return;
    grid.innerHTML = "";
    techList.forEach(t=>{
      const div = document.createElement("div");
      div.className = "tech-card reveal";
      div.innerHTML = `<div class="tech-ic">${icons.tech}</div><h3>${t}</h3>`;
      grid.appendChild(div);
    });
  }

  /* ---------- Render customers ---------- */
  function renderCustomers(){
    const grid = $("#customersGrid"); if(!grid) return;
    grid.innerHTML = "";
    customers.forEach(c=>{
      const initial = c.n.charAt(0);
      const card = document.createElement("div");
      card.className = "cust-card reveal";
      card.innerHTML = `<div class="cust-logo">${initial}</div><h3>${c.n}</h3><p>${c.l}</p>`;
      grid.appendChild(card);
    });
  }

  /* ---------- Render sister concerns ---------- */
  function renderSisters(){
    const grid = $("#sisterGrid"); if(!grid) return;
    grid.innerHTML = "";
    sisters.forEach(s=>{
      const div = document.createElement("div");
      div.className = "sister-card reveal";
      div.innerHTML = `<h3>${s.t}</h3><p>${s.d}</p>`;
      grid.appendChild(div);
    });
  }

  /* ---------- Projects ---------- */
  let currentFilter = "all";

  function renderProjects(){
    const grid = $("#projectsGrid");
    const featured = $("#featuredGrid");
    if(!grid) return;

    /* Featured: first 6 */
    if(featured){
      featured.innerHTML = "";
      projects.slice(0,6).forEach((p,i)=> featured.appendChild(makeProjectCard(p,i)));
    }

    /* All projects (respect filter) */
    grid.innerHTML = "";
    getFiltered().forEach((p,i)=> grid.appendChild(makeProjectCard(p,i)));
  }

  function getFiltered(){
    if(currentFilter === "all") return projects;
    return projects.filter(p => Array.isArray(p.category) && p.category.includes(currentFilter));
  }

  function makeProjectCard(p, idx){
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
    card.appendChild(thumb);
    card.appendChild(body);
    const openIndex = projects.indexOf(p);
    card.addEventListener("click", ()=> openLightbox(openIndex));
    card.addEventListener("keydown", e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); openLightbox(openIndex); } });
    return card;
  }

  function renderFilters(){
    const wrap = $("#filters"); if(!wrap) return;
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
        const grid = $("#projectsGrid");
        grid.innerHTML = "";
        const filtered = getFiltered();
        if(filtered.length === 0){
          grid.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:var(--muted);padding:40px">No projects in this category yet.</p>`;
          return;
        }
        filtered.forEach((p,i)=> grid.appendChild(makeProjectCard(p,i)));
        observeReveal();
      });
      wrap.appendChild(b);
    });
  }

  /* ---------- Lightbox ---------- */
  let lbIndex = 0;
  const lb = ()=> $("#lightbox");

  function openLightbox(idx){
    lbIndex = idx;
    const box = lb();
    box.hidden = false;
    document.body.style.overflow = "hidden";
    renderLightbox();
  }
  function closeLightbox(){
    const box = lb();
    box.hidden = true;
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
    im.onerror = ()=>{
      im.style.display="none";
      wrap.classList.add("placeholder");
      wrap.setAttribute("data-label", title);
    };
    im.onload = ()=>{ if(im.naturalWidth>0){ wrap.classList.remove("placeholder"); } };
    wrap.appendChild(im);
    if(!p.image){ wrap.classList.add("placeholder"); wrap.setAttribute("data-label", title); }
    $("#lbCat").textContent = cat;
    $("#lbTitle").textContent = title;
    $("#lbDesc").textContent = p.desc || "Automation solution engineered for industrial application.";
  }

  function initLightbox(){
    $("#lbClose").addEventListener("click", closeLightbox);
    $("#lbPrev").addEventListener("click", ()=> navLightbox(-1));
    $("#lbNext").addEventListener("click", ()=> navLightbox(1));
    lb().addEventListener("click", e=>{ if(e.target === lb()) closeLightbox(); });
    document.addEventListener("keydown", e=>{
      if(lb().hidden) return;
      if(e.key === "Escape") closeLightbox();
      else if(e.key === "ArrowLeft") navLightbox(-1);
      else if(e.key === "ArrowRight") navLightbox(1);
    });
  }

  /* ---------- Header / nav ---------- */
  function initHeader(){
    const header = $("#siteHeader");
    const ham = $("#hamburger");
    const nav = $("#mainNav");

    window.addEventListener("scroll", ()=>{
      if(window.scrollY > 30) header.classList.add("scrolled");
      else header.classList.remove("scrolled");
      const top = $("#toTop");
      if(window.scrollY > 600) top.classList.add("show");
      else top.classList.remove("show");
    }, {passive:true});

    ham.addEventListener("click", ()=>{
      const open = nav.classList.toggle("open");
      ham.classList.toggle("open", open);
      ham.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    });

    $$(".nav-link", nav).forEach(a=>{
      a.addEventListener("click", ()=>{
        nav.classList.remove("open");
        ham.classList.remove("open");
        ham.setAttribute("aria-expanded","false");
        document.body.style.overflow = "";
      });
    });

    /* Active link tracking via IntersectionObserver */
    const sections = $$("main section[id]");
    const navLinks = $$(".nav-link");
    const spy = new IntersectionObserver(entries=>{
      entries.forEach(en=>{
        if(en.isIntersecting){
          const id = en.target.id;
          navLinks.forEach(l=> l.classList.toggle("active", l.getAttribute("href") === "#"+id));
        }
      });
    }, {rootMargin:"-45% 0px -50% 0px"});
    sections.forEach(s=> spy.observe(s));

    $("#toTop").addEventListener("click", ()=> window.scrollTo({top:0,behavior:reducedMotion?"auto":"smooth"}));
  }

  /* ---------- Reveal on scroll ---------- */
  let revealObs;
  function observeReveal(){
    if(!revealObs){
      revealObs = new IntersectionObserver(entries=>{
        entries.forEach(en=>{
          if(en.isIntersecting){
            en.target.classList.add("in");
            revealObs.unobserve(en.target);
          }
        });
      }, {threshold:0.12, rootMargin:"0px 0px -40px 0px"});
    }
    $$(".reveal:not(.in)").forEach(el=> revealObs.observe(el));
  }

  /* ---------- Counter animation ---------- */
  function initCounters(){
    const nums = $$(".stat-num[data-count]");
    const obs = new IntersectionObserver(entries=>{
      entries.forEach(en=>{
        if(en.isIntersecting){
          const el = en.target;
          const target = parseInt(el.dataset.count,10);
          const suffix = el.dataset.suffix || "";
          if(reducedMotion){ el.textContent = target + suffix; obs.unobserve(el); return; }
          let cur = 0;
          const dur = 1400;
          const start = performance.now();
          function tick(now){
            const p = Math.min((now-start)/dur, 1);
            const eased = 1 - Math.pow(1-p, 3);
            cur = Math.round(eased * target);
            el.textContent = cur + suffix;
            if(p < 1) requestAnimationFrame(tick);
          }
          requestAnimationFrame(tick);
          obs.unobserve(el);
        }
      });
    }, {threshold:0.5});
    nums.forEach(n=> obs.observe(n));
  }

  /* ---------- Contact form ---------- */
  function initForm(){
    const form = $("#contactForm");
    if(!form) return;
    const note = $("#formNote");

    function setErr(id, msg){
      const span = form.querySelector(`.err[data-for="${id}"]`);
      const field = form.querySelector(`#${id}`).closest(".field");
      if(span) span.textContent = msg || "";
      if(field) field.classList.toggle("invalid", !!msg);
    }

    form.addEventListener("submit", e=>{
      e.preventDefault();
      let ok = true;
      const name = $("#cf-name").value.trim();
      const email = $("#cf-email").value.trim();
      const phone = $("#cf-phone").value.trim();
      const msgVal = $("#cf-msg").value.trim();

      if(!name){ setErr("cf-name","Please enter your name."); ok=false; } else setErr("cf-name","");
      const emailOk = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
      if(!email){ setErr("cf-email","Please enter your email."); ok=false; }
      else if(!emailOk){ setErr("cf-email","Please enter a valid email."); ok=false; }
      else setErr("cf-email","");
      const phoneOk = /^[0-9 +()\-\s]{7,}$/.test(phone);
      if(!phone){ setErr("cf-phone","Please enter your phone number."); ok=false; }
      else if(!phoneOk){ setErr("cf-phone","Please enter a valid phone number."); ok=false; }
      else setErr("cf-phone","");

      if(!ok){ return; }

      const company = $("#cf-company").value.trim();
      const req = $("#cf-req").value.trim();
      const subject = encodeURIComponent("Enquiry from " + name + (company ? " ("+company+")" : ""));
      const body = encodeURIComponent(
        "Name: "+name+"\n"+
        "Company: "+company+"\n"+
        "Email: "+email+"\n"+
        "Phone: "+phone+"\n"+
        "Requirement: "+req+"\n"+
        "Message: "+msgVal
      );
      note.textContent = "Opening your email client to send the enquiry to madhuraatech@gmail.com…";
      note.style.color = "var(--primary)";
      window.location.href = "mailto:madhuraatech@gmail.com?subject=" + subject + "&body=" + body;
    });

    /* live clear errors */
    form.querySelectorAll("input,textarea").forEach(el=>{
      el.addEventListener("input", ()=> setErr(el.id, ""));
    });
  }

  /* ---------- Image placeholders for static img tags ---------- */
  function initStaticPlaceholders(){
    $$("[data-img]").forEach(el=>{
      const im = el.querySelector("img");
      if(!im) return;
      im.addEventListener("error", ()=>{ im.style.display="none"; el.classList.add("placeholder"); el.setAttribute("data-label", el.getAttribute("data-label")||"Image"); });
      im.addEventListener("load", ()=>{ if(im.naturalWidth>0){ el.classList.remove("placeholder"); } });
      if(!im.complete && im.naturalWidth === 0){ el.classList.add("placeholder"); }
    });
  }

  /* ---------- Init ---------- */
  document.addEventListener("DOMContentLoaded", ()=>{
    renderCapabilities();
    renderProcess();
    renderManufactures();
    renderFacilities();
    renderTech();
    renderCustomers();
    renderSisters();
    renderFilters();
    renderProjects();
    initLightbox();
    initHeader();
    initCounters();
    initForm();
    initStaticPlaceholders();
    observeReveal();
  });

})();
