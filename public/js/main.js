// Mobile nav toggle
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", open);
  });
}

// Carousels (Home page: About Me / Portfolio cards)
document.querySelectorAll("[data-carousel]").forEach((carousel) => {
  const card = carousel.parentElement;
  const slides = carousel.querySelectorAll(".carousel-slide");
  const dotBox = card.querySelector(".carousel-dots");
  let index = 0;

  // one clickable dot per slide (made here, so adding a slide needs no other change)
  const dots = [...slides].map((slide, n) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", "Show slide " + (n + 1));
    dot.addEventListener("click", () => show(n));
    dotBox.appendChild(dot);
    return dot;
  });

  function show(i) {
    index = (i + slides.length) % slides.length;
    slides.forEach((s, n) => {
      s.classList.toggle("active", n === index);
      s.setAttribute("aria-hidden", n !== index);
      s.querySelectorAll("a").forEach((a) => (a.tabIndex = n === index ? 0 : -1));
    });
    dots.forEach((d, n) => d.classList.toggle("active", n === index));
  }

  carousel.querySelector(".prev").addEventListener("click", () => show(index - 1));
  carousel.querySelector(".next").addEventListener("click", () => show(index + 1));
  show(0);

  // gentle auto-play every 6 seconds; pauses while the mouse or keyboard focus is on the card
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let paused = false;
    card.addEventListener("mouseenter", () => (paused = true));
    card.addEventListener("mouseleave", () => (paused = false));
    card.addEventListener("focusin", () => (paused = true));
    card.addEventListener("focusout", () => (paused = false));
    setInterval(() => { if (!paused) show(index + 1); }, 6000);
  }
});

// Modals: buttons with data-modal="id" open the matching .modal
document.querySelectorAll("[data-modal]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.getElementById(btn.dataset.modal).classList.add("open");
  });
});
document.querySelectorAll(".modal").forEach((modal) => {
  modal.addEventListener("click", (e) => {
    if (e.target === modal || e.target.closest(".modal-close")) modal.classList.remove("open");
  });
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") document.querySelectorAll(".modal.open").forEach((m) => m.classList.remove("open"));
});

// Gentle fade-in: cards and headings appear softly as you scroll to them
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const items = document.querySelectorAll("main .card, main .section-title, main .hero-grid > *, main .gallery figure, .project-video");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        el.classList.add("in");
        observer.unobserve(el);
        // once it has appeared, remove the helper classes so hover effects work normally
        setTimeout(() => {
          el.classList.remove("reveal", "in");
          el.style.transitionDelay = "";
        }, 1300);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  items.forEach((el, i) => {
    el.classList.add("reveal");
    el.style.transitionDelay = (i % 3) * 0.08 + "s"; // small stagger across a row
    observer.observe(el);
  });
}
