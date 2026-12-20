// Testimonial screenshots for the Results carousel.
// Add each image to assets/testimonials/ and list it here, for example:
//   { src: "assets/testimonials/result-01.jpg", alt: "Student options trade on Apple" },
const TESTIMONIALS = [
  { src: "assets/testimonials/result-01.jpg", alt: "Member's Shiba Inu position worth $3.8 million, up 373.54%" },
  { src: "assets/testimonials/result-02.jpg", alt: "Member's Shiba Inu position worth $1 million, up 103.56%" },
  { src: "assets/testimonials/result-03.jpg", alt: "Message from a member saying they crossed the millionaire milestone" },
  { src: "assets/testimonials/result-04.jpg", alt: "Member's portfolio worth $1,038,513 after starting October under $100,000" },
  { src: "assets/testimonials/result-05.jpg", alt: "Member credits the Boulpik family for a Shiba Inu position worth $2.99 million" },
  { src: "assets/testimonials/result-06.jpg", alt: "Member shares a balance of $1,023,742" },
  { src: "assets/testimonials/result-07.jpg", alt: "Single mom of two thanks the community, with a balance of $388,888" },
  { src: "assets/testimonials/result-08.jpg", alt: "Member's total return of $1,031,648" },
  { src: "assets/testimonials/result-09.jpg", alt: "Member says $190 grew to a $257,278 portfolio" },
  { src: "assets/testimonials/result-10.jpg", alt: "Crypto position with a $77,160 total return from a $499 buy" },
  { src: "assets/testimonials/result-11.jpg", alt: "Member grew $258 to $2,751 in about two weeks after following the daily watchlist" },
  { src: "assets/testimonials/result-12.jpg", alt: "Two members' Shiba Inu wallets worth about $147,000 and $27,000" },
  { src: "assets/testimonials/result-13.jpg", alt: "One-day profit and loss of $15,541.83" },
  { src: "assets/testimonials/result-14.jpg", alt: "Member's one-month recap: up $13,978" },
  { src: "assets/testimonials/result-15.jpg", alt: "Stock gains on FCEL, TSLA, PLUG, SOLO, FUV and APTV" },
  { src: "assets/testimonials/result-16.jpg", alt: "Member made $4,000 in their first week on PLUG and MARA options" },
  { src: "assets/testimonials/result-17.jpg", alt: "INJ/USDT long up 2,272.38%" },
  { src: "assets/testimonials/result-18.jpg", alt: "BTW/USDT long up 233.50%" },
  { src: "assets/testimonials/result-19.jpg", alt: "BTW/USDT long up 163.51%" },
  { src: "assets/testimonials/result-20.jpg", alt: "GMT perpetual long up 201.75%" },
  { src: "assets/testimonials/result-21.jpg", alt: "KNC/USDT short up 310.48%" },
  { src: "assets/testimonials/result-22.jpg", alt: "Member's Shiba Inu balance worth $510,426, thanking the community" },
  { src: "assets/testimonials/result-23.jpg", alt: "Members share options gains and $27,530 profit on AMC" },
  { src: "assets/testimonials/result-24.jpg", alt: "Members share options gains on AAL and TSLA" },
  { src: "assets/testimonials/result-25.jpg", alt: "Members share gains on NOK options and EXPR shares" },
  { src: "assets/testimonials/result-26.jpg", alt: "Member shares NOK options gains" },
  { src: "assets/testimonials/result-27.jpg", alt: "Member up $3,229 on a Tesla position" },
  { src: "assets/testimonials/result-28.jpg", alt: "Member's MARA call up $2,677 in two days" },
  { src: "assets/testimonials/result-29.jpg", alt: "Member's cumulative profit of $2,455.85" },
  { src: "assets/testimonials/result-30.jpg", alt: "Member's first $1,000 profit in one day" },
  { src: "assets/testimonials/result-31.jpg", alt: "Member's EXPR options gain after averaging down" },
  { src: "assets/testimonials/result-32.jpg", alt: "Member's $929 gain on a Tesla option" },
  { src: "assets/testimonials/result-33.jpg", alt: "Member's $488 gain on a RIOT call in 10 minutes" },
  { src: "assets/testimonials/result-34.jpg", alt: "Member's first options gain, about $1,000 on a ROKU call" },
  { src: "assets/testimonials/result-35.jpg", alt: "Member's NVDA call gain of $2,350" },
  { src: "assets/testimonials/result-36.jpg", alt: "New member's first investment and thanks to the group" },
  { src: "assets/testimonials/result-37.jpg", alt: "Options gains on ABNB, CRWD, GS, SNOW and ZM" },
  { src: "assets/testimonials/result-38.jpg", alt: "Options gains on DKNG, GS, OKTA and RBLX" },
  { src: "assets/testimonials/result-39.jpg", alt: "Member's Nami Inu wallet worth $29,128" },
  { src: "assets/testimonials/result-40.jpg", alt: "Bitcoin perpetual futures long showing $830 profit" },
];

// Placeholder slides shown until real screenshots are added above.
const PLACEHOLDER_COUNT = 6;

