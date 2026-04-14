document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector("[data-header]");
  const toggleButton = document.querySelector("[data-menu-toggle]");
  const panel = document.querySelector("[data-mobile-panel]");
  const navLinks = document.querySelectorAll(".site-nav__link");

  if (!header || !toggleButton || !panel) {
    return;
  }

  const desktopMedia = window.matchMedia("(min-width: 48rem)");
  let scrollFrame = null;

  const setMenuState = (isOpen) => {
    header.dataset.menuOpen = String(isOpen);
    toggleButton.setAttribute("aria-expanded", String(isOpen));
    panel.toggleAttribute("inert", !isOpen);
    panel.setAttribute("aria-hidden", String(!isOpen));
  };

  const closeMenu = () => setMenuState(false);
  const toggleMenu = () => setMenuState(header.dataset.menuOpen !== "true");

  const updateHeaderState = () => {
    header.dataset.scrolled = String(window.scrollY > 8);
    scrollFrame = null;
  };

  const requestHeaderStateUpdate = () => {
    if (scrollFrame !== null) {
      return;
    }

    scrollFrame = window.requestAnimationFrame(updateHeaderState);
  };

  updateHeaderState();
  setMenuState(false);
  window.addEventListener("scroll", requestHeaderStateUpdate, { passive: true });

  toggleButton.addEventListener("click", toggleMenu);

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (!desktopMedia.matches) {
        closeMenu();
      }
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
      toggleButton.focus();
    }
  });

  desktopMedia.addEventListener("change", (event) => {
    if (event.matches) {
      closeMenu();
    }
  });

  window.addEventListener("beforeunload", () => {
    if (scrollFrame !== null) {
      window.cancelAnimationFrame(scrollFrame);
    }
  });
});
