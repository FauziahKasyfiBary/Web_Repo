/* =========================================================
   LOGIKA HALAMAN — umumnya tidak perlu diubah.
   Konten diambil dari DATA di data.js.
   ========================================================= */
(function () {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const P = DATA.profil;

  /* ---------- Ikon SVG ---------- */
  const IKON = {
    id: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="12" r="2"/><path d="M14 10h4M14 14h4"/>',
    lokasi: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    email: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    telepon: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
    kantor: '<path d="M4 21V5l8-3 8 3v16M9 21v-5h6v5M8 9h2M14 9h2M8 13h2M14 13h2"/>',
    energi: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
    ai: '<rect x="5" y="5" width="14" height="14" rx="3"/><path d="M9 1v4M15 1v4M9 19v4M15 19v4M1 9h4M1 15h4M19 9h4M19 15h4"/><rect x="9" y="9" width="6" height="6" rx="1"/>',
    jaringan: '<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M12 7.5v4M12 11.5L6.5 17M12 11.5l5.5 5.5"/>',
    lingkungan: '<path d="M5 21c0-9 5-15 15-16-1 10-7 15-15 16zM5 21l7-7"/>',
    data: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
    buku: '<path d="M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-6a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h7z"/>',
    medali: '<circle cx="12" cy="14" r="6"/><path d="M8 2l4 6 4-6M12 11v6"/>',
    unduh: '<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',
    tautan: '<path d="M14 4h6v6M10 14L20 4M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/>',
    salin: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a1 1 0 0 1 1-1h9"/>'
  };
  const svg = (n) => `<svg viewBox="0 0 24 24" aria-hidden="true">${IKON[n] || IKON.buku}</svg>`;

  /* ---------- Isi teks dasar ---------- */
  document.querySelectorAll("[data-bind]").forEach((el) => { const v = P[el.dataset.bind]; if (v) el.textContent = v; });
  document.title = `${P.nama} | Portofolio Akademik`;
  $("#foto").src = P.foto; $("#foto").alt = `Foto ${P.nama}`;
  if (P.cv) $("#cvLink").href = P.cv; else $("#cvLink").remove();
  $(".nav__logo").textContent = P.namaSingkat.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  $("#tahun").textContent = new Date().getFullYear();

  $("#heroMeta").innerHTML = P.info.map((i) => `<li>${svg(i.ikon)}<span>${esc(i.teks)}</span></li>`).join("");
  $("#profiles").innerHTML = DATA.tautanAkademik.map((t) =>
    `<li><a href="${esc(t.url)}" target="_blank" rel="noopener"><span class="dot" style="background:${esc(t.warna)}"></span>${esc(t.nama)}</a></li>`).join("");
  $("#stats").innerHTML = DATA.statistik.map((s, i) => `<li><strong data-stat="${i}">0</strong><span>${esc(s.label)}</span></li>`).join("");

  /* ---------- Profil ---------- */
  $("#bio").innerHTML = DATA.biografi.map((p) => `<p>${esc(p)}</p>`).join("");
  $("#keahlian").innerHTML = DATA.keahlian.map((k) => `<span class="chip">${esc(k)}</span>`).join("");
  const tl = (arr) => arr.map((x) => `<li><span class="yr">${esc(x.tahun)}</span><h4>${esc(x.gelar)}</h4><p><strong>${esc(x.tempat)}</strong>${x.ket ? " · " + esc(x.ket) : ""}</p></li>`).join("");
  $("#pendidikan").innerHTML = tl(DATA.pendidikan);
  $("#pengalaman").innerHTML = tl(DATA.pengalaman);

  /* ---------- Riset ---------- */
  const kartu = (x, extra = "") => `<article class="card reveal"><div class="card__icon" style="background:${esc(x.warna)}">${svg(x.ikon)}</div>
      <h3>${esc(x.judul)}</h3><p>${esc(x.isi)}</p>${extra}</article>`;
  $("#fokusRiset").innerHTML = DATA.fokusRiset.map((x) => kartu(x, `<div class="tags">${(x.tag || []).map((t) => `<span>${esc(t)}</span>`).join("")}</div>`)).join("");
  $("#hibah tbody").innerHTML = DATA.hibah.map((h) => `<tr><td><strong>${esc(h.tahun)}</strong></td><td>${esc(h.judul)}</td><td>${esc(h.skema)}</td><td>${esc(h.peran)}</td>
      <td><span class="status ${h.status === "Berjalan" ? "status--jalan" : "status--selesai"}">${esc(h.status)}</span></td></tr>`).join("");

  /* ---------- Publikasi: tab, tahun, pencarian, sitasi ---------- */
  const pubs = [...DATA.publikasi].sort((a, b) => b.tahun - a.tahun);
  const jenis = ["Semua", ...new Set(pubs.map((p) => p.jenis))];
  const st = { jenis: "Semua", tahun: "Semua", cari: "", batas: DATA.publikasiPerHalaman || 6 };
  $("#pubTabs").innerHTML = jenis.map((j) => {
    const n = j === "Semua" ? pubs.length : pubs.filter((p) => p.jenis === j).length;
    return `<button class="tab" role="tab" data-j="${esc(j)}" aria-selected="${j === "Semua"}">${esc(j)}<span class="n">${n}</span></button>`;
  }).join("");
  $("#pubTahun").innerHTML = ["Semua", ...new Set(pubs.map((p) => p.tahun))].map((t) => `<option value="${t}">${t === "Semua" ? "Semua tahun" : t}</option>`).join("");
  const sorot = (penulis) => esc(penulis).replace(esc(P.namaSingkat), `<b>${esc(P.namaSingkat)}</b>`);
  function renderPubs() {
    const q = st.cari.toLowerCase();
    const hasil = pubs.filter((p) => (st.jenis === "Semua" || p.jenis === st.jenis) && (st.tahun === "Semua" || String(p.tahun) === st.tahun) &&
      (!q || [p.judul, p.penulis, p.wadah].join(" ").toLowerCase().includes(q)));
    $("#pubList").innerHTML = hasil.slice(0, st.batas).map((p) => `<li class="pub">
        <div class="pub__year">${p.tahun}</div>
        <div><h3 class="pub__title">${esc(p.judul)}</h3>${p.penulis ? `<p class="pub__authors">${sorot(p.penulis)}</p>` : ""}${p.wadah ? `<p class="pub__venue">${esc(p.wadah)}</p>` : ""}
          <div class="pub__badges"><span class="b-jenis">${esc(p.jenis)}</span>${p.indeks ? `<span class="b-index">${esc(p.indeks)}</span>` : ""}${p.sitasi ? `<span class="b-cite">${p.sitasi} sitasi</span>` : ""}</div></div>
        <div class="pub__actions">${p.url && p.url !== "#" ? `<a class="btn btn--ghost btn--sm" href="${esc(p.url)}" target="_blank" rel="noopener">${svg("tautan")} Buka</a>` : ""}
          <button class="btn btn--ghost btn--sm" data-cite="${pubs.indexOf(p)}">${svg("salin")} Sitasi</button></div></li>`).join("");
    $("#pubKosong").hidden = hasil.length > 0;
    $("#pubMore").hidden = hasil.length <= st.batas;
  }
  $("#pubTabs").addEventListener("click", (e) => {
    const b = e.target.closest(".tab"); if (!b) return;
    document.querySelectorAll(".tab").forEach((t) => t.setAttribute("aria-selected", t === b));
    st.jenis = b.dataset.j; st.batas = DATA.publikasiPerHalaman || 6; renderPubs();
  });
  $("#pubTahun").addEventListener("change", (e) => { st.tahun = e.target.value; renderPubs(); });
  $("#pubCari").addEventListener("input", (e) => { st.cari = e.target.value; renderPubs(); });
  $("#pubMore").addEventListener("click", () => { st.batas += DATA.publikasiPerHalaman || 6; renderPubs(); });
  $("#pubList").addEventListener("click", (e) => {
    const b = e.target.closest("[data-cite]"); if (!b) return;
    const p = pubs[b.dataset.cite];
    const teks = `${p.penulis || P.namaSingkat} (${p.tahun}). ${p.judul}.${p.wadah ? " " + p.wadah + "." : ""}`;
    const ok = () => toast("Sitasi disalin ke papan klip");
    if (navigator.clipboard) navigator.clipboard.writeText(teks).then(ok, () => fallbackCopy(teks, ok)); else fallbackCopy(teks, ok);
  });
  function fallbackCopy(t, cb) { const a = document.createElement("textarea"); a.value = t; document.body.appendChild(a); a.select(); try { document.execCommand("copy"); cb(); } catch (_) {} a.remove(); }
  renderPubs();

  /* ---------- Pengajaran ---------- */
  $("#matkul").innerHTML = DATA.mataKuliah.map((m) => `<article class="card reveal"><span class="course__code">${esc(m.kode)} · ${esc(m.jenjang)}</span>
      <h3>${esc(m.nama)}</h3>${m.sks || m.semester ? `<div class="course__meta">${m.sks ? `<span>${m.sks} SKS</span>` : ""}${m.semester ? `<span>Semester ${esc(m.semester)}</span>` : ""}</div>` : ""}
      ${m.rps || m.materi ? `<div class="course__links">${m.rps ? `<a class="btn btn--ghost btn--sm" href="${esc(m.rps)}">${svg("unduh")} RPS</a>` : ""}${m.materi ? `<a class="btn btn--ghost btn--sm" href="${esc(m.materi)}">${svg("buku")} Materi</a>` : ""}</div>` : ""}</article>`).join("");
  $("#bimbingan").innerHTML = DATA.bimbingan.map((b) => `<li><strong>${b.angka}</strong><span>${esc(b.label)}</span></li>`).join("");
  $("#bahanAjar").innerHTML = DATA.bahanAjar.map((b) => b.url ? `<li><a href="${esc(b.url)}"><span>${esc(b.judul)}<br><small>${esc(b.ket)}</small></span>${svg("tautan")}</a></li>` : `<li><a><span>${esc(b.judul)}<br><small>${esc(b.ket)}</small></span>${svg("buku")}</a></li>`).join("");

  /* ---------- Pengabdian, penghargaan, berita ---------- */
  $("#pkm").innerHTML = DATA.pengabdian.map((x) => `<article class="card reveal"><div class="pkm__img" style="background:linear-gradient(135deg, ${esc(x.warna)}, ${esc(x.warna)}AA)">${svg(x.ikon)}</div>
      <span class="pkm__date">${esc(x.tanggal)}</span><h3>${esc(x.judul)}</h3><p>${esc(x.isi)}</p></article>`).join("");
  $("#penghargaan").innerHTML = DATA.penghargaan.map((a) => `<li><span class="medal">${svg("medali")}</span><div><h4>${esc(a.judul)}</h4><p>${esc(a.oleh)} · ${esc(a.tahun)}</p></div></li>`).join("");
  const BLN = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
  $("#berita").innerHTML = DATA.berita.map((n) => { const [y, m, d] = n.tanggal.split("-");
    return `<li><div class="date">${d ? `<b>${+d}</b><small>${BLN[+m - 1]} ${y}</small>` : `<b>${y}</b><small>Tahun</small>`}</div><div><h4>${esc(n.judul)}</h4><p>${esc(n.isi)}</p></div></li>`; }).join("");

  /* ---------- Kontak ---------- */
  const K = DATA.kontak;
  $("#kontakInfo").innerHTML = [
    ["email", "Email", `<a href="mailto:${esc(K.email)}">${esc(K.email)}</a>`],
    ["telepon", "Telepon", `<span>${esc(K.telepon)}</span>`],
    ["kantor", "Ruang kerja", `<span>${esc(K.kantor)}</span>`],
    ["lokasi", "Alamat", `<span>${esc(K.alamat)}</span>`]
  ].filter((r) => !r[2].includes("></")).map(([i, l, v]) => `<li><span class="ic">${svg(i)}</span><div><small>${l}</small>${v}</div></li>`).join("");
  $("#jamKonsultasi").innerHTML = `<h4>Jam Konsultasi</h4><ul>${K.jamKonsultasi.map((j) => `<li>${esc(j)}</li>`).join("")}</ul>`;
  $("#formKontak").addEventListener("submit", (e) => {
    e.preventDefault(); const f = e.target;
    if (!f.checkValidity()) { $("#formNote").textContent = "Mohon lengkapi nama, email yang valid, dan pesan."; f.reportValidity(); return; }
    const sub = encodeURIComponent(`[${f.perihal.value}] dari ${f.nama.value}`);
    const body = encodeURIComponent(`${f.pesan.value}\n\n— ${f.nama.value} (${f.email.value})`);
    window.location.href = `mailto:${K.email}?subject=${sub}&body=${body}`;
    $("#formNote").textContent = "Aplikasi email Anda dibuka. Terima kasih!";
  });

  /* ---------- Interaksi umum ---------- */
  const root = document.documentElement;
  try { const t = localStorage.getItem("tema"); if (t) root.dataset.theme = t; else if (matchMedia("(prefers-color-scheme: dark)").matches) root.dataset.theme = "dark"; } catch (_) {}
  $("#themeToggle").addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("tema", root.dataset.theme); } catch (_) {}
  });
  const burger = $("#burger"), menu = $("#menu");
  burger.addEventListener("click", () => { const o = menu.classList.toggle("open"); burger.setAttribute("aria-expanded", o); });
  menu.addEventListener("click", (e) => { if (e.target.tagName === "A") { menu.classList.remove("open"); burger.setAttribute("aria-expanded", false); } });

  const nav = $("#nav"), toTop = $("#toTop");
  const onScroll = () => { nav.classList.toggle("is-scrolled", scrollY > 10); toTop.classList.toggle("show", scrollY > 600); };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

  // tautan menu aktif sesuai bagian yang sedang dilihat
  const links = [...document.querySelectorAll(".nav__menu a")];
  const spy = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) links.forEach((a) => a.classList.toggle("is-active", a.hash === "#" + en.target.id)); }), { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main section[id]").forEach((s) => spy.observe(s));

  // animasi muncul dan penghitung angka
  const hitung = (el) => { const tgt = DATA.statistik[el.dataset.stat].angka, t0 = performance.now(), dur = 1400;
    const step = (t) => { const k = Math.min(1, (t - t0) / dur); el.textContent = Math.round(tgt * (1 - Math.pow(1 - k, 3))).toLocaleString("id-ID"); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step); };
  const io = new IntersectionObserver((es) => es.forEach((en) => { if (!en.isIntersecting) return;
    en.target.classList.add("in"); en.target.querySelectorAll("[data-stat]").forEach(hitung); io.unobserve(en.target); }), { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  let tt; function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show"), 2200); }
})();
