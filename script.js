const CONTENT = {
  contact: {
    address:
      "Chris-Chris Building (Near Sasolburg Public Library)\n Sasolburg\nFree State",
    hours:
      "Mon to Fri: 10:00 to 18:00\nSaturday: 10:00 to 16:00\nSunday: Closed",
    phone: "+27 67 985 4181",
    maps: "https://maps.app.goo.gl/MKgAkEriZVKfAGqp7?g_st=ac",
  },
  socials: {
    Instagram: "https://instagram.com/tattoo.department?fqnt=bGRpZjlkbmx6Zm82",
    TikTok: "https://tiktok.com/@sammymine?_r=1&_t=ZS-9CYnGfyjTiq",
  },
  artists: [
    {
      name: "Sam",
      style: "Blackwork, Fine Line & Realism",
      bio: "With over 7 years of tattooing experience, Sam still loves what he does, and it shows. Friendly and patient, he takes the time to listen to your idea, answer your questions and get the design right before the needle touches your skin. Whether it's your first tattoo or your next big piece, he'll make you feel relaxed and leave you with work you're proud to wear.",
      social: "https://instagram.com/samink_za?fqnt=MTBqOTJrdWtoM251NA=",
      portfolio: "#gallery",
      img: "sam.jpg",
      tattoos: "2300+",
      years: "7+",
    },
  ],

  services: [
    [
      "Custom Tattoos",
      "Original artwork designed around your idea.",
      "Price on consultation",
    ],
    [
      "Fine Line Tattoos",
      "Delicate, precise linework with a light touch.",
      "Price on consultation",
    ],
    [
      "Blackwork",
      "Bold solid black, pattern and contrast.",
      "Price on consultation",
    ],
    [
      "Realism",
      "Portraits and detail with depth and shading.",
      "Price on consultation",
    ],
    [
      "Cover-Ups",
      "Turn old ink into something you love.",
      "Price on consultation",
    ],
    [
      "Tattoo Consultations",
      "Talk through design, size and placement.",
      "Ask about fees",
    ],
  ],
  gallery: Array.from({ length: 12 }, (_, i) => ({
    category: "Tattoo",
    title: `Tattoo ${i + 1}`,
    img: `tat ${i + 1}.jpg`,
  })),
  faqs: [
    [
      "How much do tattoos cost?",
      "Price depends on size, detail, placement and time. We give you a quote at your consultation.",
    ],
    [
      "Do I need an appointment?",
      "We recommend booking, especially for custom and larger pieces.",
    ],
    [
      "How should I prepare?",
      "Sleep well, eat a proper meal, drink water, avoid alcohol and wear clothing that gives easy access to the area.",
    ],
    [
      "Do you accept walk-ins?",
      "Walk-ins are welcome when the artist is free. Contact us first to check.",
    ],
    [
      "How long does healing take?",
      "The surface usually heals in 2 to 4 weeks. Deeper healing can take a few months. Follow your artist's aftercare advice.",
    ],
    [
      "Do you offer cover-ups?",
      "Yes. Send a clear photo of the existing tattoo so we can advise what will work.",
    ],
  ],

  posts: [],
};

const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const esc = (v) =>
  String(v).replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
  );
const placeholder = (label) =>
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1000"><defs><radialGradient id="g"><stop stop-color="#dbe6ff"/><stop offset="1" stop-color="#f3f5f9"/></radialGradient></defs><rect width="800" height="1000" fill="url(#g)"/><g fill="none" stroke="#1546c7" opacity=".2" stroke-width="3"><circle cx="400" cy="460" r="200"/><path d="M400 180L470 460L400 740L330 460ZM120 460H680"/></g><text x="400" y="535" fill="#111318" font-family="sans-serif" font-size="42" text-anchor="middle">${esc(label)}</text></svg>`,
  );
const src = (img, label) => esc(img || placeholder(label));

const socialIcons = {
  Instagram: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/></svg>`,
  Facebook: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M14 8h3V4h-3c-3 0-5 2-5 5v3H6v4h3v5h4v-5h3l1-4h-4V9c0-.7.3-1 1-1z"/></svg>`,
  TikTok: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M15 3c.3 2.2 1.5 3.5 3.7 3.8v3.1c-1.3-.1-2.5-.5-3.7-1.2v6.1a5.8 5.8 0 1 1-5-5.7v3.2a2.8 2.8 0 1 0 2 2.7V3H15z"/></svg>`,
};
const fill = (id, list, template) =>
  ($("#" + id).innerHTML = list.map(template).join(""));
