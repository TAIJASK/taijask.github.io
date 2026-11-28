(function () {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  const filters = document.querySelectorAll(".filter");
  const tiles = Array.from(document.querySelectorAll(".tile"));
  filters.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const key = btn.getAttribute("data-filter");
      filters.forEach(function (b) { b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
      tiles.forEach(function (tile) {
        const cat = tile.getAttribute("data-cat");
        const show = key === "all" || cat === key;
        tile.classList.toggle("hidden", !show);
      });
    });
  });

  const lb = document.getElementById("lightbox");
  if (!lb || !tiles.length) return;
  const img = lb.querySelector("img");
  const title = lb.querySelector("h3");
  const cap = lb.querySelector("p");
  let current = 0;
  function visibleTiles() { return tiles.filter(function (t) { return !t.classList.contains("hidden"); }); }
  function openAt(i) {
    const vis = visibleTiles();
    if (!vis.length) return;
    current = (i + vis.length) % vis.length;
    const t = vis[current];
    img.src = t.getAttribute("data-full");
    img.alt = t.querySelector("img").alt || "";
    title.textContent = t.getAttribute("data-title") || "";
    cap.textContent = t.getAttribute("data-caption") || "";
    lb.hidden = false;
    lb.classList.add("open");
    lb.querySelector(".lightbox-close").focus();
  }
  function close() { lb.classList.remove("open"); lb.hidden = true; img.src = ""; }
  tiles.forEach(function (tile, idx) {
    tile.addEventListener("click", function () {
      const vis = visibleTiles();
      openAt(vis.indexOf(tile));
    });
  });
  lb.querySelector(".lightbox-close").addEventListener("click", close);
  lb.querySelector(".lightbox-prev").addEventListener("click", function () { openAt(current - 1); });
  lb.querySelector(".lightbox-next").addEventListener("click", function () { openAt(current + 1); });
  lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
  document.addEventListener("keydown", function (e) {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") openAt(current - 1);
    if (e.key === "ArrowRight") openAt(current + 1);
  });
})();
