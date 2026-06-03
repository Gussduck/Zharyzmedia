const nav = document.querySelector("[data-nav]");
const menu = document.querySelector("[data-menu]");
const links = document.querySelector("[data-links]");
const progress = document.querySelector(".progress");
const revealItems = document.querySelectorAll(".reveal");
const counters = document.querySelectorAll("[data-count]");
const faqItems = document.querySelectorAll(".faq-item");

const setNav = () => nav.classList.toggle("is-scrolled", scrollY > 20);
const setProgress = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
};

addEventListener("scroll", () => {
  setNav();
  setProgress();
}, { passive: true });

menu.addEventListener("click", () => {
  const open = !links.classList.contains("is-open");
  links.classList.toggle("is-open", open);
  menu.classList.toggle("is-active", open);
  menu.setAttribute("aria-expanded", String(open));
  document.body.classList.toggle("menu-open", open);
});

links.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    links.classList.remove("is-open");
    menu.classList.remove("is-active");
    menu.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  });
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: .16 });

revealItems.forEach(item => revealObserver.observe(item));

const animateCounter = el => {
  const target = Number(el.dataset.count);
  const suffix = target === 1000 || target === 10 ? "+" : "";
  const duration = 1200;
  const start = performance.now();
  const tick = now => {
    const p = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = `${Math.round(target * eased)}${suffix}`;
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};

const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: .6 });

counters.forEach(counter => counterObserver.observe(counter));

const setFaqHeight = item => {
  const panel = item.querySelector(".faq-a");
  panel.style.maxHeight = item.classList.contains("is-open") ? `${panel.scrollHeight}px` : "0px";
};

faqItems.forEach(item => {
  setFaqHeight(item);
  item.querySelector(".faq-q").addEventListener("click", () => {
    const open = item.classList.toggle("is-open");
    item.querySelector(".faq-q").setAttribute("aria-expanded", String(open));
    setFaqHeight(item);
  });
});

document.querySelectorAll(".service-card, .premium-item, .principle, .case-card").forEach(card => {
  card.addEventListener("pointermove", event => {
    const rect = card.getBoundingClientRect();
    card.style.backgroundImage = `radial-gradient(circle at ${event.clientX - rect.left}px ${event.clientY - rect.top}px, rgba(50, 163, 90, .12), transparent 34%)`;
  });
  card.addEventListener("pointerleave", () => card.style.backgroundImage = "");
});

setNav();
setProgress();
