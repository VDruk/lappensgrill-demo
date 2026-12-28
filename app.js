(function () {
  "use strict";

  const LABELS = { brod: "Bröd", mos: "Mos/strips", strips: "Strips", meal: "Meal", pris: "" };
  const root = document.getElementById("menu-root");
  const chips = document.getElementById("chips");
  let sizeIndex = 1; // 150 g by default

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function priceCell(key, value, labelText) {
    const v = Array.isArray(value) ? value[sizeIndex] : value;
    const multi = Array.isArray(value) ? ` data-prices="${value.join(",")}"` : "";
    const text = labelText || LABELS[key];
    const label = text ? `<small>${text}</small>` : "";
    return `<span class="price"${multi}>${label}<b>${v}</b><i>kr</i></span>`;
  }

  function dish(d) {
    const keys = ["brod", "mos", "strips", "meal", "pris"].filter((k) => d[k] != null);
    const split = d.strips != null; // mos and strips have different prices
    const prices = keys.map((k) => priceCell(k, d[k], split && k === "mos" ? "Mos" : "")).join("");
    const tag = d.tagg ? `<span class="tag">${esc(d.tagg)}</span>` : "";
    const info = d.info ? `<p class="dish-info">${esc(d.info)}</p>` : "";
    const single = keys.length === 1 && !LABELS[keys[0]] ? " single" : "";
    return `<li class="dish${single}"><div class="dish-text"><h4>${esc(d.namn)}${tag}</h4>${info}</div><div class="prices${split ? " split" : ""}">${prices}</div></li>`;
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
    // ?sasong=sommar / ?sasong=vinter shows the other season's photo and "Nu" label (handy for demos)
    const force = new URLSearchParams(location.search).get("sasong");
    const season = force === "sommar" ? true : force === "vinter" ? false : summer;
    document.querySelectorAll(".hours-row").forEach((r) =>
      r.classList.toggle("current", r.dataset.season === (season ? "summer" : "regular")));
    // Summer photo in summer, the winter aerial the rest of the year
    const img = document.querySelector(".hours-img");
    if (img && !season && img.dataset.winter && !img.dataset.swapped) {
      img.src = img.dataset.winter;
      img.alt = img.dataset.winterAlt;
      img.dataset.swapped = "1";
    }
  }

  // Reviews: mix sources, show as an endless, slowly moving strip
  function reviews() {
    const box = document.getElementById("marquee");
    if (!box || !window.OMDOMEN) return;
    const list = [...window.OMDOMEN];
    for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; }
    const badge = (k) => k === "Google"
      ? `<span class="src-badge google">${[..."Google"].map((c) => `<b>${c}</b>`).join("")}</span>`
      : `<span class="src-badge ${k.toLowerCase()}">${esc(k)}</span>`;
    const card = (r) => `<figure class="review"><blockquote>”${esc(r.text)}”</blockquote>
      <cite>${badge(r.kalla)}${esc(r.namn)}${r.datum ? " · " + esc(r.datum) : ""}</cite></figure>`;
    const cards = list.map(card).join("");
    box.innerHTML = `<div class="marquee-track">${cards}${cards}</div>`; // doubled for a seamless loop
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const all = box.querySelectorAll(".review");
    const period = () => all[list.length].offsetLeft - all[0].offsetLeft; // width of one full set
    let pos = 0, last = performance.now(), userActive = false, hover = false, ours = false, idle;

    // Any scroll we did not cause ourselves = the visitor is swiping. Hand over control until they stop.
    box.addEventListener("scroll", () => {
      if (ours) { ours = false; return; }
      userActive = true;
      clearTimeout(idle);
      idle = setTimeout(() => { userActive = false; pos = box.scrollLeft; }, 2500);
    }, { passive: true });
    box.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") hover = true; });
    box.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") { hover = false; pos = box.scrollLeft; } });
    box.addEventListener("touchstart", () => { userActive = true; clearTimeout(idle); }, { passive: true });

    (function tick(now) {
      const dt = Math.min(now - last, 100); last = now;
      if (!userActive && !hover) {
        const p = period();
        pos += dt * 0.035;
        if (pos >= p) pos -= p;                       // jump back by exactly one set – looks identical
        if (Math.abs(box.scrollLeft - pos) >= 1) { ours = true; box.scrollLeft = pos; }
      }
      requestAnimationFrame(tick);
    })(last);
  }

  // Logo = back to the very top (the header is fixed, so "#top" alone doesn't move the page)
  document.querySelector(".topbar-logo")?.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    history.replaceState(null, "", location.pathname + location.search);
  });

  render();
  reviews();
  scrollSpy();
  status();
  setInterval(status, 60000);
  document.getElementById("year").textContent = new Date().getFullYear();
})();