(function () {
  // Pages in subfolders (like /ht/) set data-root="../" so asset paths still resolve.
  const ROOT = document.body.dataset.root || "";
  const KR = document.documentElement.lang === "ht";
  const T = KR
    ? { open: "Louvri meni an", close: "Fèmen meni an", of: "sou", enlarge: "Wè an gran", result: "Rezilta", goTo: "Ale nan rezilta" }
    : { open: "Open menu", close: "Close menu", of: "of", enlarge: "Enlarge", result: "Student result", goTo: "Go to result" };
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
      toggle.setAttribute("aria-label", open ? T.close : T.open);
    });
    nav.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      })
    );
  }

  // TradeIQ Pro waitlist form
  const wl = document.getElementById("waitlist");
  if (wl) {
    const msg = wl.querySelector(".wl-msg");
    const input = wl.querySelector('input[type="email"]');
    const btn = wl.querySelector('button[type="submit"]');
    const say = (text, cls) => { msg.textContent = text; msg.className = "wl-msg " + cls; };
    input.addEventListener("input", () => say("", ""));
    const flag = new URLSearchParams(location.search).get("waitlist");
    if (flag) {
      say(flag === "ok" ? wl.dataset.ok : wl.dataset.error, flag === "ok" ? "ok" : "err");
      history.replaceState(null, "", location.pathname + location.hash);
    }
    wl.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = input.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { say(wl.dataset.invalid, "err"); input.focus(); return; }
      btn.disabled = true;
      try {
        const res = await fetch("/api/waitlist", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, lang: wl.dataset.lang, source: "tradeiq", company: wl.company.value }),
        });
        const out = await res.json().catch(() => ({}));
        if (res.ok && out.ok) { say(wl.dataset.ok, "ok"); input.value = ""; }
        else say(out.error === "invalid_email" ? wl.dataset.invalid : wl.dataset.error, "err");
      } catch { say(wl.dataset.error, "err"); }
      btn.disabled = false;
    });
  }

  // Carousel
  const track = document.getElementById("carTrack");
  const dotsBox = document.getElementById("carDots");
  if (!track) return;

  const items = TESTIMONIALS.length
    ? TESTIMONIALS
    : Array.from({ length: PLACEHOLDER_COUNT }, (_, i) => ({ placeholder: `${T.result} ${i + 1}` }));

  items.forEach((item, i) => {
    const slide = document.createElement("div");
    slide.className = "slide";
    slide.setAttribute("role", "group");
    slide.setAttribute("aria-roledescription", "slide");
    slide.setAttribute("aria-label", `${i + 1} ${T.of} ${items.length}`);
    if (item.src) {
      const btn = document.createElement("button");
      btn.className = "slide-open";
      btn.setAttribute("aria-label", `${T.enlarge}: ${item.alt || `${T.result} ${i + 1}`}`);
      const img = document.createElement("img");
      img.src = ROOT + item.src;
      img.alt = item.alt || `${T.result} ${i + 1}`;
      img.loading = "lazy";
      btn.appendChild(img);
      btn.addEventListener("click", () => openLightbox(i));
      slide.appendChild(btn);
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

  const MAX_DOTS = 12;
  function renderDots() {
    dotsBox.innerHTML = "";
    if (pages() > MAX_DOTS) {
      const counter = document.createElement("p");
      counter.className = "car-counter";
      counter.setAttribute("aria-live", "polite");
      dotsBox.appendChild(counter);
      updateDots();
      return;
    }
    for (let i = 0; i < pages(); i++) {
      const b = document.createElement("button");
      b.setAttribute("aria-label", `${T.goTo} ${i + 1}`);
      b.addEventListener("click", () => goTo(i));
      dotsBox.appendChild(b);
    }
    updateDots();
  }
  function updateDots() {
    const c = current();
    const counter = dotsBox.querySelector(".car-counter");
    if (counter) {
      counter.textContent = `${Math.min(c + 1, slides.length)} / ${slides.length}`;
      return;
    }
    Array.from(dotsBox.children).forEach((d, i) => d.setAttribute("aria-current", String(i === c)));
  }

  // Lightbox: tap a screenshot to see it full size
  const box = document.getElementById("lightbox");
  const boxImg = document.getElementById("lightboxImg");
  const boxCount = document.getElementById("lightboxCount");
  let boxIndex = 0;
  function showInBox(i) {
    boxIndex = (i + items.length) % items.length;
    boxImg.src = ROOT + items[boxIndex].src;
    boxImg.alt = items[boxIndex].alt || "";
    boxCount.textContent = `${boxIndex + 1} / ${items.length}`;
  }
  function openLightbox(i) {
    if (!box || typeof box.showModal !== "function") { window.open(ROOT + items[i].src, "_blank"); return; }
    stop();
    showInBox(i);
    box.showModal();
  }
  if (box) {
    box.querySelector(".lb-close").addEventListener("click", () => box.close());
    box.querySelector(".lb-prev").addEventListener("click", () => showInBox(boxIndex - 1));
    box.querySelector(".lb-next").addEventListener("click", () => showInBox(boxIndex + 1));
    box.addEventListener("click", (e) => { if (e.target === box) box.close(); });
    box.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") showInBox(boxIndex + 1);
      if (e.key === "ArrowLeft") showInBox(boxIndex - 1);
    });
    box.addEventListener("close", () => { goTo(boxIndex); start(); });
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
