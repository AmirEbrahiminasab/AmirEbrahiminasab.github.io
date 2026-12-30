(function () {
  "use strict";

  // Highlight active section tab on scroll
  const tabs = Array.from(document.querySelectorAll('.tabs a.tab[href^="#"]'));
  const sections = tabs
    .map((t) => document.querySelector(t.getAttribute("href")))
    .filter(Boolean);

  function setActive(id) {
    tabs.forEach((t) => {
      const match = t.getAttribute("href") === "#" + id;
      t.classList.toggle("is-active", match);
      if (match) t.setAttribute("aria-current", "location");
      else t.removeAttribute("aria-current");
    });
  }

  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
  }

  // Toggle & copy BibTeX
  const bibBtn = document.getElementById("bibtex-toggle");
  const bibBox = document.getElementById("bibtex-box");
  const copyBtn = document.getElementById("bibtex-copy");

  if (bibBtn && bibBox) {
    bibBtn.addEventListener("click", () => {
      const open = bibBox.hidden;
      bibBox.hidden = !open;
      bibBtn.setAttribute("aria-expanded", String(open));
    });
  }

  if (copyBtn && bibBox) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(bibBox.textContent.trim());
        const span = copyBtn.querySelector("span");
        const prev = span.textContent;
        span.textContent = "Copied!";
        setTimeout(() => {
          span.textContent = prev;
        }, 1800);
      } catch (err) {
        // Fallback: reveal box so user can copy manually
        bibBox.hidden = false;
      }
    });
  }

  // Set current year in footer
  const yr = document.getElementById("year");
  if (yr) yr.textContent = new Date().getFullYear();
})();
