/* ==========================================================================
   Editorial Portfolio Interactions
   - OS-aware light/dark theme with optional manual toggle
   - Category stream filtering
   - Mobile collapsible TOC + scrollspy
   - Code block copy button
   ========================================================================== */

(function () {
  const root = document.documentElement;
  const STORAGE_KEY = "portfolio-theme";

  // 1. Theme handling
  const savedTheme = localStorage.getItem(STORAGE_KEY);
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }

  function getEffectiveTheme() {
    const attr = root.getAttribute("data-theme");
    if (attr === "light" || attr === "dark") return attr;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function updateToggleIcon(btn) {
    if (!btn) return;
    const isDark = getEffectiveTheme() === "dark";
    btn.setAttribute("aria-label", isDark ? "라이트 모드로 전환" : "다크 모드로 전환");
    btn.innerHTML = isDark
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  }

  const toggleBtn = document.querySelector("[data-theme-toggle]");
  updateToggleIcon(toggleBtn);
  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const next = getEffectiveTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem(STORAGE_KEY, next);
      updateToggleIcon(toggleBtn);
    });
  }

  // 2. Category filter on homepage stream
  const filterButtons = document.querySelectorAll("[data-filter]");
  const streamItems = document.querySelectorAll(".post-stream-item");
  if (filterButtons.length && streamItems.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const category = btn.getAttribute("data-filter");
        filterButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
        streamItems.forEach((item) => {
          const itemCat = item.getAttribute("data-category");
          const visible = category === "all" || itemCat === category;
          item.hidden = !visible;
        });
      });
    });
  }

  // 3. Mobile collapsible TOC + active heading highlight
  const tocNav = document.querySelector(".research-toc");
  const tocToggle = document.querySelector(".toc-toggle");
  if (tocNav && tocToggle) {
    tocToggle.addEventListener("click", () => {
      const open = tocNav.classList.toggle("is-open");
      tocToggle.setAttribute("aria-expanded", String(open));
      const symbol = tocToggle.querySelector("[data-toc-symbol]");
      if (symbol) symbol.textContent = open ? "−" : "+";
    });

    tocNav.querySelectorAll(".toc-list a").forEach((link) => {
      link.addEventListener("click", () => {
        tocNav.classList.remove("is-open");
        tocToggle.setAttribute("aria-expanded", "false");
        const symbol = tocToggle.querySelector("[data-toc-symbol]");
        if (symbol) symbol.textContent = "+";
      });
    });
  }

  const tocLinks = Array.from(document.querySelectorAll(".toc-list a"));
  if (tocLinks.length) {
    const headings = tocLinks
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = "#" + entry.target.id;
            tocLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === id));
          }
        });
      },
      { rootMargin: "-15% 0px -70% 0px", threshold: 0 }
    );

    headings.forEach((h) => observer.observe(h));
  }

  // 4. Code copy buttons
  document.querySelectorAll("[data-copy-code]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const pre = btn.closest(".code-block-wrap")?.querySelector("pre");
      if (!pre) return;
      try {
        await navigator.clipboard.writeText(pre.innerText);
        const orig = btn.textContent;
        btn.textContent = "Copied";
        setTimeout(() => (btn.textContent = orig), 1400);
      } catch {
        btn.textContent = "Failed";
      }
    });
  });
})();
