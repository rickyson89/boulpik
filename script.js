// Testimonial screenshots for the Results carousel.
// Add each image to assets/testimonials/ and list it here, for example:
//   { src: "assets/testimonials/result-01.jpg", alt: "Student options trade on Apple" },
const TESTIMONIALS = [];

// Placeholder slides shown until real screenshots are added above.
const PLACEHOLDER_COUNT = 6;

(function () {
  // Footer year
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Mobile menu
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.getElementById("nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    nav.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      })
    );
  }

  // Carousel
  const track = document.getElementById("carTrack");
  const dotsBox = document.getElementById("carDots");
  if (!track) return;

  const items = TESTIMONIALS.length
    ? TESTIMONIALS
    : Array.from({ length: PLACEHOLDER_COUNT }, (_, i) => ({ placeholder: `Student result ${i + 1}` }));

  items.forEach((item, i) => {
    const slide = document.createElement("div");
    slide.className = "slide";
    slide.setAttribute("role", "group");
    slide.setAttribute("aria-roledescription", "slide");
    slide.setAttribute("aria-label", `${i + 1} of ${items.length}`);
    if (item.src) {
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.alt || `Student result ${i + 1}`;
      img.loading = "lazy";
      slide.appendChild(img);
    } else {
      slide.textContent = item.placeholder;
    }
    track.appendChild(slide);
  });

  const slides = Array.from(track.children);
  const step = () => (slides[1] ? slides[1].offsetLeft - slides[0].offsetLeft : track.clientWidth);
  const perView = () => Math.max(1, Math.round(track.clientWidth / step()));
  const pages = () => Math.max(1, slides.length - perView() + 1);
  const current = () => Math.round(track.scrollLeft / step());
  const goTo = (i) => {
    const n = pages();
    const target = ((i % n) + n) % n;
    track.scrollTo({ left: target * step() });
  };

  function renderDots() {
    dotsBox.innerHTML = "";
    for (let i = 0; i < pages(); i++) {
      const b = document.createElement("button");
      b.setAttribute("aria-label", `Go to result ${i + 1}`);
      b.addEventListener("click", () => goTo(i));
      dotsBox.appendChild(b);
    }
    updateDots();
  }
  function updateDots() {
    const c = current();
    Array.from(dotsBox.children).forEach((d, i) => d.setAttribute("aria-current", String(i === c)));
  }

  document.querySelector(".car-btn.prev").addEventListener("click", () => goTo(current() - 1));
  document.querySelector(".car-btn.next").addEventListener("click", () => goTo(current() + 1));
  track.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); goTo(current() + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); goTo(current() - 1); }
  });
  track.addEventListener("scroll", () => requestAnimationFrame(updateDots), { passive: true });
  window.addEventListener("resize", renderDots);
  renderDots();

  // Autoplay every 5 seconds; pauses on hover or focus, and is off for reduced motion.
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  let timer = null;
  const start = () => { if (!reduce.matches && !timer) timer = setInterval(() => goTo(current() + 1), 5000); };
  const stop = () => { clearInterval(timer); timer = null; };
  const carousel = document.querySelector(".carousel");
  carousel.addEventListener("mouseenter", stop);
  carousel.addEventListener("mouseleave", start);
  carousel.addEventListener("focusin", stop);
  carousel.addEventListener("focusout", start);
  reduce.addEventListener("change", () => (reduce.matches ? stop() : start()));
  start();
})();
