(function () {
  "use strict";

  const navbar = document.getElementById("navbar");
  const hamburger = document.getElementById("hamburger-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  const overlay = document.getElementById("mobile-menu-overlay");
  const closeBtn = document.getElementById("mobile-menu-close");
  const mobileLinks = document.querySelectorAll(".mobile-menu__nav-link");

  if (!navbar) return;

  // ── Inisialisasi: Pasang inert pada mobile menu saat awal load ──
  if (mobileMenu) {
    mobileMenu.setAttribute("inert", "");
  }

  // ── Mobile Drawer Functions ──
  function openMenu() {
    if (!mobileMenu || !hamburger) return;
    mobileMenu.removeAttribute("inert");
    mobileMenu.classList.add("is-open");
    hamburger.setAttribute("aria-expanded", "true");
    mobileMenu.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (closeBtn) setTimeout(() => closeBtn.focus(), 350);
  }

  function closeMenu() {
    if (!mobileMenu || !hamburger) return;
    mobileMenu.classList.remove("is-open");
    mobileMenu.setAttribute("inert", "");
    hamburger.setAttribute("aria-expanded", "false");
    mobileMenu.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    hamburger.focus();
  }

  // ── Hide on Scroll Down / Show on Scroll Up ──
  let lastScrollY = window.scrollY;
  let ticking = false;
  const SCROLL_THRESHOLD = 80; // px dari atas sebelum mulai hide

  function handleScroll() {
    const currentScrollY = window.scrollY;

    // ── Scrolled class (ubah warna navbar saat lewat hero) ──
    const hero = document.getElementById("hero");
    const heroThreshold = hero ? hero.offsetHeight - 80 : 80;
    if (currentScrollY > heroThreshold) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    // ── Hide/Show logic ──
    // Jika menu mobile terbuka, jangan sembunyikan navbar
    if (mobileMenu && mobileMenu.classList.contains("is-open")) {
      lastScrollY = currentScrollY;
      ticking = false;
      return;
    }

    if (currentScrollY < SCROLL_THRESHOLD) {
      // Di atas halaman → selalu tampil
      navbar.classList.remove("navbar--hidden");
    } else if (currentScrollY > lastScrollY + 5) {
      // Scroll ke bawah (toleransi 5px agar tidak sensitif banget)
      navbar.classList.add("navbar--hidden");
    } else if (currentScrollY < lastScrollY - 5) {
      // Scroll ke atas (toleransi 5px)
      navbar.classList.remove("navbar--hidden");
    }

    lastScrollY = currentScrollY;
    ticking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        requestAnimationFrame(handleScroll);
        ticking = true;
      }
    },
    { passive: true },
  );

  // Jalankan sekali saat load
  handleScroll();

  // ── Active Link ──
  function setActiveLink() {
    const currentPath = (
      window.location.pathname.split("/").pop() || "index.html"
    ).toLowerCase();
    const allLinks = document.querySelectorAll(
      ".navbar__link, .mobile-menu__nav-link",
    );
    allLinks.forEach((link) => {
      const href = link.getAttribute("href");
      if (!href) return;
      const linkFile = href.split("/").pop().toLowerCase();
      const isActive =
        linkFile === currentPath ||
        (currentPath === "" && linkFile === "index.html");
      link.classList.toggle("active", isActive);
    });
  }
  setActiveLink();

  // ── Event Listeners ──
  if (hamburger) {
    hamburger.addEventListener("click", () => {
      hamburger.getAttribute("aria-expanded") === "true"
        ? closeMenu()
        : openMenu();
    });
  }

  if (overlay) overlay.addEventListener("click", closeMenu);
  if (closeBtn) closeBtn.addEventListener("click", closeMenu);

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => setTimeout(closeMenu, 150));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mobileMenu?.classList.contains("is-open"))
      closeMenu();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768 && mobileMenu?.classList.contains("is-open"))
      closeMenu();
  });
})();
