(() => {
  const products = window.CRUMES_PRODUCTS || [];
  const grid = document.querySelector("#product-grid");
  const dialog = document.querySelector("#product-dialog");
  const dialogContent = document.querySelector("#dialog-content");
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#primary-nav");
  let lastTrigger = null;

  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);

  const productCard = (product, index) => `
    <article class="product-card reveal" style="--card-index:${index}">
      <button class="product-open" type="button" data-product="${escapeHtml(product.id)}" aria-label="View details for ${escapeHtml(product.name)}">
        <span class="product-image-wrap"><img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.alt)}" width="960" height="1280" loading="lazy"><span class="view-detail">Discover <span aria-hidden="true">↗</span></span></span>
        <span class="product-card-copy">
          <span class="product-kicker">Signature Collection</span>
          <span class="product-title-row"><span class="product-title">${escapeHtml(product.name)}</span><span class="product-arrow" aria-hidden="true">↗</span></span>
          <span class="product-summary">${escapeHtml(product.note)}</span>
          <span class="product-meta"><span>${escapeHtml(product.format)}</span><span>${escapeHtml(product.weight)}</span></span>
        </span>
      </button>
    </article>`;

  function observeReveals(root = document) {
    const items = root.querySelectorAll(".reveal:not(.is-visible)");
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach((item) => observer.observe(item));
  }

  grid.innerHTML = products.map(productCard).join("");
  observeReveals();

  grid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-product]");
    if (!button) return;
    const product = products.find((item) => item.id === button.dataset.product);
    if (!product) return;
    lastTrigger = button;
    const enquiryUrl = `https://wa.me/918766355427?text=${encodeURIComponent(`Hello Crumès, I'd love to enquire about ${product.name}.`)}`;
    document.querySelector("#dialog-content").innerHTML = `
      <div class="dialog-image"><img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.alt)}" width="960" height="1280"></div>
      <div class="dialog-copy">
        <p class="eyebrow"><span class="eyebrow-line"></span> Signature Collection</p>
        <h2 id="dialog-title">${escapeHtml(product.name)}</h2>
        <p class="dialog-description">${escapeHtml(product.description)}</p>
        <div class="dialog-details">
          <div><span>In this creation</span><strong>${escapeHtml(product.note)}</strong></div>
          <div><span>Pack</span><strong>${escapeHtml(product.format)}</strong></div>
          <div><span>Net weight</span><strong>${escapeHtml(product.weight)}</strong></div>
        </div>
        <a class="button button-brown dialog-enquire" href="${enquiryUrl}" target="_blank" rel="noopener noreferrer">Enquire about this creation <span aria-hidden="true">↗</span></a>
        <p class="dialog-footnote">For product and gifting enquiries, please contact us directly.</p>
      </div>`;
    dialog.showModal();
    document.querySelector(".dialog-close").focus();
  });

  document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => lastTrigger?.focus());

  const setMenuOpen = (open, restoreFocus = false) => {
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
    document.querySelector("main").inert = open;
    document.querySelector(".site-footer").inert = open;
    if (open) nav.querySelector("a").focus();
    else if (restoreFocus) menuToggle.focus();
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isOpen, isOpen);
  });
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenuOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") setMenuOpen(false, true);
  });
  document.querySelector("#year").textContent = new Date().getFullYear();
})();
