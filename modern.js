/* Efek tambahan khusus gaya Modern Bento. Tidak perlu diubah. */
(function () {
  "use strict";
  // 1. Pita keahlian berjalan: gandakan isinya agar putarannya mulus
  const track = document.getElementById("keahlian");
  if (track && track.children.length) {
    const asli = track.innerHTML;
    track.innerHTML = asli + asli.replace(/class="chip"/g, 'class="chip" aria-hidden="true"');
  }

  // 2. Tab Pendidikan / Pengalaman
  document.querySelectorAll(".tm").forEach((b) => b.addEventListener("click", () => {
    document.querySelectorAll(".tm").forEach((x) => { x.classList.toggle("is-on", x === b); x.setAttribute("aria-selected", x === b); });
    ["pendidikan", "pengalaman"].forEach((id) => { document.getElementById(id).hidden = id !== b.dataset.show; });
  }));

  // 3. Sorotan cahaya mengikuti kursor pada kartu
  document.addEventListener("pointermove", (e) => {
    const c = e.target.closest && e.target.closest(".card, .tile, .pub");
    if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", `${e.clientX - r.left}px`);
    c.style.setProperty("--my", `${e.clientY - r.top}px`);
  });
})();