fill(
  "artistList",
  CONTENT.artists,
  (a) => `<article class="card reveal">
  <img src="${src(a.img, a.name)}" alt="Portrait of ${esc(a.name)}" loading="lazy">
  <div><h3>${esc(a.name)}</h3><p class="tag">${esc(a.style)}</p><p>${esc(a.bio)}</p>
  <dl class="artist-stats"><div><dt>${esc(a.tattoos)}</dt><dd>Tattoos created</dd></div><div><dt>${esc(a.years)}</dt><dd>Years of experience</dd></div></dl>
  <a class="artist-social" href="${esc(a.social)}" target="_blank" rel="noopener" aria-label="${esc(a.name)} on Instagram" title="${esc(a.name)} on Instagram">${socialIcons.Instagram}</a>
  <a class="btn ghost" href="${esc(a.portfolio)}">Portfolio</a></div></article>`,
);
fill(
  "serviceList",
  CONTENT.services,
  ([n, d, p]) =>
    `<article class="card reveal"><div><h3>${esc(n)}</h3><p>${esc(d)}</p><p class="tag">${esc(p)}</p></div></article>`,
);
fill(
  "faqList",
  CONTENT.faqs,
  ([q, a], i) =>
    `<div class="faq"><h3><button aria-expanded="false" aria-controls="faq${i}">${esc(q)}</button></h3><div class="answer" id="faq${i}"><p>${esc(a)}</p></div></div>`,
);
fill(
  "postList",
  CONTENT.posts,
  (p) =>
    `<article class="card reveal"><div><small>${esc(p.date)}</small><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p><a href="${esc(p.link)}">Read more</a></div></article>`,
);
$("#journal").hidden = !CONTENT.posts.length;

const c = CONTENT.contact;
$("#contactList").innerHTML =
  `${esc(c.address)}\n\n${esc(c.hours)}\n\n<a class="phone-link" href="tel:${esc(c.phone.replace(/\s/g, ""))}" aria-label="Call ${esc(c.phone)}" title="Call ${esc(c.phone)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h3l1.5 4-2 1.5a15 15 0 0 0 6 6l1.5-2 4 1.5v3c0 1.1-.9 2-2 2C10.7 19 5 13.3 5 6c0-1.1.9-2 2-2z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></a>\n\n<a class="btn" href="${esc(c.maps)}" target="_blank" rel="noopener" aria-label="Open studio location in Google Maps">Open in Google Maps</a>`;
fill(
  "socials",
  Object.entries(CONTENT.socials),
  ([n, url]) =>
    `<a href="${esc(url)}" target="_blank" rel="noopener" aria-label="${esc(n)}" title="${esc(n)}">${socialIcons[n] || ""}</a>`,
);
$$("img[data-ph]").forEach((img) => {
  if (!img.getAttribute("src")) img.src = placeholder(img.dataset.ph);
});
$("#year").textContent = new Date().getFullYear();

let visible = CONTENT.gallery,
  current = 0;
const box = $(".lightbox");
fill(
  "galleryList",
  visible,
  (g, i) =>
    `<button data-i="${i}" aria-label="View ${esc(g.title)}" style="animation-delay:${i * 60}ms"><img src="${src(g.img, g.category)}" alt="${esc(g.title)}" loading="lazy"></button>`,
);
function showImage(i) {
  current = (i + visible.length) % visible.length;
  const g = visible[current],
    img = $("img", box);
  img.src = g.img || placeholder(g.category);
  img.alt = g.title;
  $("figcaption", box).textContent = g.title;
}
$("#galleryList").addEventListener("click", (e) => {
  const tile = e.target.closest("button");
  if (tile) {
    showImage(+tile.dataset.i);
    box.showModal();
  }
});
box.addEventListener("click", (e) => {
  const act = e.target.dataset.act;
  if (act === "close" || e.target === box) box.close();
  if (act === "prev") showImage(current - 1);
  if (act === "next") showImage(current + 1);
});
box.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") showImage(current - 1);
  if (e.key === "ArrowRight") showImage(current + 1);
});

const header = $(".header"),
  burger = $(".burger"),
  nav = $("#nav");
const onScroll = () => header.classList.toggle("scrolled", scrollY > 40);
addEventListener("scroll", onScroll, { passive: true });
onScroll();
function setMenu(open) {
  nav.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
  document.body.style.overflow = open ? "hidden" : "";
  $("main").inert = $("footer").inert = open;
}
burger.addEventListener("click", () =>
  setMenu(!nav.classList.contains("open")),
);
nav.addEventListener("click", (e) => {
  if (e.target.matches("a")) setMenu(false);
});
addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("open")) {
    setMenu(false);
    burger.focus();
  }
});
matchMedia("(min-width: 901px)").addEventListener("change", () =>
  setMenu(false),
);

$("#faqList").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (b)
    b.setAttribute("aria-expanded", b.closest(".faq").classList.toggle("open"));
});

if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      }),
    { rootMargin: "0px 0px -8% 0px" },
  );
  $$(".reveal").forEach((el) => io.observe(el));
} else $$(".reveal").forEach((el) => el.classList.add("in"));

if (
  matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)")
    .matches
) {
  addEventListener(
    "pointermove",
    (e) =>
      ($(".glow").style.transform =
        `translate(${e.clientX}px, ${e.clientY}px)`),
    { passive: true },
  );
}
