// Shared products data
const WA_NUMBER = "254746472383";
const DEFAULT_PRODUCTS = [
  {
    id: 1,
    name: "Asian Toilet",
    cat: "Fixtures",
    price: 1500,
    desc: "Asian Toilet.",
    img: "img/ASIAN.jpg",
    stock: "in",
  },
  {
    id: 2,
    name: "Asian Toilet",
    cat: "Fixtures",
    price: 1500,
    desc: "Asian Toilet.",
    img: "img/ASIAN1.jpg",
    stock: "in",
  },
  {
    id: 3,
    name: "Asian Toilet",
    cat: "Fixtures",
    price: 1500,
    desc: "Asian Toilet.",
    img: "img/ASIAN2.jpg",
    stock: "in",
  },
  {
    id: 4,
    name: "Asian Toilet",
    cat: "Fixtures",
    price: 1500,
    desc: "Asian Toilet.",
    img: "img/ASIAN3.jpg",
    stock: "in",
  },
  {
    id: 5,
    name: "Asian Toilet",
    cat: "Fixtures",
    price: 1500,
    desc: "Asian Toilet.",
    img: "img/ASIAN4.jpg",
    stock: "in",
  },
  {
    id: 6,
    name: "Toilet Cover",
    cat: "Fixtures",
    price: 750,
    desc: "Toilet Cover.",
    img: "img/COVER1.jpg",
    stock: "in",
  },
  {
    id: 7,
    name: "Toilet Cover",
    cat: "Fixtures",
    price: 750,
    desc: "Toilet Cover.",
    img: "img/COVER2.jpg",
    stock: "in",
  },
  {
    id: 8,
    name: "HDPE fittings",
    cat: "Fittings",
    price: 450,
    desc: "HDPE fittings 50mm Elbow.",
    img: "img/FIT.jpg",
    stock: "in",
  },
  {
    id: 9,
    name: "HandWash Piller Tap",
    cat: "Fixtures",
    price: 1300,
    desc: "HandWash Piller Tap.",
    img: "img/FLAM.jpg",
    stock: "in",
  },
  {
    id: 10,
    name: "Flamingo Piller Tap",
    cat: "Fixtures",
    price: 2000,
    desc: "Complete PVC fittings pack.",
    img: "img/FLAM1.jpg",
    stock: "in",
  },
  {
    id: 11,
    name: "Flamingo Piller Tap",
    cat: "Fixtures",
    price: 2000,
    desc: "Complete PVC fittings pack.",
    img: "img/FLAM2.jpg",
    stock: "in",
  },
  {
    id: 12,
    name: "Handwash Basin",
    cat: "Fixtures",
    price: 1800,
    desc: "Handwash Basin",
    img: "img/HNDW.jpg",
    stock: "in",
  },
  {
    id: 13,
    name: "Piller Tap",
    cat: "Fixtures",
    price: 650,
    desc: "Handwash Basin",
    img: "img/mixer.jpg",
    stock: "in",
  },
  {
    id: 14,
    name: "Manual Cover",
    cat: "Fixtures",
    price: 1500,
    desc: "Manual Cover.",
    img: "img/MNCOVER1.jpg",
    stock: "in",
  },
  {
    id: 15,
    name: "Manual Cover",
    cat: "Fixtures",
    price: 1500,
    desc: "Manual Cover.",
    img: "img/MNCOVER3.jpg",
    stock: "in",
  },
  {
    id: 16,
    name: "PPR Roll",
    cat: "Pipes",
    price: 6000,
    desc: "PPR Roll 3/4.",
    img: "img/PIPE1.jpg",
    stock: "in",
  },
  {
    id: 17,
    name: "PPR Roll",
    cat: "Pipes",
    price: 8000,
    desc: "32mm Pipes.",
    img: "img/PIPE2.jpg",
    stock: "in",
  },
  {
    id: 18,
    name: "3/4 inch Ppr Pipe",
    cat: "Pipes",
    price: 300,
    desc: "3/4 inch Ppr Pipe.",
    img: "img/PIPE4.jpg",
    stock: "in",
  },
  {
    id: 19,
    name: "PPr Reduced Tee 32mm 3/4 inch",
    cat: "Pipes",
    price: 80,
    desc: "PPr Reduced Tee 32mm 3/4 inch.",
    img: "img/ppr.jpg",
    stock: "in",
  },
  {
    id: 20,
    name: "Top Flush Cistern 7L",
    cat: "Pipes",
    price: 2500,
    desc: "Top Flush Cistern 7L.",
    img: "img/PRODUCT1.jpg",
    stock: "in",
  },
  {
    id: 21,
    name: "Top Flush Cistern 5L",
    cat: "Pipes",
    price: 1800,
    desc: "Top Flush Cistern 5L.",
    img: "img/PRODUCT1.jpg",
    stock: "in",
  },
  {
    id: 22,
    name: "Top Flush Cistern 5L",
    cat: "Pipes",
    price: 1800,
    desc: "Top Flush Cistern 5L.",
    img: "img/PRODUCT2.jpg",
    stock: "in",
  },
  {
    id: 23,
    name: "Pendrol Pump & Controller",
    cat: "Pumps",
    price: 15000,
    desc: "Pendrol Pump & Controller.",
    img: "img/pump.jpg",
    stock: "in",
  },
  {
    id: 24,
    name: "Water Tank 5000L",
    cat: "Tanks",
    price: 35000,
    desc: "Water Tank 5000L.",
    img: "img/tank.jpg",
    stock: "in",
  },
  {
    id: 25,
    name: "Kitchen Sink",
    cat: "Fixtures",
    price: 1500,
    desc: "Water Tank 5000L.",
    img: "img/tap.jpg",
    stock: "in",
  },
  {
    id: 26,
    name: "piller Tap",
    cat: "Fixtures",
    price: 350,
    desc: "piller Tap.",
    img: "img/TAP1.jpg",
    stock: "in",
  },
  {
    id: 27,
    name: "piller Tap",
    cat: "Fixtures",
    price: 400,
    desc: "piller Tap.",
    img: "img/TAP3.jpg",
    stock: "in",
  },
  {
    id: 28,
    name: "piller Tap",
    cat: "Fixtures",
    price: 400,
    desc: "piller Tap.",
    img: "img/TAP3.jpg",
    stock: "in",
  },
  {
    id: 29,
    name: "CLOSE COUBLE Toilet",
    cat: "Fixtures",
    price: 18000,
    desc: "CLOSE COUBLE Toilet",
    img: "img/TOILET.jpg",
    stock: "in",
  },
  {
    id: 30,
    name: "CLOSE COUBLE Toilet",
    cat: "Fixtures",
    price: 18000,
    desc: "CLOSE COUBLE Toilet",
    img: "img/TOILET1.jpg",
    stock: "in",
  },
];

