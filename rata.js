/* =========================================================
   rata.js · Pemenggalan suku kata otomatis untuk teks rata
   kiri-kanan. Menyisipkan tanda pemenggal tak terlihat (&shy;)
   pada kata panjang agar spasi antarkata tidak melebar.
   Tidak perlu diubah.
   ========================================================= */
(() => {
  const V = "aeiouAEIOUéÉ";
  const isV = (c) => V.includes(c);
  const isL = (c) => /[A-Za-zÀ-ÿ]/.test(c);
  const GAB = ["ng", "ny", "kh", "sy", "th", "ph", "ch", "sh", "tr", "pr", "br", "kr", "gr", "dr", "pl", "bl", "kl", "fl", "gl", "st", "sk", "sp"];
  // pecah kata menjadi suku kata sederhana (pola V-KV dan VK-KV)
  function suku(w) {
    const pos = [];
    for (let i = 1; i < w.length - 2; i++) {
      const a = w[i - 1], b = w[i], c = w[i + 1];
      if (!isL(a) || !isL(b) || !isL(c)) continue;
      if (isV(a) && !isV(b) && isV(c)) pos.push(i);                       // ba-ca
      else if (!isV(a) && !isV(b) && isV(c) && i >= 2 && isV(w[i - 2])) { // ban-tu
        const dua = (a + b).toLowerCase();
        pos.push(GAB.includes(dua) ? i - 1 : i);
      }
    }
    return pos.filter((p) => p >= 2 && w.length - p >= 3);
  }
  function penggal(w) {
    if (w.length < 8 || /[0-9@/.:_]/.test(w) || w === w.toUpperCase()) return w;
    const p = suku(w); if (!p.length) return w;
    let out = "", last = 0;
    p.forEach((i) => { out += w.slice(last, i) + "\u00AD"; last = i; });
    return out + w.slice(last);
  }
  const SEL = "p, li, td, .pub__title, .list-link span";
  function proses(root) {
    root.querySelectorAll(SEL).forEach((el) => {
      const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      let n;
      while ((n = tw.nextNode())) {
        if (n.parentElement.closest("a[href^='mailto'], .chip, .btn, .tab, .date, strong[data-stat]")) continue;
        if (n.nodeValue.includes("\u00AD")) continue;
        n.nodeValue = n.nodeValue.replace(/[A-Za-zÀ-ÿ]{8,}/g, penggal);
      }
    });
  }
  proses(document);
  // daftar publikasi digambar ulang saat disaring, jadi proses lagi
  const pl = document.getElementById("pubList");
  if (pl) new MutationObserver(() => proses(pl)).observe(pl, { childList: true });
})();
