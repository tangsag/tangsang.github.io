// AOS
AOS.init({ offset: 0, once: true, disableMutationObserver: true });

// Mobile menu
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!expanded));
    navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-label", expanded ? "Open menu" : "Close menu");
  });

  // Close menu on link click (mobile)
  navMenu.querySelectorAll(".nav__link").forEach((link) => {
    link.addEventListener("click", () => {
      if (navMenu.classList.contains("open")) {
        navMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  });
}

// Typewriter (roles)
const roles = [
  "Business Analytics Student",
  "HR Analytics Practitioner",
  "Classification & Compensation Analyst"
];
const typedEl = document.getElementById("typedRole");

let roleIndex = 0;
let charIndex = 0;
let erasing = false;
const typingDelay = 70;
const erasingDelay = 40;
const pauseDelay = 1200;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function typeLoop() {
  const current = roles[roleIndex];
  if (!typedEl) return;

  if (!erasing) {
    typedEl.textContent = current.substring(0, charIndex + 1);
    charIndex++;
    if (charIndex === current.length) {
      erasing = true;
      setTimeout(typeLoop, pauseDelay);
      return;
    }
    setTimeout(typeLoop, typingDelay);
  } else {
    typedEl.textContent = current.substring(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      erasing = false;
      roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(typeLoop, typingDelay);
      return;
    }
    setTimeout(typeLoop, erasingDelay);
  }
}
if (typedEl) {
  if (!reduceMotion) typeLoop();
  else typedEl.textContent = roles[0];
}

// Active nav by section nearest to viewport center (prevents “stuck on About”)
const sections = Array.from(document.querySelectorAll("main section[id]"));
const linkByHash = new Map(
  sections.map(s => [`#${s.id}`, document.querySelector(`.nav__menu .nav__link[href="#${s.id}"]`)])
);

// Also set active on click for snappy feedback
document.querySelectorAll('.nav__menu .nav__link[href^="#"]').forEach(a => {
  a.addEventListener('click', () => {
    document.querySelectorAll('.nav__menu .nav__link').forEach(x => x.classList.remove('is-active'));
    a.classList.add('is-active');
  });
});

function setActiveByCenter() {
  const vpCenter = window.innerHeight / 2;
  let bestId = null, bestDist = Infinity;

  sections.forEach(sec => {
    const rect = sec.getBoundingClientRect();
    if (rect.bottom > 0 && rect.top < window.innerHeight) {
      const secCenter = rect.top + rect.height / 2;
      const dist = Math.abs(secCenter - vpCenter);
      if (dist < bestDist) { bestDist = dist; bestId = sec.id; }
    }
  });

  if (bestId) {
    document.querySelectorAll('.nav__menu .nav__link').forEach(x => x.classList.remove('is-active'));
    const link = linkByHash.get(`#${bestId}`);
    if (link) link.classList.add('is-active');
  }
}
["load","scroll","resize"].forEach(evt =>
  window.addEventListener(evt, setActiveByCenter, { passive: true })
);
setActiveByCenter();
