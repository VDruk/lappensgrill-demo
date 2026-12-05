(function () {
  "use strict";

  const LABELS = { brod: "Bröd", mos: "Mos/strips", meal: "Meal", pris: "" };
  const root = document.getElementById("menu-root");
  const chips = document.getElementById("chips");
  let sizeIndex = 1; // 150 g by default

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function priceCell(key, value) {
    const v = Array.isArray(value) ? value[sizeIndex] : value;
    const multi = Array.isArray(value) ? ` data-prices="${value.join(",")}"` : "";
    const label = LABELS[key] ? `<small>${LABELS[key]}</small>` : "";
    return `<span class="price"${multi}>${label}<b>${v}</b><i>kr</i></span>`;
  }

  function dish(d) {
    const prices = ["brod", "mos", "meal", "pris"].filter((k) => d[k] != null).map((k) => priceCell(k, d[k])).join("");
    const tag = d.tagg ? `<span class="tag">${esc(d.tagg)}</span>` : "";
    const info = d.info ? `<p class="dish-info">${esc(d.info)}</p>` : "";
    const keys = ["brod", "mos", "meal", "pris"].filter((k) => d[k] != null);
    const single = keys.length === 1 && !LABELS[keys[0]] ? " single" : "";
    return `<li class="dish${single}"><div class="dish-text"><h4>${esc(d.namn)}${tag}</h4>${info}</div><div class="prices">${prices}</div></li>`;
  }

  function render() {
    let html = "";
    let chipHtml = "";
    for (const cat of window.MENY) {
      chipHtml += `<a href="#${cat.id}" data-id="${cat.id}">${esc(cat.namn)}</a>`;
      let sizes = "";
      if (cat.storlekar) {
        sizes = `<div class="sizes" role="radiogroup" aria-label="Välj storlek">` +
          cat.storlekar.map((s, i) => `<button type="button" role="radio" aria-checked="${i === sizeIndex}" data-size="${i}">${s}</button>`).join("") +
          `</div>`;
      }
      html += `<section class="cat${cat.kompakt ? " compact" : ""}" id="${cat.id}" aria-labelledby="h-${cat.id}">
        <div class="cat-head"><h3 id="h-${cat.id}">${esc(cat.namn)}</h3>${sizes}</div>
        <ul class="dishes">${cat.ratter.map(dish).join("")}</ul>
      </section>`;
    }
    root.innerHTML = html;
    chips.innerHTML = `<div class="chips-inner">${chipHtml}</div>`;
  }

  function setSize(i) {
    sizeIndex = i;
    document.querySelectorAll(".sizes button").forEach((b) => b.setAttribute("aria-checked", String(+b.dataset.size === i)));
    document.querySelectorAll(".price[data-prices]").forEach((p) => {
      p.querySelector("b").textContent = p.dataset.prices.split(",")[i];
    });
  }

  root.addEventListener("click", (e) => {
    const b = e.target.closest(".sizes button");
    if (b) setSize(+b.dataset.size);
  });

  // Highlight the active category chip while scrolling
  function scrollSpy() {
    const links = [...chips.querySelectorAll("a")];
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((l) => {
          const on = l.dataset.id === en.target.id;
          l.classList.toggle("active", on);
          // Scroll only the chip row sideways – never the page itself
          if (on) {
            const row = l.parentElement;
            row.scrollTo({ left: l.offsetLeft - (row.clientWidth - l.offsetWidth) / 2, behavior: "smooth" });
          }
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll(".cat").forEach((s) => io.observe(s));
  }

  // Open now / closed status, Swedish time
  function status() {
    const el = document.getElementById("status");
    const parts = Object.fromEntries(new Intl.DateTimeFormat("sv-SE", {
      timeZone: "Europe/Stockholm", month: "numeric", hour: "numeric", minute: "numeric", hour12: false,
    }).formatToParts(new Date()).map((p) => [p.type, p.value]));
    const month = +parts.month, mins = (+parts.hour % 24) * 60 + +parts.minute;
    const summer = month >= 6 && month <= 8;
    const close = summer ? 22 : 21;
    const open = mins >= 10 * 60 && mins < close * 60;
    el.classList.toggle("open", open);
    el.querySelector(".status-text").textContent = open
      ? `Öppet nu · stänger ${close}:00`
      : `Stängt just nu · öppnar ${mins >= close * 60 ? "i morgon " : ""}10:00`;
    document.querySelector(`.hours-row[data-season="${summer ? "summer" : "regular"}"]`)?.classList.add("current");
  }

  // Reviews: mix sources, show as an endless, slowly moving strip
  function reviews() {
    const box = document.getElementById("marquee");
    if (!box || !window.OMDOMEN) return;
    const list = [...window.OMDOMEN];
    for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; }
    const card = (r) => `<figure class="review"><blockquote>”${esc(r.text)}”</blockquote>
      <cite><span class="src-badge ${r.kalla.toLowerCase()}">${esc(r.kalla)}</span>${esc(r.namn)}${r.datum ? " · " + esc(r.datum) : ""}</cite></figure>`;
    const cards = list.map(card).join("");
    box.innerHTML = `<div class="marquee-track">${cards}${cards}</div>`; // doubled for a seamless loop
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const track = box.firstElementChild;
    let paused = false, resumeTimer, pos = 0, last = performance.now();
    const pause = () => { paused = true; clearTimeout(resumeTimer); };
    const resume = () => { clearTimeout(resumeTimer); resumeTimer = setTimeout(() => { pos = box.scrollLeft; paused = false; }, 2500); };
    box.addEventListener("pointerenter", pause);
    box.addEventListener("pointerleave", resume);
    box.addEventListener("touchstart", pause, { passive: true });
    box.addEventListener("touchend", resume);
    box.addEventListener("wheel", () => { pause(); resume(); }, { passive: true });
    (function tick(now) {
      const dt = Math.min(now - last, 100); last = now;
      const half = track.scrollWidth / 2;
      if (!paused) { pos += dt * 0.035; if (pos >= half) pos -= half; box.scrollLeft = pos; }
      else if (box.scrollLeft >= half) { box.scrollLeft -= half; }
      requestAnimationFrame(tick);
    })(last);
  }

  render();
  reviews();
  scrollSpy();
  status();
  setInterval(status, 60000);
  document.getElementById("year").textContent = new Date().getFullYear();
})();
