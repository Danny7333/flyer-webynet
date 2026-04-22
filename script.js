const WHATSAPP_NUMBER = "524770000000";
const WHATSAPP_MESSAGE = "Hola, quiero información sobre una página web para mi proyecto.";

const whatsappLinks = document.querySelectorAll(".whatsapp-link");
const quoteLinks = document.querySelectorAll(".quote-link");
const backToTop = document.querySelector(".back-to-top");

function buildWhatsAppUrl(message = WHATSAPP_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function setWhatsAppLinks() {
  whatsappLinks.forEach((link) => {
    link.href = buildWhatsAppUrl();
  });
}

function setupLogoFallbacks() {
  document.querySelectorAll(".brand-mark img").forEach((image) => {
    image.addEventListener("error", () => {
      image.closest(".hero-brand, .footer-brand")?.classList.add("logo-fallback");
    });
  });
}

function setupSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const href = link.getAttribute("href");
      if (!href || href === "#") return;

      const target = document.querySelector(href);
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

function setupQuoteLinks() {
  quoteLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const packageName = link.dataset.package;
      if (!packageName) return;

      event.preventDefault();
      const message = `Hola, quiero información sobre ${packageName}.`;
      window.open(buildWhatsAppUrl(message), "_blank", "noopener");
    });
  });
}

function setupRevealAnimations() {
  const revealItems = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -48px 0px" });

  revealItems.forEach((item) => observer.observe(item));
}

function setupBackToTop() {
  if (!backToTop) return;

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("is-visible", window.scrollY > 760);
  }, { passive: true });
}

setWhatsAppLinks();
setupLogoFallbacks();
setupSmoothScroll();
setupQuoteLinks();
setupRevealAnimations();
setupBackToTop();
