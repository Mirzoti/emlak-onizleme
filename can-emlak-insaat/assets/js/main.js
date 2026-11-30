(() => {
  "use strict";
  const ILANLAR = window.ILANLAR || [], PROJELER = window.PROJELER || [], FIRMA = window.FIRMA || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(pointer: fine)").matches;
  const fmt = n => "₺" + n.toLocaleString("tr-TR");
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ================= İLLÜSTRASYONLAR (fotoğraf yokken) ================= */
  const SKIES = [
    ["#9FC7E4", "#E4EFF6", "#F6D27A"],   // gündüz
    ["#F2B880", "#FBE3C4", "#FFF1C9"],   // gün batımı
    ["#7FA6C9", "#C9DCEA", "#FFFFFF"],   // sabah
  ];
  let uid = 0;
  function sky(seed, W, H) {
    const [a, b, sun] = SKIES[seed % SKIES.length], id = "g" + (++uid);
    return {
      id, defs: `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`,
      base: `<rect width="${W}" height="${H}" fill="url(#${id})"/><circle cx="${W * .78 - seed * 20}" cy="${H * .2}" r="${H * .07}" fill="${sun}" opacity=".9"/>
      <path d="M0 ${H * .62} Q ${W * .25} ${H * .5} ${W * .5} ${H * .6} T ${W} ${H * .56} V ${H} H0Z" fill="#8FA88C" opacity=".55"/>`
    };
  }
  function olive(x, y, s = 1) {
    return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-3" y="-4" width="6" height="34" fill="#6B5A44"/><ellipse cx="0" cy="-18" rx="28" ry="20" fill="#6E8A5E"/><ellipse cx="-12" cy="-26" rx="16" ry="12" fill="#7F9C6C"/></g>`;
  }
  function exterior(tip, seed = 0) {
    const W = 600, H = 400, s = sky(seed, W, H);
    let g = "";
    if (tip === "Villa") {
      g = `<rect x="0" y="300" width="${W}" height="100" fill="#C9C2B4"/>
      <rect x="120" y="170" width="250" height="130" fill="#F4F2EE"/><rect x="300" y="110" width="200" height="190" fill="#FBFAF7"/>
      <rect x="110" y="160" width="270" height="12" fill="#1F2A33"/><rect x="290" y="100" width="220" height="12" fill="#1F2A33"/>
      <rect x="140" y="195" width="130" height="105" fill="#26394A"/><rect x="145" y="200" width="60" height="95" fill="#5E86A6" opacity=".7"/><rect x="210" y="200" width="55" height="95" fill="#7FA3C0" opacity=".6"/>
      <rect x="320" y="130" width="160" height="60" fill="#26394A"/><rect x="326" y="136" width="148" height="48" fill="#86AAC4" opacity=".7"/>
      <rect x="390" y="215" width="55" height="85" fill="#8A6A48"/>
      <rect x="300" y="190" width="200" height="6" fill="#1F2A33"/>
      <rect x="90" y="312" width="260" height="34" rx="3" fill="#4FB3C9"/><path d="M100 326 h40 M170 334 h50 M250 322 h40" stroke="#BFE9F2" stroke-width="3"/>
      ${olive(540, 270, 1.3)}${olive(60, 275, 1)}`;
    } else if (tip === "Daire") {
      const floors = 5 + (seed % 2);
      let w = "";
      for (let f = 0; f < floors; f++) {
        const y = 330 - (f + 1) * 44;
        for (let c = 0; c < 4; c++) {
          const x = 175 + c * 64;
          w += `<rect x="${x}" y="${y + 8}" width="40" height="26" fill="${(f + c + seed) % 3 ? "#86AAC4" : "#F6D9A4"}"/>`;
          if (c % 2 === 0) w += `<rect x="${x - 6}" y="${y + 32}" width="52" height="4" fill="#1F2A33"/><path d="M${x - 6} ${y + 32} v-10 M${x + 46} ${y + 32} v-10 M${x - 6} ${y + 22} h52" stroke="#1F2A33" stroke-width="1.5" fill="none"/>`;
        }
      }
      const top = 330 - floors * 44;
      g = `<rect x="0" y="330" width="${W}" height="70" fill="#BDB6A8"/>
      <rect x="160" y="${top}" width="270" height="${330 - top}" fill="#F2EFEA"/><rect x="155" y="${top - 10}" width="280" height="10" fill="#1F2A33"/>
      <rect x="430" y="${top + 60}" width="90" height="${270 - top}" fill="#DCD6CC"/><rect x="430" y="${top + 52}" width="96" height="8" fill="#1F2A33"/>
      ${w}<rect x="275" y="300" width="40" height="30" fill="#26394A"/>
      ${olive(110, 315, 1.1)}${olive(560, 318, .9)}`;
    } else if (tip === "Arsa") {
      g = `<path d="M0 270 L${W} 250 V${H} H0Z" fill="#B9A577"/><path d="M0 300 L${W} 285 V${H} H0Z" fill="#A99566"/>
      <polygon points="150,300 450,280 520,370 90,385" fill="#C8B98C" stroke="#123049" stroke-width="2.5" stroke-dasharray="10 7"/>
      ${[[150, 300], [450, 280], [520, 370], [90, 385]].map(([x, y]) => `<rect x="${x - 3}" y="${y - 22}" width="6" height="24" fill="#D24B2E"/><rect x="${x - 3}" y="${y - 22}" width="6" height="6" fill="#fff"/>`).join("")}
      <text x="300" y="342" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="16" fill="#123049">600 m²</text>
      ${olive(60, 265, 1)}${olive(540, 250, 1.2)}${olive(330, 245, .7)}`;
    } else {
      g = `<rect x="0" y="320" width="${W}" height="80" fill="#B4ADA0"/>
      <rect x="110" y="120" width="380" height="200" fill="#EDE9E2"/><rect x="100" y="110" width="400" height="12" fill="#1F2A33"/>
      ${[0, 1, 2, 3].map(i => `<rect x="${135 + i * 88}" y="140" width="62" height="40" fill="#86AAC4"/>`).join("")}
      <rect x="110" y="196" width="380" height="34" fill="#123049"/><text x="300" y="219" text-anchor="middle" font-family="Bricolage Grotesque,Arial Black,sans-serif" font-weight="800" font-size="18" fill="#fff" letter-spacing="3">DÜKKAN</text>
      <path d="M110 230 h380 l-14 22 h-352z" fill="#B8863B"/>
      <rect x="130" y="252" width="230" height="68" fill="#5E86A6" opacity=".75"/><rect x="380" y="252" width="90" height="68" fill="#26394A"/>
      ${olive(50, 312, .9)}`;
    }
    return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(tip)} dış görünüm çizimi"><defs>${s.defs}</defs>${s.base}${g}</svg>`;
  }
  function interior(tip, seed = 0) {
    const W = 600, H = 400;
    if (tip === "Arsa") return mapView(seed);
    const wall = ["#EFEBE4", "#E7ECEF", "#F1ECE6"][seed % 3];
    return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="İç mekan çizimi">
      <rect width="${W}" height="${H}" fill="${wall}"/><polygon points="0,300 ${W},300 ${W},${H} 0,${H}" fill="#B89874"/>
      <path d="M0 330 H${W} M0 360 H${W}" stroke="#A88A68" stroke-width="2"/>
      <rect x="300" y="70" width="240" height="200" fill="#9FC7E4"/><rect x="300" y="200" width="240" height="70" fill="#4F8FB0"/>
      <path d="M300 70 h240 v200 h-240z M420 70 v200" stroke="#1F2A33" stroke-width="8" fill="none"/>
      <rect x="40" y="225" width="230" height="60" rx="10" fill="#36495A"/><rect x="40" y="200" width="230" height="40" rx="12" fill="#465B6E"/>
      <rect x="60" y="210" width="50" height="34" rx="6" fill="#B8863B"/>
      <rect x="110" y="300" width="160" height="10" rx="4" fill="#1F2A33"/><rect x="120" y="310" width="6" height="30" fill="#1F2A33"/><rect x="254" y="310" width="6" height="30" fill="#1F2A33"/>
      <path d="M560 300 V120" stroke="#1F2A33" stroke-width="3"/><path d="M535 120 h50 l-10 -30 h-30z" fill="#F6D9A4"/>
      <circle cx="80" cy="120" r="34" fill="none" stroke="#1F2A33" stroke-width="3"/><path d="M60 120 h40 M80 100 v40" stroke="#1F2A33" stroke-width="1.5"/>
      ${olive(330, 295, .55)}
    </svg>`;
  }
  function mapView(seed) {
    return `<svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Konum krokisi">
      <rect width="600" height="400" fill="#E8E4D8"/>
      <path d="M0 260 C150 230 260 300 600 240" stroke="#fff" stroke-width="22" fill="none"/><path d="M380 0 C360 120 400 260 340 400" stroke="#fff" stroke-width="14" fill="none"/>
      <path d="M0 400 V340 C120 320 220 360 340 330 S520 300 600 320 V400Z" fill="#9CC9DC"/>
      ${[[60, 60], [200, 40], [470, 70], [80, 150], [500, 160]].map(([x, y], i) => `<rect x="${x}" y="${y}" width="${70 + i * 6}" height="${50 + i * 4}" fill="#D7D1C1"/>`).join("")}
      <polygon points="230,150 330,140 340,210 220,220" fill="#C9A86155" stroke="#B8863B" stroke-width="3"/>
      <circle cx="280" cy="180" r="10" fill="#D24B2E"/><circle cx="280" cy="180" r="22" fill="#D24B2E" opacity=".2"/>
      <text x="16" y="28" font-family="IBM Plex Mono,monospace" font-size="13" fill="#123049">KONUM KROKİSİ · ÖLÇEKSİZ</text>
    </svg>`;
  }
  function floorPlan(l) {
    const W = 600, H = 400, ink = "#123049";
    if (l.tip === "Arsa") {
      return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Arsa krokisi"><rect width="${W}" height="${H}" fill="#F7F8F9"/>
        <g stroke="#DCE2E7">${Array.from({ length: 25 }, (_, i) => `<path d="M${i * 25} 0V${H}M0 ${i * 25}H${W}"/>`).join("")}</g>
        <polygon points="140,90 470,70 500,320 110,340" fill="#C9A86122" stroke="${ink}" stroke-width="3"/>
        <text x="300" y="200" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="18" fill="${ink}">ADA ${esc(l.ada || "—")} · PARSEL ${esc(l.parsel || "—")}</text>
        <text x="300" y="228" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="14" fill="#5A6873">${l.net} m² · Emsal ${esc(l.emsal || "—")}</text>
        <text x="300" y="60" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="12" fill="#5A6873">YOL CEPHESİ</text>
        <path d="M60 370 H560" stroke="${ink}" stroke-width="10" opacity=".15"/></svg>`;
    }
    const bed = parseInt(l.oda) || 1;
    const top = [{ n: "Salon", w: 0.62 }, { n: "Mutfak", w: 0.38 }];
    const bottom = [...Array.from({ length: bed }, (_, i) => ({ n: bed > 1 ? `Yatak ${i + 1}` : "Yatak odası", w: 1 })), { n: "Banyo", w: 0.6 }];
    if (l.tip === "İşyeri") { top.splice(0, 2, { n: "Satış alanı", w: 1 }); bottom.splice(0, bottom.length, { n: "Depo", w: 1 }, { n: "WC", w: .4 }); }
    const X = 40, Y = 40, PW = 520, PH = 300, th = PH * 0.55, net = l.net || 100;
    const tot = bottom.reduce((a, r) => a + r.w, 0);
    let out = "", x = X;
    const room = (n, x, y, w, h) => {
      const m2 = Math.round(net * (w * h) / (PW * PH));
      out += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff" stroke="${ink}" stroke-width="3"/>
        <text x="${x + w / 2}" y="${y + h / 2}" text-anchor="middle" font-family="Instrument Sans,sans-serif" font-weight="600" font-size="${w < 90 ? 11 : 14}" fill="${ink}">${n}</text>
        <text x="${x + w / 2}" y="${y + h / 2 + 18}" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="11" fill="#5A6873">~${m2} m²</text>`;
    };
    top.forEach(r => { const w = PW * r.w; room(r.n, x, Y, w, th); x += w; });
    x = X; bottom.forEach(r => { const w = PW * r.w / tot; room(r.n, x, Y + th, w, PH - th); x += w; });
    return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Temsili kat planı"><rect width="${W}" height="${H}" fill="#F7F8F9"/>${out}
      <path d="M${X} ${Y + PH + 22} H${X + PW}" stroke="${ink}" stroke-width="1"/><text x="${X + PW / 2}" y="${Y + PH + 40}" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="11" fill="#5A6873">TEMSİLİ PLAN · NET ${net} m²</text></svg>`;
  }
  function projectArt(p, i) {
    const W = 600, H = 450, s = sky(i + 1, W, H);
    let b = "";
    if (p.kod === "wip") {
      b = `<rect x="140" y="200" width="260" height="170" fill="#D9D3C8"/>
        <g stroke="#B8863B" stroke-width="3">${[0, 1, 2, 3].map(k => `<path d="M${140 + k * 86} 120 V370"/>`).join("")}${[0, 1, 2, 3].map(k => `<path d="M140 ${130 + k * 60} H400"/>`).join("")}<path d="M140 130 L400 370 M400 130 L140 370" opacity=".5"/></g>
        <path d="M470 370 V60 H330 M470 60 l20 0 M470 80 l-12 -20" stroke="#E0A24A" stroke-width="7" fill="none"/><path d="M350 60 v60" stroke="#1F2A33" stroke-width="2"/><rect x="340" y="120" width="20" height="14" fill="#1F2A33"/>`;
    } else {
      const fl = p.kat || 3, fh = 44, top = 370 - fl * fh;
      let w = "";
      for (let f = 0; f < fl; f++) for (let c = 0; c < 5; c++) w += `<rect x="${150 + c * 52}" y="${top + f * fh + 10}" width="32" height="24" fill="${p.kod === "soon" ? "#DCE6EE" : (f + c) % 3 ? "#86AAC4" : "#F6D9A4"}" ${p.kod === "soon" ? 'stroke="#123049" stroke-dasharray="4 3"' : ""}/>`;
      b = `<rect x="130" y="${top}" width="290" height="${370 - top}" fill="${p.kod === "soon" ? "#ffffff" : "#F2EFEA"}" ${p.kod === "soon" ? 'stroke="#123049" stroke-width="2" stroke-dasharray="8 5" fill-opacity=".6"' : ""}/>
        <rect x="124" y="${top - 10}" width="302" height="10" fill="#1F2A33"/>${w}`;
    }
    return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(p.ad)} çizimi"><defs>${s.defs}</defs>${s.base}<rect y="370" width="${W}" height="80" fill="#BDB6A8"/>${b}${olive(70, 360, 1.2)}${olive(530, 362, 1)}</svg>`;
  }
  const media = (l, i, kind = 0) => {
    if (l.gorseller && l.gorseller[kind]) return `<img src="${esc(l.gorseller[kind])}" alt="${esc(l.baslik)}" loading="lazy">`;
    return kind === 0 ? exterior(l.tip, i) : kind === 1 ? interior(l.tip, i) : floorPlan(l);
  };

  /* ================= İKONLAR ================= */
  const I = {
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    area: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9V3h6M21 9V3h-6M3 15v6h6M21 15v6h-6"/></svg>',
    bed: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 18V6M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10" r="1.5"/></svg>',
    floor: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 21V8l8-5 8 5v13M9 21v-6h6v6"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    left: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 6l-6 6 6 6"/></svg>',
    right: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M9 6l6 6-6 6"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  };

  /* ================= İLAN LİSTESİ ================= */
  const state = { durum: "satilik", tip: "", oda: "", q: "", sort: "new", showAll: false };
  const grid = $("#grid");
  function filtered() {
    const q = state.q.toLocaleLowerCase("tr");
    let r = ILANLAR.filter(l => l.durum === state.durum && (!state.tip || l.tip === state.tip) && (!state.oda || l.oda === state.oda)
      && (!q || (l.baslik + " " + l.konum + " " + l.id).toLocaleLowerCase("tr").includes(q)));
    r.sort((a, b) => state.sort === "asc" ? a.fiyat - b.fiyat : state.sort === "desc" ? b.fiyat - a.fiyat : b.tarih.localeCompare(a.tarih));
    return r;
  }
  function cardHTML(l, i) {
    const per = l.durum === "kiralik" ? " <small>/ ay</small>" : "";
    const room = l.oda ? `<span>${I.bed}<b>${esc(l.oda)}</b></span>` : "";
    return `<article class="card rv" tabindex="0" role="button" aria-label="${esc(l.baslik)} — detayları aç" data-id="${esc(l.id)}" data-cursor="İncele">
      <div class="media">${media(l, i)}
        <div class="badges"><span class="badge ${l.durum}">${l.durum === "satilik" ? "Satılık" : "Kiralık"} · ${esc(l.tip)}</span><span class="badge ornek">Örnek</span></div>
        <div class="peek"><span>Detayları gör</span><span class="arrow">${I.arrow}</span></div>
      </div>
      <div class="body">
        <div class="price">${fmt(l.fiyat)}${per}</div>
        <h3>${esc(l.baslik)}</h3>
        <div class="loc">${I.pin}${esc(l.konum)}</div>
        <div class="specs"><span>${I.area}<b>${l.brut} m²</b></span>${room}<span>${I.floor}<b>${esc(l.kat)}</b></span></div>
      </div></article>`;
  }
  function render() {
    const all = filtered(), rows = state.showAll ? all : all.slice(0, 6);
    $("#count").textContent = `${all.length} ilan`;
    grid.innerHTML = rows.length ? rows.map(cardHTML).join("") :
      `<div class="empty">Bu kriterlere uygun ilan bulunamadı. Filtreleri değiştirin ya da bize yazın, aradığınızı portföyümüzde bulalım.</div>`;
    $("#moreBtn").hidden = all.length <= 6 || state.showAll;
    bindCards(); observe($$(".rv", grid)); bindCursorTargets(grid);
  }
  function setDurum(d) {
    state.durum = d;
    $$("[data-durum]").forEach(b => b.setAttribute("aria-pressed", b.dataset.durum === d));
  }
  $$("[data-durum]").forEach(b => b.addEventListener("click", () => { setDurum(b.dataset.durum); render(); }));
  $$(".chip[data-tip]").forEach(c => c.addEventListener("click", () => {
    state.tip = c.dataset.tip; $$(".chip[data-tip]").forEach(x => x.setAttribute("aria-pressed", x === c)); render();
  }));
  $("#sort").addEventListener("change", e => { state.sort = e.target.value; render(); });
  $("#moreBtn").addEventListener("click", () => { state.showAll = true; render(); });
  $("#heroSearch").addEventListener("submit", e => {
    e.preventDefault();
    state.q = $("#s-q").value.trim(); state.oda = $("#s-oda").value;
    const t = $("#s-tip").value; state.tip = t;
    $$(".chip[data-tip]").forEach(x => x.setAttribute("aria-pressed", x.dataset.tip === t));
    render(); $("#ilanlar").scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  });

  /* 3D tilt */
  function bindCards() {
    $$(".card", grid).forEach(c => {
      c.addEventListener("click", () => openListing(c.dataset.id));
      c.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openListing(c.dataset.id); } });
      if (!fine || reduce) return;
      c.addEventListener("mousemove", e => {
        const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        c.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-6px)`;
      });
      c.addEventListener("mouseleave", () => { c.style.transform = ""; });
    });
  }

  /* ================= İLAN DETAYI (paylaşılabilir link: #CE-1042) ================= */
  const modal = $("#modal");
  let cur = null, slide = 0, lastFocus = null;
  function openListing(id, push = true) {
    const idx = ILANLAR.findIndex(l => l.id === id);
    if (idx < 0) return;
    const l = ILANLAR[idx]; cur = { l, idx }; slide = 0; lastFocus = document.activeElement;
    const n = Math.max(3, (l.gorseller || []).length);
    const caps = l.tip === "Arsa" ? ["Arazi görünümü", "Konum krokisi", "Parsel krokisi"] : ["Dış görünüm", "İç mekan", "Temsili kat planı"];
    const rows = [
      ["İlan no", l.id], ["Durum", l.durum === "satilik" ? "Satılık" : "Kiralık"], ["Emlak tipi", l.tip], ["Oda", l.oda || "—"],
      ["Brüt / Net", `${l.brut} / ${l.net} m²`], ["Kat", l.kat], ["Bina yaşı", l.yas], ["Isıtma", l.isitma],
      ["Tapu", l.tapu], ["Krediye uygun", l.krediye ? "Evet" : "Hayır"],
    ];
    if (l.arsa) rows.splice(5, 0, ["Arsa alanı", l.arsa + " m²"]);
    if (l.ada) rows.push(["Ada / Parsel", `${l.ada} / ${l.parsel}`], ["Emsal", l.emsal]);
    if (rows.length % 2) rows.push(["İlan tarihi", new Date(l.tarih).toLocaleDateString("tr-TR")]);
    const wa = `https://wa.me/${FIRMA.whatsapp}?text=${encodeURIComponent(`Merhaba, ${l.id} numaralı ilan hakkında bilgi almak istiyorum.`)}`;
    $(".sheet", modal).innerHTML = `
      <button class="x" type="button" aria-label="Kapat">${I.x}</button>
      <div class="gallery">
        <div class="stage" id="stage"></div>
        <div class="thumbs">${Array.from({ length: Math.min(n, 3) }, (_, k) => `<button type="button" data-k="${k}" aria-label="${caps[k] || "Görsel " + (k + 1)}">${media(l, idx, k)}</button>`).join("")}</div>
      </div>
      <div class="detail">
        <div class="top"><span class="badge">${l.durum === "satilik" ? "Satılık" : "Kiralık"}</span><span class="badge">${esc(l.tip)}</span><span class="badge">${esc(l.id)}</span></div>
        <h2 id="m-title">${esc(l.baslik)}</h2>
        <div class="loc">${I.pin}${esc(l.konum)}</div>
        <div class="price">${fmt(l.fiyat)}${l.durum === "kiralik" ? " <small>/ ay</small>" : ""}</div>
        <p>${esc(l.aciklama)}</p>
        <div class="dtable">${rows.map(([k, v]) => `<div><span>${k}</span><b>${esc(v)}</b></div>`).join("")}</div>
        <div class="feats">${(l.ozellikler || []).map(f => `<span>${esc(f)}</span>`).join("")}</div>
        <div class="dactions">
          <a class="btn" href="${wa}" target="_blank" rel="noopener">WhatsApp'tan sor ${I.arrow}</a>
          <button class="btn ghost" type="button" id="shareBtn">Linki kopyala</button>
        </div>
      </div>`;
    const stage = $("#stage", modal);
    const show = k => {
      slide = (k + 3) % 3;
      stage.innerHTML = media(l, idx, slide) + `<button class="gnav prev" type="button" aria-label="Önceki görsel">${I.left}</button><button class="gnav next" type="button" aria-label="Sonraki görsel">${I.right}</button><span class="gcap">${caps[slide]} · ${slide + 1}/3</span>`;
      $(".prev", stage).onclick = () => show(slide - 1);
      $(".next", stage).onclick = () => show(slide + 1);
      $$(".thumbs button", modal).forEach(b => b.setAttribute("aria-current", +b.dataset.k === slide));
    };
    show(0);
    $$(".thumbs button", modal).forEach(b => b.onclick = () => show(+b.dataset.k));
    $(".x", modal).onclick = closeListing;
    $("#shareBtn").onclick = () => copy(location.href.split("#")[0] + "#" + l.id, "İlan linki kopyalandı");
    modal.hidden = false; document.body.classList.add("locked");
    modal._show = show;
    $(".x", modal).focus();
    if (push && location.hash !== "#" + l.id) history.pushState(null, "", "#" + l.id);
  }
  function closeListing() {
    if (modal.hidden) return;
    modal.hidden = true; document.body.classList.remove("locked");
    if (/^#CE-/.test(location.hash)) history.pushState(null, "", location.pathname + location.search);
    lastFocus && lastFocus.focus && lastFocus.focus();
  }
  $(".scrim", modal).addEventListener("click", closeListing);
  document.addEventListener("keydown", e => {
    if (modal.hidden) return;
    if (e.key === "Escape") closeListing();
    if (e.key === "ArrowRight") modal._show(slide + 1);
    if (e.key === "ArrowLeft") modal._show(slide - 1);
  });
  const fromHash = () => {
    const h = decodeURIComponent(location.hash.slice(1));
    if (/^CE-/.test(h)) {
      const l = ILANLAR.find(x => x.id === h);
      if (l) { if (l.durum !== state.durum) { setDurum(l.durum); render(); } openListing(h, false); }
    } else if (!modal.hidden) { modal.hidden = true; document.body.classList.remove("locked"); }
  };
  addEventListener("popstate", fromHash);
  addEventListener("hashchange", fromHash);

  /* ================= PROJELER ================= */
  $("#plist").innerHTML = PROJELER.map((p, i) => `
    <article class="proj rv" data-cursor="">
      <div class="num">0${i + 1} / 0${PROJELER.length}</div>
      <div><span class="pill ${p.kod}">${esc(p.durum)}</span><h3 style="margin-top:14px">${esc(p.ad)}</h3></div>
      <div class="meta"><b>${esc(p.konut)}</b><span>${esc(p.tarih)}</span><span>${esc(p.aciklama)}</span></div>
      <div class="progress"><div class="row"><span>İlerleme</span><span>%${p.ilerleme}</span></div><div class="bar pre"><i style="--p:${p.ilerleme}%"></i></div></div>
      <div class="proj-img" aria-hidden="true">${projectArt(p, i)}</div>
    </article>`).join("");

  /* ================= FİRMA BİLGİLERİ ================= */
  $$("[data-firma]").forEach(el => { el.textContent = FIRMA[el.dataset.firma] || ""; });
  $$("[data-copy]").forEach(b => b.addEventListener("click", () => copy(FIRMA[b.dataset.copy] || "", "Kopyalandı")));
  $$("[data-wa]").forEach(a => a.href = `https://wa.me/${FIRMA.whatsapp}`);
  $$("[data-map]").forEach(a => a.href = FIRMA.harita);
  $("#year").textContent = new Date().getFullYear();

  /* ================= YARDIMCILAR ================= */
  const toast = $("#toast");
  function say(msg) { toast.textContent = msg; toast.classList.add("show"); clearTimeout(say.t); say.t = setTimeout(() => toast.classList.remove("show"), 2200); }
  function copy(text, msg) {
    const done = () => say(msg);
    try {
      navigator.clipboard.writeText(text).then(done, () => fallback());
    } catch (e) { fallback(); }
    function fallback() { const t = document.createElement("textarea"); t.value = text; document.body.appendChild(t); t.select(); try { document.execCommand("copy"); done(); } catch (e) { say(text); } t.remove(); }
  }

  /* Header durumu + aktif menü */
  const header = $(".site-header");
  const onScroll = () => header.classList.toggle("solid", scrollY > 40);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  $(".burger").addEventListener("click", () => {
    const open = header.classList.toggle("menu-open");
    $(".burger").setAttribute("aria-expanded", open); document.body.classList.toggle("locked", open);
  });
  $$(".menu a").forEach(a => a.addEventListener("click", () => { header.classList.remove("menu-open"); document.body.classList.remove("locked"); }));
  const secs = $$("main section[id]");
  if ("IntersectionObserver" in window) {
    const so = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) $$(".menu a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
    }), { rootMargin: "-45% 0px -50% 0px" });
    secs.forEach(s => so.observe(s));
  }

  /* Kaydırınca yerine kayan öğeler (başlangıçta görünür) */
  let io = null;
  if ("IntersectionObserver" in window && !reduce) {
    io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.remove("pre");
        $$(".bar.pre", e.target).forEach(b => b.classList.remove("pre"));
        if (e.target.matches("[data-count]")) count(e.target);
        io.unobserve(e.target);
      }
    }), { threshold: .12 });
  }
  function observe(els) {
    els.forEach((el, i) => {
      if (!io) { $$(".bar.pre", el).forEach(b => b.classList.remove("pre")); return; }
      const r = el.getBoundingClientRect();
      if (r.top > innerHeight) { el.classList.add("pre"); el.style.transitionDelay = (i % 3) * 90 + "ms"; }
      io.observe(el);
    });
  }
  function count(el) {
    const b = $("b", el), end = +el.dataset.count, sup = b.querySelector("sup")?.outerHTML || "";
    const t0 = performance.now(), d = 1400;
    const step = t => { const k = Math.min(1, (t - t0) / d), v = Math.round(end * (1 - Math.pow(1 - k, 3))); b.innerHTML = v.toLocaleString("tr-TR") + sup; if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }

  /* Hizmet kartları: dolgu fareden yayılır */
  $$(".svc-card").forEach(c => c.addEventListener("mouseenter", e => {
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", (e.clientX - r.left) + "px"); c.style.setProperty("--my", (e.clientY - r.top) + "px");
  }));

  /* Mıknatıs butonlar + özel imleç */
  const cursor = $("#cursor");
  function bindCursorTargets(root = document) {
    if (!fine || reduce) return;
    $$("[data-cursor]", root).forEach(el => {
      el.addEventListener("mouseenter", () => { if (el.dataset.cursor) { cursor.classList.add("big"); $("span", cursor).textContent = el.dataset.cursor; } });
      el.addEventListener("mouseleave", () => cursor.classList.remove("big"));
    });
    $$("a,button,select,input,textarea", root).forEach(el => {
      el.addEventListener("mouseenter", () => cursor.classList.add("link"));
      el.addEventListener("mouseleave", () => cursor.classList.remove("link"));
    });
  }
  if (fine && !reduce) {
    let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y;
    addEventListener("mousemove", e => { x = e.clientX; y = e.clientY; cursor.classList.add("on"); });
    document.addEventListener("mouseleave", () => cursor.classList.remove("on"));
    (function loop() { cx += (x - cx) * .2; cy += (y - cy) * .2; cursor.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(loop); })();
    $$(".magnet").forEach(m => {
      m.addEventListener("mousemove", e => { const r = m.getBoundingClientRect(); m.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px,${(e.clientY - r.top - r.height / 2) * .35}px)`; });
      m.addEventListener("mouseleave", () => m.style.transform = "");
    });
    bindCursorTargets();
  }

  /* İletişim formu
     FIRMA.formAdresi doluysa (ör. Formspree adresi) form oraya gönderilir;
     boşsa mesaj WhatsApp'a hazır metin olarak aktarılır. */
  $("#cform").addEventListener("submit", async e => {
    e.preventDefault();
    const f = e.target, note = $("#c-note");
    const d = { ad: $("#c-name").value.trim(), telefon: $("#c-phone").value.trim(), konu: $("#c-topic").value, mesaj: $("#c-msg").value.trim() };
    note.hidden = false;
    if (!d.ad || !d.telefon) { note.className = "note err"; note.textContent = "Size dönebilmemiz için ad soyad ve telefon alanlarını doldurun."; return; }
    if (FIRMA.formAdresi) {
      try {
        const r = await fetch(FIRMA.formAdresi, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(d) });
        if (!r.ok) throw 0;
        note.className = "note ok"; note.textContent = `Teşekkürler ${d.ad}. Mesajınız bize ulaştı, kısa sürede ${d.telefon} numarasından dönüş yapacağız.`; f.reset(); return;
      } catch (err) { /* aşağıdaki WhatsApp yoluna düşer */ }
    }
    const txt = `Merhaba, ben ${d.ad} (${d.telefon}). Konu: ${d.konu}. ${d.mesaj}`;
    note.className = "note ok";
    note.innerHTML = `Mesajınız hazır. Göndermek için <a href="https://wa.me/${FIRMA.whatsapp}?text=${encodeURIComponent(txt)}" target="_blank" rel="noopener"><b>WhatsApp'ta açın</b></a> ya da bizi arayın.`;
  });

  /* Başlat */
  render();
  observe($$("main > section:not(#top) .rv:not(.card), .stats .stat, .svc-card, .steps li"));
  fromHash();
})();
