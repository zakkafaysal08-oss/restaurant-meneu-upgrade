(() => {
  const R = window.RESTAURANT || {};
  const MENU = window.MENU || [];
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s = "") => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const slug = s => s.toLowerCase().normalize("NFD").replace(/[^\w]+/g, "-").replace(/^-|-$/g, "");
  const fmt = n => {
    const v = Number(n).toFixed(Number(n) % 1 ? 2 : 0);
    return R.currencyAfter ? `${v} ${R.currency}` : `${R.currency}${v}`;
  };

  const TAGS = {
    popular: "★ Popular", new: "New", veg: "Vegetarian", vegan: "Vegan", gf: "Gluten free", spicy: "🌶 Spicy",
  };
  const usedTags = new Set(MENU.flatMap(c => c.items.flatMap(it => it.tags || [])));
  if (usedTags.has("vegan")) usedTags.add("veg");
  // Only offer filters that at least one dish actually uses
  const FILTERS = [["veg", "🥕 Veg"], ["vegan", "🌱 Vegan"], ["gf", "Gluten free"], ["spicy", "🌶 Spicy"]].filter(([k]) => usedTags.has(k));

  // Flatten items with stable ids
  MENU.forEach(c => c.items.forEach((it, i) => { it.id = `${slug(c.category)}-${i}`; it.category = c.category; }));
  const byId = Object.fromEntries(MENU.flatMap(c => c.items).map(it => [it.id, it]));

  // ── Theme
  const root = document.documentElement;
  const store = (k, v) => { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch { return null; } };
  const saved = store("theme");
  if (saved ? saved === "dark" : matchMedia("(prefers-color-scheme: dark)").matches) root.dataset.theme = "dark";
  $("#theme-toggle").onclick = () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "" : "dark";
    store("theme", root.dataset.theme || "light");
  };

  // ── Header / footer
  document.title = `${R.name} · Menu`;
  $("#r-name").textContent = R.name;
  if (R.logo) {
    const img = Object.assign(document.createElement("img"), { src: R.logo, alt: "", className: "logo" });
    img.onerror = () => img.remove();
    $(".hero-inner").prepend(img);
  }
  $("#r-tagline").textContent = R.tagline || "";
  if (R.hours) { $("#r-hours").textContent = "🕒 " + R.hours; $("#r-hours").hidden = false; }
  if (R.heroImage) $(".hero-bg").style.backgroundImage = `url("${R.heroImage}")`;
  const links = [
    R.phone && [`tel:${R.phone}`, "📞 Call"],
    R.whatsapp && [`https://wa.me/${R.whatsapp}`, "💬 WhatsApp"],
    R.mapsUrl && [R.mapsUrl, "📍 Directions"],
    R.instagram && [R.instagram, "📸 Instagram"],
  ].filter(Boolean);
  $("#hero-actions").innerHTML = links.map(([h, t]) => `<a href="${esc(h)}" target="_blank" rel="noopener">${t}</a>`).join("");
  $("#footer").innerHTML = [
    `<strong>${esc(R.name)}</strong>`,
    R.address && `<span>📍 ${R.mapsUrl ? `<a href="${esc(R.mapsUrl)}" target="_blank" rel="noopener">${esc(R.address)}</a>` : esc(R.address)}</span>`,
    R.hours && `<span>🕒 ${esc(R.hours)}</span>`,
    R.phone && `<span>📞 <a href="tel:${esc(R.phone)}">${esc(R.phone)}</a></span>`,
    `<span>Please tell us about any allergies.</span>`,
  ].filter(Boolean).join("");

  // ── Order state
  let order;
  try { order = new Map(JSON.parse(sessionStorage.getItem("order") || "[]")); } catch { order = new Map(); }
  const saveOrder = () => { try { sessionStorage.setItem("order", JSON.stringify([...order])); } catch {} renderOrderBar(); render(); };
  const setQty = (id, q) => { q > 0 ? order.set(id, q) : order.delete(id); saveOrder(); };

  // ── Filters
  const active = new Set();
  $("#filters").hidden = !FILTERS.length;
  $("#filters").innerHTML = FILTERS.map(([k, l]) => `<button class="chip" data-f="${k}" aria-pressed="false">${l}</button>`).join("");
  $("#filters").onclick = e => {
    const b = e.target.closest("[data-f]"); if (!b) return;
    const k = b.dataset.f; active.has(k) ? active.delete(k) : active.add(k);
    b.setAttribute("aria-pressed", active.has(k)); render();
  };
  let query = "";
  $("#search").addEventListener("input", e => { query = e.target.value.trim().toLowerCase(); render(); });

  const matches = it => {
    const tags = it.tags || [];
    // vegan dishes are also vegetarian
    for (const f of active) if (!(tags.includes(f) || (f === "veg" && tags.includes("vegan")))) return false;
    return !query || `${it.name} ${it.desc || ""} ${it.category}`.toLowerCase().includes(query);
  };

  // ── Render
  function card(it) {
    const q = order.get(it.id);
    const tags = (it.tags || []).filter(t => TAGS[t]).map(t => `<span class="tag ${t}">${TAGS[t]}</span>`).join("");
    return `<button class="card${it.soldOut ? " sold" : ""}" data-id="${it.id}">
      <div class="card-body">
        <h3>${esc(it.name)}</h3>
        ${it.desc ? `<p>${esc(it.desc)}</p>` : ""}
        <div class="card-foot">
          <span class="price">${it.soldOut ? "Sold out" : fmt(it.price)}</span>
          <span class="tags">${tags}</span>
          ${q ? `<span class="qty-badge">×${q}</span>` : ""}
        </div>
      </div>
      ${it.image ? `<img class="thumb" src="${esc(it.image)}" alt="" loading="lazy" onerror="this.remove()" />` : ""}
    </button>`;
  }

  function render() {
    let shown = 0;
    const html = MENU.map(c => {
      const items = c.items.filter(matches);
      shown += items.length;
      if (!items.length) return "";
      return `<section class="section" id="${slug(c.category)}">
        <h2>${c.icon ? c.icon + " " : ""}${esc(c.category)} <small>${items.length}</small></h2>
        <div class="grid">${items.map(card).join("")}</div>
      </section>`;
    }).join("");
    $("#menu").innerHTML = html;
    $("#empty").hidden = shown > 0;
    $("#cats").innerHTML = MENU.filter(c => c.items.some(matches))
      .map(c => `<a href="#${slug(c.category)}">${esc(c.category)}</a>`).join("");
    observe();
  }

  // ── Scroll spy
  let io;
  function observe() {
    io?.disconnect();
    io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        document.querySelectorAll("#cats a").forEach(a => {
          const on = a.getAttribute("href") === "#" + e.target.id;
          a.classList.toggle("active", on);
          if (on) a.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
        });
      });
    }, { rootMargin: "-140px 0px -60% 0px" });
    document.querySelectorAll(".section").forEach(s => io.observe(s));
  }

  // ── Item dialog
  const itemDlg = $("#item-dialog");
  $("#menu").onclick = e => {
    const c = e.target.closest(".card"); if (!c) return;
    openItem(byId[c.dataset.id]);
  };
  function openItem(it) {
    let q = order.get(it.id) || 1;
    const tags = (it.tags || []).filter(t => TAGS[t]).map(t => `<span class="tag ${t}">${TAGS[t]}</span>`).join("");
    $("#item-body").innerHTML = `
      ${it.image ? `<img class="item-img" src="${esc(it.image)}" alt="${esc(it.name)}" onerror="this.remove()" />` : ""}
      <div class="item-content">
        <h2>${esc(it.name)}</h2>
        ${tags ? `<div class="tags">${tags}</div>` : ""}
        ${it.desc ? `<p>${esc(it.desc)}</p>` : ""}
        <div class="price" style="font-size:20px">${it.soldOut ? "Sold out" : fmt(it.price)}</div>
        ${it.soldOut ? "" : `<div class="add-row">
          <div class="stepper"><button data-d="-1" aria-label="Less">−</button><output>${q}</output><button data-d="1" aria-label="More">+</button></div>
          <button class="btn primary" id="add-btn"></button>
        </div>`}
      </div>`;
    const update = () => {
      $("output", itemDlg).textContent = q;
      $("#add-btn").textContent = `${order.has(it.id) ? "Update" : "Add"} · ${fmt(it.price * q)}`;
    };
    if (!it.soldOut) {
      update();
      itemDlg.querySelectorAll("[data-d]").forEach(b => b.onclick = () => { q = Math.max(order.has(it.id) ? 0 : 1, q + +b.dataset.d); update(); });
      $("#add-btn").onclick = () => { setQty(it.id, q); itemDlg.close(); };
    }
    itemDlg.showModal();
  }

  // ── Order bar & dialog
  const total = () => [...order].reduce((s, [id, q]) => s + (byId[id] ? byId[id].price * q : 0), 0);
  function renderOrderBar() {
    const count = [...order.values()].reduce((a, b) => a + b, 0);
    $("#order-bar").hidden = count === 0;
    $("#order-count").textContent = count;
    $("#order-total").textContent = fmt(total());
  }
  const orderDlg = $("#order-dialog");
  function renderOrder() {
    $("#order-list").innerHTML = [...order].filter(([id]) => byId[id]).map(([id, q]) => `
      <li><span class="name">${esc(byId[id].name)}</span>
        <span class="stepper"><button data-id="${id}" data-d="-1" aria-label="Less">−</button><output>${q}</output><button data-id="${id}" data-d="1" aria-label="More">+</button></span>
        <strong>${fmt(byId[id].price * q)}</strong></li>`).join("") || `<li class="empty">Your order is empty.</li>`;
    $("#order-total-2").textContent = fmt(total());
    const send = $("#order-send");
    send.hidden = !R.whatsapp || order.size === 0;
    if (R.whatsapp) {
      const lines = [...order].filter(([id]) => byId[id]).map(([id, q]) => `${q}× ${byId[id].name} — ${fmt(byId[id].price * q)}`);
      const note = $("#order-note").value.trim();
      const msg = `Hello ${R.name}! My order:\n${lines.join("\n")}\nTotal: ${fmt(total())}${note ? `\nNote: ${note}` : ""}`;
      send.href = `https://wa.me/${R.whatsapp}?text=${encodeURIComponent(msg)}`;
    }
  }
  $("#order-bar").onclick = () => { renderOrder(); orderDlg.showModal(); };
  $("#order-list").onclick = e => {
    const b = e.target.closest("[data-d]"); if (!b) return;
    setQty(b.dataset.id, (order.get(b.dataset.id) || 0) + +b.dataset.d);
    order.size ? renderOrder() : orderDlg.close();
  };
  $("#order-note").addEventListener("input", renderOrder);
  $("#order-clear").onclick = () => { order.clear(); saveOrder(); orderDlg.close(); };

  // Close dialogs by tapping the backdrop
  [itemDlg, orderDlg].forEach(d => d.addEventListener("click", e => { if (e.target === d) d.close(); }));

  render();
  renderOrderBar();
})();