function loadProducts() {
  try {
    const raw = localStorage.getItem("mp_products");
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return DEFAULT_PRODUCTS;
}
function saveProducts(list) {
  localStorage.setItem("mp_products", JSON.stringify(list));
}

function fmt(n) {
  return "KES " + n.toLocaleString("en-KE");
}
function waLink(p) {
  const msg = `Hello Makueni Plumbers, I would like to know more about the ${p.name} priced at KES ${p.price.toLocaleString("en-KE")}.`;
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
}
function stockBadge(s) {
  if (s === "out") return '<span class="badge out">Out of Stock</span>';
  if (s === "low") return '<span class="badge low">Low Stock</span>';
  return '<span class="badge in">In Stock</span>';
}
function productCard(p) {
  return `<article class="card reveal">
    <div class="card-media"><img src="${p.img}" alt="${p.name}" loading="lazy"></div>
    <div class="card-body">
      <div class="row"><span class="chip">${p.cat}</span>${stockBadge(p.stock)}</div>
      <h3>${p.name}</h3>
      <p class="desc">${p.desc}</p>
      <div class="price">${fmt(p.price)}</div>
      <a class="btn btn-wa" href="${waLink(p)}" target="_blank" rel="noopener">
        ${waIcon()} Enquire on WhatsApp
      </a>
    </div>
  </article>`;
}
function waIcon() {
  return `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.94 9.94 0 0 0-8.5 15.13L2 22l5-1.31A9.94 9.94 0 1 0 12.04 2Zm5.79 14.09c-.25.7-1.44 1.34-2 1.42-.51.07-1.16.1-1.87-.12-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.92-4.29-5.07-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.25.61.85 2.11.92 2.26.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.18-.32.4-.45.53-.15.15-.31.32-.13.62.18.3.8 1.32 1.72 2.14 1.18 1.06 2.18 1.39 2.48 1.54.3.15.48.13.66-.07.18-.2.76-.89.96-1.19.2-.3.4-.25.67-.15.28.1 1.76.83 2.06.98.3.15.5.22.57.35.07.13.07.75-.18 1.45Z"/></svg>`;
}

// Nav include
function renderNav(active) {
  const links = [
    ["Home", "index.html"],
    ["Products", "products.html"],
    ["Services", "services.html"],
    ["About Us", "about.html"],
    ["Contact Us", "contact.html"],
  ];
  return `<header class="nav"><div class="container nav-inner">
    <a href="index.html" class="brand">
      <img src="img/logo.png" alt="Makueni Plumbers logo">
      <span>MAKUENI PLUMBERS<small>Makueni County</small></span>
    </a>
    <nav class="nav-links" id="navLinks">
      ${links.map(([n, h]) => `<a href="${h}" class="${active === h ? "active" : ""}">${n}</a>`).join("")}
      <a href="admin.html" class="nav-cta">Admin</a>
    </nav>
    <button class="burger" id="burger" aria-label="Menu"><span></span><span></span><span></span></button>
  </div></header>`;
}

function renderFooter() {
  return `<footer><div class="container">
    <div class="foot-grid">
      <div>
        <div class="brand" style="color:#fff">
          <img src="img/logo.png" alt="" style="height:36px;width:36px;background:#fff;border-radius:8px;padding:4px">
          <span style="color:#fff">MAKUENI PLUMBERS<small style="color:#8899ac">Trusted since 2012</small></span>
        </div>
        <p style="margin-top:14px;font-size:.92rem">Reliable plumbing solutions and quality fittings delivered across Makueni County and beyond.</p>
        <div class="socials">
          <a href="#" aria-label="Facebook"><svg viewBox="0 0 24 24"><path d="M13 22v-8h3l1-4h-4V7.5c0-1.1.4-2 2-2h2V2h-3c-3 0-5 1.8-5 5v3H6v4h3v8h4z"/></svg></a>
          <a href="#" aria-label="Twitter"><svg viewBox="0 0 24 24"><path d="M22 5.8c-.7.3-1.5.5-2.4.6.9-.5 1.5-1.3 1.8-2.3-.8.5-1.7.8-2.6 1a4.1 4.1 0 0 0-7 3.7A11.6 11.6 0 0 1 3.4 4.6a4.1 4.1 0 0 0 1.3 5.5c-.7 0-1.3-.2-1.9-.5v.1c0 2 1.4 3.7 3.3 4-.6.2-1.3.2-2 .1a4.1 4.1 0 0 0 3.8 2.8A8.3 8.3 0 0 1 2 18.3a11.6 11.6 0 0 0 18-9.9v-.5c.8-.6 1.5-1.3 2-2.1z"/></svg></a>
          <a href="#" aria-label="Instagram"><svg viewBox="0 0 24 24"><path d="M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.6 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 4 4 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zm0 3.3a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zm0 10.7a4.2 4.2 0 1 1 0-8.4 4.2 4.2 0 0 1 0 8.4zm6.8-11a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z"/></svg></a>
          <a href="https://wa.me/${WA_NUMBER}" aria-label="WhatsApp"><svg viewBox="0 0 24 24"><path d="M20 3.9A10.4 10.4 0 0 0 3.6 16.2L2 22l6-1.6A10.4 10.4 0 1 0 20 3.9zm-8 18.1a8.6 8.6 0 0 1-4.3-1.2l-.3-.2-3.6.9 1-3.5-.2-.3a8.6 8.6 0 1 1 7.4 4.3z"/></svg></a>
        </div>
      </div>
      <div>
        <h4>Quick Links</h4>
        <ul>
          <li><a href="index.html">Home</a></li>
          <li><a href="products.html">Products</a></li>
          <li><a href="services.html">Services</a></li>
          <li><a href="about.html">About Us</a></li>
          <li><a href="contact.html">Contact</a></li>
        </ul>
      </div>
      <div>
        <h4>Services</h4>
        <ul>
          <li><a href="services.html">Installation</a></li>
          <li><a href="services.html">Emergency Repairs</a></li>
          <li><a href="services.html">Tank Cleaning</a></li>
          <li><a href="services.html">Drainage</a></li>
        </ul>
      </div>
      <div>
        <h4>Contact</h4>
        <ul>
          <li>Wote Town, Makueni</li>
          <li>+254 712 345 678</li>
          <li>plumbersmakueni@gmail.com</li>
          <li>Mon–Sat, 7am–7pm</li>
        </ul>
      </div>
    </div>
    <div class="copy">© ${new Date().getFullYear()} Makueni Plumbers. All rights reserved.</div>
  </div></footer>`;
}

function renderWAFloat() {
  return `<a class="wa-float" href="https://wa.me/${WA_NUMBER}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
    <svg viewBox="0 0 24 24"><path d="M20 3.9A10.4 10.4 0 0 0 3.6 16.2L2 22l6-1.6A10.4 10.4 0 1 0 20 3.9zm-8 18.1a8.6 8.6 0 0 1-4.3-1.2l-.3-.2-3.6.9 1-3.5-.2-.3a8.6 8.6 0 1 1 7.4 4.3zm4.8-6.3c-.3-.1-1.6-.8-1.9-.9-.3-.1-.4-.1-.6.1s-.7.9-.9 1.1c-.2.2-.3.2-.6.1-.3-.1-1.1-.4-2.1-1.3-.8-.7-1.3-1.6-1.5-1.9-.2-.3 0-.4.1-.6.1-.1.3-.3.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.1-.6-1.5-.9-2-.2-.5-.5-.5-.6-.5h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s1 2.6 1.1 2.7c.1.2 2 3.1 5 4.3.7.3 1.3.5 1.7.6.7.2 1.3.2 1.8.1.6-.1 1.6-.7 1.9-1.3.2-.6.2-1.2.2-1.3-.1-.1-.3-.2-.6-.3z"/></svg>
  </a>`;
}

// Mount helpers
function mountLayout(active) {
  const navEl = document.getElementById("nav-mount");
  const footEl = document.getElementById("footer-mount");
  if (navEl) navEl.innerHTML = renderNav(active);
  if (footEl) footEl.innerHTML = renderFooter() + renderWAFloat();
  const burger = document.getElementById("burger");
  const links = document.getElementById("navLinks");
  if (burger) {
    burger.addEventListener("click", () => {
      burger.classList.toggle("open");
      links.classList.toggle("open");
    });
    links.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        burger.classList.remove("open");
        links.classList.remove("open");
      }),
    );
  }
  // Reveal on scroll
  const io = new IntersectionObserver(
    (ents) => {
      ents.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
}

// Re-run reveal observer for dynamically inserted items
function observeReveals() {
  const io = new IntersectionObserver(
    (ents) => {
      ents.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  document
    .querySelectorAll(".reveal:not(.visible)")
    .forEach((el) => io.observe(el));
}
