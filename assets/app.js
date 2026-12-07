{
  const R = window.RESTAURANT, MENU = window.MENU;
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s = "") => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const store = (k, v) => { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch { return null; } };
  const money = n => `${R.currency}${Number(n).toFixed(2).replace(/\.00$/, "")}`;

  /* ── Icons (inline SVG) */
  const P = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
    chat: '<path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12Z"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>', arrow: '<path d="M9 6l6 6-6 6"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>',
  };
  const icon = k => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${P[k]}</svg>`;
  const BEAN = '<svg viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="32" cy="32" rx="20" ry="27" transform="rotate(28 32 32)" fill="#c8417f"/><path d="M22 12c12 10 8 30 20 40" stroke="#2b3f36" stroke-width="4" fill="none" stroke-linecap="round"/></svg>';
  document.querySelectorAll("[data-i]").forEach(el => el.innerHTML = icon(el.dataset.i));

  /* ── Language */
  const T = {
    en: { lang: "عربي", picks: "Our picks", search: "Search the menu…", add: "Add", update: "Update", added: "Added", view: "View my order",
      order: "My order", total: "Total", dine: "Dine in", pickup: "Pick up", name: "Your name", table: "Table number", note: "Notes for the kitchen",
      notePh: "Allergies, no onions…", send: "Send on WhatsApp", waiter: "Show the waiter", back: "Back", clear: "Clear order", emptyOrder: "Your order is empty.",
      openNow: t => `Open now · until ${t}`, closed: t => `Closed · opens at ${t}`, call: "Call", wa: "WhatsApp", dir: "Directions",
      visit: "Visit us", addr: "Address", hours: "Opening hours", daily: "Every day", phoneL: "Phone", none: "No dishes match your search.",
      sold: "Sold out", sea: "Mediterranean Sea", road: "Seaside Road", hint: "Your order is sent to the café on WhatsApp — nothing is charged online.",
      msgHi: "Hello Kalamus! I'd like to order:", msgName: "Name", msgTable: "Table", msgPick: "For pick-up", msgNote: "Note", foot: "Kalamus Coffee Shop · Qalamoun, Lebanon" },
    ar: { lang: "English", picks: "اختياراتنا", search: "ابحث في القائمة…", add: "أضف", update: "تحديث", added: "تمت الإضافة", view: "عرض طلبي",
      order: "طلبي", total: "المجموع", dine: "في المقهى", pickup: "استلام", name: "الاسم", table: "رقم الطاولة", note: "ملاحظات للمطبخ",
      notePh: "حساسية، بدون بصل…", send: "أرسل عبر واتساب", waiter: "أظهره للنادل", back: "رجوع", clear: "مسح الطلب", emptyOrder: "طلبك فارغ.",
      openNow: t => `مفتوح الآن · حتى ${t}`, closed: t => `مغلق · يفتح ${t}`, call: "اتصال", wa: "واتساب", dir: "الاتجاهات",
      visit: "زورونا", addr: "العنوان", hours: "ساعات العمل", daily: "كل يوم", phoneL: "الهاتف", none: "لا توجد أصناف مطابقة لبحثك.",
      sold: "نفد", sea: "البحر المتوسط", road: "طريق البحر", hint: "يُرسل طلبك إلى المقهى عبر واتساب — لا دفع عبر الإنترنت.",
      msgHi: "مرحباً كالاموس! أريد أن أطلب:", msgName: "الاسم", msgTable: "الطاولة", msgPick: "للاستلام", msgNote: "ملاحظة", foot: "مقهى كالاموس · القلمون، لبنان" },
  };
  let lang = store("lang") === "ar" ? "ar" : "en";
  const t = k => T[lang][k];
  const L = (o, k = "name") => (lang === "ar" && o[k + "Ar"]) || o[k] || "";

  const clock = hhmm => {
    const [h, m] = hhmm.split(":").map(Number), h12 = h % 12 || 12, mm = m ? `:${String(m).padStart(2, "0")}` : "";
    if (lang === "ar") return `${h12}${mm} ${h < 12 ? (h < 5 ? "بعد منتصف الليل" : "صباحاً") : "مساءً"}`;
    return `${h12}${mm} ${h < 12 ? "AM" : "PM"}`;
  };
  function isOpen() {
    const p = new Intl.DateTimeFormat("en-GB", { timeZone: R.timezone, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
    const now = +p.find(x => x.type === "hour").value * 60 + +p.find(x => x.type === "minute").value;
    const [o, c] = [R.open, R.close].map(s => s.split(":").reduce((h, m) => h * 60 + +m));
    return o < c ? now >= o && now < c : now >= o || now < c;
  }

  /* ── Data index */
  const items = [];
  MENU.forEach(g => g.sections.forEach(s => { s.id = slug(s.name); s.items.forEach((it, i) => { it.id = `${s.id}-${i}`; it.sec = s; items.push(it); }); }));
  const byId = Object.fromEntries(items.map(it => [it.id, it]));

  /* ── Order state */
  let order;
  try { order = new Map(JSON.parse(sessionStorage.getItem("order") || "[]").filter(([id]) => byId[id])); } catch { order = new Map(); }
  let info = { type: "dine", name: "", table: "", note: "" };
  const save = () => { try { sessionStorage.setItem("order", JSON.stringify([...order])); } catch {} };
  const total = () => [...order].reduce((s, [id, q]) => s + byId[id].price * q, 0);
  const setQty = (id, q) => { q > 0 ? order.set(id, q) : order.delete(id); save(); refreshCounts(); };

  /* ── Static parts */
  function renderHero() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    $("#lang-btn").textContent = t("lang");
    $("#kind").textContent = `${L(R, "kind")} · ${lang === "ar" ? "القلمون" : "Qalamoun"}`;
    $("#tagline").textContent = L(R, "tagline");
    const open = isOpen();
    $("#status").className = "status" + (open ? "" : " closed");
    $("#status").textContent = open ? t("openNow")(clock(R.close)) : t("closed")(clock(R.open));
    $("#actions").innerHTML = actions("sage", "line", "line");
    $("#picks-title").textContent = t("picks");
    $("#search").placeholder = t("search");
    $("#tiles").innerHTML = MENU.filter(g => g.image).map(g =>
      `<a class="tile" href="#${g.sections[0].id}"><img src="${esc(g.image)}" alt="" loading="lazy"><span>${esc(L(g))}</span></a>`).join("");
    $("#order-label").textContent = t("view");
    $("#footer").textContent = t("foot");
    renderVisit();
  }
  function actions(a, b, c) {
    return [
      R.phone && `<a class="btn ${a}" href="tel:${esc(R.phone)}">${icon("phone")}${t("call")}</a>`,
      R.whatsapp && `<a class="btn ${b}" href="https://wa.me/${esc(R.whatsapp)}" target="_blank" rel="noopener">${icon("chat")}${t("wa")}</a>`,
      R.mapsUrl && `<a class="btn ${c}" href="${esc(R.mapsUrl)}" target="_blank" rel="noopener">${icon("pin")}${t("dir")}</a>`,
    ].filter(Boolean).join("");
  }
  const collage = ["Mushroom Beef Burger", "Strawberry Blueberry Mojito", "Lotus"].map(n => items.find(i => i.name === n)).filter(i => i && i.image);
  $("#collage").innerHTML = collage.map(i => `<img src="${esc(i.image)}" alt="">`).join("") + `<div class="bean">${BEAN}</div>`;

  function renderVisit() {
    const phoneTxt = R.phone.replace("+961", "0").replace(/^(\d{2})(\d{3})(\d{3})$/, "$1 $2 $3");
    $("#visit").innerHTML = `
      <div class="map" role="img" aria-label="${esc(L(R, "address"))}">${mapSvg()}</div>
      <div class="info">
        <h2>${t("visit")}</h2>
        <dl>
          <div><dt>${t("addr")}</dt><dd>${esc(L(R, "address"))}</dd></div>
          <div><dt>${t("hours")}</dt><dd>${t("daily")} · ${clock(R.open)} – ${clock(R.close)}</dd></div>
          <div><dt>${t("phoneL")}</dt><dd><a href="tel:${esc(R.phone)}" dir="ltr">${esc(phoneTxt)}</a></dd></div>
        </dl>
        <div class="actions">${actions("sage", "line", "line")}</div>
      </div>`;
  }
  // A drawn map of the spot: sea to the west, the coast road, the café pin.
  function mapSvg() {
    return `<svg viewBox="0 0 600 360" preserveAspectRatio="xMidYMid slice">
      <defs><linearGradient id="sea" x1="0" x2="1"><stop offset="0" stop-color="#5f93a8"/><stop offset="1" stop-color="#8dbccb"/></linearGradient></defs>
      <rect width="600" height="360" fill="#e4e6d3"/>
      <path d="M0 0H190C170 70 215 120 195 190S150 300 175 360H0Z" fill="url(#sea)"/>
      <path d="M190 0C170 70 215 120 195 190S150 300 175 360" stroke="#f3efdc" stroke-width="10" fill="none"/>
      <path d="M232 0C212 70 257 120 237 190S192 300 217 360" stroke="#fff" stroke-width="16" fill="none"/>
      <path d="M232 0C212 70 257 120 237 190S192 300 217 360" stroke="#d9cfa6" stroke-width="2" stroke-dasharray="10 9" fill="none"/>
      <g fill="#cfd3bb">${[[290, 30, 70, 46], [380, 40, 90, 60], [300, 250, 80, 56], [410, 230, 110, 70], [500, 110, 80, 80], [280, 120, 40, 30]].map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/>`).join("")}</g>
      <path d="M237 190H600M262 90H600" stroke="#fff" stroke-width="9"/>
      <g fill="#a9c49b"><circle cx="560" cy="300" r="26"/><circle cx="530" cy="320" r="18"/><circle cx="470" cy="40" r="16"/></g>
      <text x="20" y="44" fill="#fff" font-size="15" font-style="italic" font-family="DM Sans, sans-serif" opacity=".9">${t("sea")}</text>
      <text x="0" y="0" transform="translate(262 300) rotate(-80)" fill="#6b7563" font-size="13" font-weight="700" font-family="DM Sans, sans-serif">${t("road")}</text>
      <ellipse cx="268" cy="180" rx="22" ry="8" fill="#c8417f" opacity=".3"/>
      <path d="M268 178s-20-17-20-32a20 20 0 0 1 40 0c0 15-20 32-20 32Z" fill="#2b3f36" stroke="#fff" stroke-width="3"/>
      <circle cx="268" cy="146" r="7" fill="#c8417f"/>
      <rect x="290" y="128" width="${lang === "ar" ? 92 : 104}" height="34" rx="17" fill="#2b3f36"/>
      <text x="${lang === "ar" ? 336 : 342}" y="150" text-anchor="middle" fill="#d9dcc2" font-size="15" font-weight="700" font-family="DM Sans, IBM Plex Sans Arabic, sans-serif">${esc(L(R))}</text>
    </svg>`;
  }

  /* ── Picks carousel */
  function renderPicks() {
    const picks = items.filter(i => i.featured && i.image);
    $("#picks-band").hidden = !picks.length;
    $("#picks").innerHTML = picks.map(i => `
      <div class="pick" data-open="${i.id}" role="button" tabindex="0">
        <img src="${esc(i.image)}" alt="" loading="lazy">
        <div class="meta"><div><b>${esc(L(i))}</b><small>${money(i.price)}</small></div>${addBtn(i)}</div>
      </div>`).join("");
  }
  const scrollPicks = d => { const p = $("#picks"); p.scrollBy({ left: d * p.clientWidth * 0.8 * (lang === "ar" ? -1 : 1), behavior: "smooth" }); };
  $("#prev").onclick = () => scrollPicks(-1);
  $("#next").onclick = () => scrollPicks(1);
  $("#picks").addEventListener("keydown", e => { if (e.key === "ArrowRight") scrollPicks(lang === "ar" ? -1 : 1); if (e.key === "ArrowLeft") scrollPicks(lang === "ar" ? 1 : -1); });
  $("#prev").setAttribute("aria-label", "Previous"); $("#next").setAttribute("aria-label", "Next");

  /* ── Menu */
  let query = "";
  const norm = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const match = i => !query || norm(`${i.name} ${i.nameAr} ${i.desc || ""} ${i.descAr || ""} ${i.sec.name} ${i.sec.nameAr}`).includes(query);
  const addBtn = i => i.soldOut ? "" : `<button class="add" type="button" data-add="${i.id}" aria-label="${t("add")} ${esc(L(i))}"${order.get(i.id) ? ` data-q="${order.get(i.id)}"` : ""}>${icon("plus")}</button>`;

  const card = i => `
    <div class="card${i.soldOut ? " sold" : ""}" data-open="${i.id}" role="button" tabindex="0">
      ${i.image ? `<img class="ph" src="${esc(i.image)}" alt="" loading="lazy">` : `<div class="ph none">${BEAN}</div>`}
      <div class="body"><b>${esc(L(i))}</b>${L(i, "desc") ? `<p>${esc(L(i, "desc"))}</p>` : ""}
        <div class="foot"><span class="price">${i.soldOut ? t("sold") : money(i.price)}</span>${addBtn(i)}</div></div>
    </div>`;
  const row = i => `
    <div class="row${i.soldOut ? " sold" : ""}" data-open="${i.id}" role="button" tabindex="0">
      ${i.image ? `<img src="${esc(i.image)}" alt="" loading="lazy">` : ""}
      <div class="txt"><div class="top"><b>${esc(L(i))}</b><i></i><span class="price">${i.soldOut ? t("sold") : money(i.price)}</span></div>
        ${L(i, "desc") ? `<p>${esc(L(i, "desc"))}</p>` : ""}</div>
      ${addBtn(i)}
    </div>`;

  function renderMenu() {
    let shown = 0;
    $("#menu").innerHTML = MENU.map(g => {
      const secs = g.sections.map(s => {
        const list = s.items.filter(match);
        shown += list.length;
        if (!list.length) return "";
        const photos = s.items.filter(i => i.image).length / s.items.length >= 0.7;
        return `<section class="section" id="${s.id}"><h3>${esc(L(s))} <small>${list.length}</small></h3>
          ${photos ? `<div class="grid">${list.map(card).join("")}</div>` : `<div class="list">${list.map(row).join("")}</div>`}</section>`;
      }).join("");
      return secs && `<div class="group"><div class="group-head"><h2>${esc(L(g))}</h2></div>${secs}</div>`;
    }).join("");
    $("#empty").textContent = t("none");
    $("#empty").hidden = shown > 0;
    $("#chips").innerHTML = MENU.flatMap(g => g.sections).filter(s => s.items.some(match))
      .map(s => `<a href="#${s.id}">${esc(L(s))}</a>`).join("");
    spy();
  }
  let io;
  function spy() {
    io?.disconnect();
    io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      document.querySelectorAll("#chips a").forEach(a => {
        const on = a.hash === "#" + e.target.id;
        a.classList.toggle("on", on);
        if (on) a.parentElement.scrollTo({ left: a.offsetLeft - 40, behavior: "smooth" });
      });
    }), { rootMargin: "-150px 0px -60% 0px" });
    document.querySelectorAll(".section").forEach(s => io.observe(s));
  }
  $("#search").addEventListener("input", e => { query = norm(e.target.value.trim()); renderMenu(); });

  /* ── Clicks: quick add / open */
  let toastTimer;
  const toast = msg => { const el = $("#toast"); el.textContent = msg; el.classList.add("on"); clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("on"), 1600); };
  document.addEventListener("click", e => {
    const add = e.target.closest("[data-add]");
    if (add) { const i = byId[add.dataset.add]; setQty(i.id, (order.get(i.id) || 0) + 1); toast(`${t("added")}: ${L(i)}`); return; }
    const op = e.target.closest("[data-open]");
    if (op) openItem(byId[op.dataset.open]);
    if (e.target.closest("[data-close]")) e.target.closest("dialog").close();
  });
  document.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.matches("[data-open]")) openItem(byId[e.target.dataset.open]); });

  function refreshCounts() {
    document.querySelectorAll("[data-add]").forEach(b => { const q = order.get(b.dataset.add); q ? b.dataset.q = q : delete b.dataset.q; });
    const n = [...order.values()].reduce((a, b) => a + b, 0);
    $("#order-bar").hidden = !n;
    $("#order-count").textContent = n;
    $("#order-total").textContent = money(total());
  }

  /* ── Item sheet */
  const itemDlg = $("#item-dialog");
  function openItem(i) {
    let q = order.get(i.id) || 1;
    $("#item-body").innerHTML = `
      ${i.image ? `<img class="item-img" src="${esc(i.image)}" alt="${esc(L(i))}">` : ""}
      <div class="pad">
        <h2>${esc(L(i))}</h2>
        ${L(i, "desc") ? `<p>${esc(L(i, "desc"))}</p>` : ""}
        <div class="big-price">${i.soldOut ? t("sold") : money(i.price)}</div>
        ${i.soldOut ? "" : `<div class="add-row">
          <div class="stepper"><button type="button" data-d="-1" aria-label="−">−</button><output>${q}</output><button type="button" data-d="1" aria-label="+">+</button></div>
          <button class="btn pink" type="button" id="add-btn"></button></div>`}
      </div>`;
    if (!i.soldOut) {
      const upd = () => { $("output", itemDlg).textContent = q; $("#add-btn").textContent = `${order.has(i.id) ? t("update") : t("add")} · ${money(i.price * q)}`; };
      itemDlg.querySelectorAll("[data-d]").forEach(b => b.onclick = () => { q = Math.max(order.has(i.id) ? 0 : 1, q + +b.dataset.d); upd(); });
      $("#add-btn").onclick = () => { setQty(i.id, q); itemDlg.close(); toast(`${t("added")}: ${L(i)}`); };
      upd();
    }
    itemDlg.showModal();
  }

  /* ── Order sheet */
  const orderDlg = $("#order-dialog");
  let waiterMode = false;
  function message() {
    const lines = [...order].map(([id, q]) => `${q}× ${L(byId[id])} — ${money(byId[id].price * q)}`);
    return [t("msgHi"), ...lines, `${t("total")}: ${money(total())}`,
      info.name && `${t("msgName")}: ${info.name}`,
      info.type === "dine" ? (info.table && `${t("msgTable")}: ${info.table}`) : t("msgPick"),
      info.note && `${t("msgNote")}: ${info.note}`].filter(Boolean).join("\n");
  }
  function renderOrder() {
    orderDlg.classList.toggle("waiter", waiterMode);
    if (!order.size) { $("#order-body").innerHTML = `<div class="pad"><h2>${t("order")}</h2><p>${t("emptyOrder")}</p></div>`; return; }
    if (waiterMode) {
      $("#order-body").innerHTML = `<div class="pad"><h2>${t("order")}</h2>
        <ul class="wl">${[...order].map(([id, q]) => `<li><b>${q}×</b>${esc(L(byId[id]))}</li>`).join("")}</ul>
        ${info.type === "dine" && info.table ? `<p class="big-price">${t("msgTable")}: ${esc(info.table)}</p>` : ""}
        ${info.note ? `<p>${esc(info.note)}</p>` : ""}
        <div class="sum"><span>${t("total")}</span><span>${money(total())}</span></div>
        <button class="btn ghost" type="button" id="w-back">${t("back")}</button></div>`;
      $("#w-back").onclick = () => { waiterMode = false; renderOrder(); };
      return;
    }
    $("#order-body").innerHTML = `<div class="pad">
      <h2>${t("order")}</h2>
      <ul class="lines">${[...order].map(([id, q]) => `<li><span class="n">${esc(L(byId[id]))}</span>
        <span class="stepper"><button type="button" data-id="${id}" data-d="-1" aria-label="−">−</button><output>${q}</output><button type="button" data-id="${id}" data-d="1" aria-label="+">+</button></span>
        <span class="price">${money(byId[id].price * q)}</span></li>`).join("")}</ul>
      <div class="sum"><span>${t("total")}</span><span>${money(total())}</span></div>
      <div class="seg"><button type="button" data-type="dine" aria-pressed="${info.type === "dine"}">${t("dine")}</button><button type="button" data-type="pickup" aria-pressed="${info.type === "pickup"}">${t("pickup")}</button></div>
      <div class="fields">
        <label class="field">${t("name")}<input id="f-name" value="${esc(info.name)}" autocomplete="given-name"></label>
        ${info.type === "dine" ? `<label class="field">${t("table")}<input id="f-table" inputmode="numeric" value="${esc(info.table)}"></label>` : ""}
        <label class="field wide">${t("note")}<textarea id="f-note" rows="2" placeholder="${t("notePh")}">${esc(info.note)}</textarea></label>
      </div>
      <div class="two"><button class="btn ghost" type="button" id="o-waiter">${t("waiter")}</button>
        ${R.whatsapp ? `<a class="btn pink" id="o-send" target="_blank" rel="noopener">${icon("chat")}${t("send")}</a>` : ""}</div>
      <p class="hint">${t("hint")}</p>
      <button class="btn ghost" type="button" id="o-clear">${t("clear")}</button>
    </div>`;
    const link = () => { const a = $("#o-send"); if (a) a.href = `https://wa.me/${R.whatsapp}?text=${encodeURIComponent(message())}`; };
    link();
    [["#f-name", "name"], ["#f-table", "table"], ["#f-note", "note"]].forEach(([s, k]) => { const el = $(s); if (el) el.oninput = () => { info[k] = el.value; link(); }; });
    orderDlg.querySelectorAll("[data-type]").forEach(b => b.onclick = () => { info.type = b.dataset.type; renderOrder(); });
    orderDlg.querySelectorAll(".lines [data-d]").forEach(b => b.onclick = () => { setQty(b.dataset.id, order.get(b.dataset.id) + +b.dataset.d); renderOrder(); });
    $("#o-waiter").onclick = () => { waiterMode = true; renderOrder(); };
    $("#o-clear").onclick = () => { order.clear(); save(); refreshCounts(); orderDlg.close(); };
  }
  $("#order-bar").onclick = () => { waiterMode = false; renderOrder(); orderDlg.showModal(); };
  orderDlg.addEventListener("close", () => { renderMenu(); refreshCounts(); });
  [itemDlg, orderDlg].forEach(d => d.addEventListener("click", e => { if (e.target === d) d.close(); }));

  /* ── Language switch */
  $("#lang-btn").onclick = () => { lang = lang === "ar" ? "en" : "ar"; store("lang", lang); renderAll(); };
  function renderAll() { renderHero(); renderPicks(); renderMenu(); refreshCounts(); }
  renderAll();
  setInterval(renderHero, 60000);
}
