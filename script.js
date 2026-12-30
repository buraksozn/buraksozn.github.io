// Lightweight Progressive Enhancement: 10-Language Dropdown + YouTube Autoplay Fallback + Gallery Filter + Lightbox
document.addEventListener("DOMContentLoaded", () => {
  // 1. Accessible 10-Language Top-Bar Dropdown Menu
  document.querySelectorAll(".lang-menu").forEach((menu) => {
    const toggle = menu.querySelector(".lang-toggle");
    if (!toggle) return;

    const closeMenu = () => {
      menu.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    };

    toggle.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = !menu.classList.contains("open");
      document.querySelectorAll(".lang-menu.open").forEach((m) => m.classList.remove("open"));
      menu.classList.toggle("open", willOpen);
      toggle.setAttribute("aria-expanded", willOpen ? "true" : "false");
    });

    document.addEventListener("click", (e) => {
      if (!menu.contains(e.target)) closeMenu();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menu.classList.contains("open")) closeMenu();
    });
  });

  // 2. YouTube Autoplay Embeds (switches cleanly to thumbnail + direct YouTube click if opened over file:// where YouTube blocks Referer-less embeds)
  if (window.location.protocol === "file:") {
    document.querySelectorAll(".yt-embed-wrap[data-yt-id]").forEach((wrap) => {
      const id = wrap.getAttribute("data-yt-id");
      const thumb = wrap.getAttribute("data-yt-thumb");
      const title = wrap.getAttribute("data-yt-title") || "Watch on YouTube";
      if (!id || !thumb) return;
      const link = document.createElement("a");
      link.href = `https://www.youtube.com/watch?v=${encodeURIComponent(id)}`;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.className = "yt-facade";
      link.setAttribute("aria-label", title);
      link.innerHTML = `<img src="${thumb}" alt="${title}" width="1280" height="720"><span class="yt-play-btn" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span>`;
      wrap.replaceChildren(link);
    });
  }

  // 3. Gallery category filter
  const tabBtns = document.querySelectorAll(".tab-btn[data-filter]");
  const shots = document.querySelectorAll(".shot-card[data-cat]");
  tabBtns.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.getAttribute("data-filter");
      tabBtns.forEach((t) => {
        t.classList.toggle("active", t === tab);
        t.setAttribute("aria-selected", t === tab ? "true" : "false");
      });
      shots.forEach((card) => {
        const cat = card.getAttribute("data-cat");
        card.classList.toggle("hidden", filter !== "all" && cat !== filter);
      });
    });
  });

  // 4. Screenshot Lightbox modal
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightbox-img");
  const lbCap = document.getElementById("lightbox-caption");
  const lbClose = document.getElementById("lightbox-close");

  if (lightbox && lbImg && lbCap) {
    const closeLb = () => {
      lightbox.classList.remove("open");
      lightbox.setAttribute("aria-hidden", "true");
    };

    shots.forEach((card) => {
      card.addEventListener("click", () => {
        const img = card.querySelector("img");
        const cap = card.querySelector(".shot-caption");
        if (!img) return;
        lbImg.src = img.currentSrc || img.src;
        lbImg.alt = img.alt;
        lbCap.textContent = cap ? cap.textContent : img.alt;
        lightbox.classList.add("open");
        lightbox.setAttribute("aria-hidden", "false");
      });
    });

    if (lbClose) lbClose.addEventListener("click", closeLb);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLb();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lightbox.classList.contains("open")) closeLb();
    });
  }
});
