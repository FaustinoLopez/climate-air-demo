document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector("[data-header]");
  const toggleButton = document.querySelector("[data-menu-toggle]");
  const panel = document.querySelector("[data-mobile-panel]");
  const navLinks = document.querySelectorAll(".site-nav__link");
  const reviewsGrid = document.querySelector("[data-reviews-grid]");

  const reviews = [
    {
      name: "Blake Northrup",
      rating: 5,
      text: "Eduardo and Philip came out and replaced the shoddy work done previously by John Moore, and their work is super clean, with ducting run properly and up off the attic floor. Top-notch work and recommended!",
    },
    {
      name: "Matthew Skinner",
      rating: 5,
      text: "The AC repair guy, Eddy, was awesome! Super friendly, showed up right on time, and explained everything in a way that made sense. He figured out the problem quickly, had it fixed fast, and even went the extra mile to check the whole system so it runs better than before. Very reliable and easy to work with - I'd definitely call him again and recommend him to anyone needing AC repair!",
    },
    {
      name: "Rafeef Al-Sammarraie",
      rating: 5,
      text: "Eddy was fantastic! My AC stopped working and it turned out the blower motor needed to be replaced. He showed up quickly, diagnosed the problem right away, and explained everything so I understood what was going on. The work was done fast, and he even made sure to check that the whole system was running perfectly before leaving. Eddy is friendly, professional, and clearly knows his stuff. I wouldn't hesitate to call him again or recommend him to anyone who needs HVAC help.",
    },
    {
      name: "Peter Swik",
      rating: 5,
      text: "I had an absolute emergency, with the AC going out in July. My wife works from home so this was a huge issue. Eddie was on site ASAP, diagnosed the issue, and had it fixed within a couple of hours. He even ran across town to pick up a part needed to fix the unit. I have had so much trouble finding a reliable HVAC service and am so glad to have finally found an amazing company. I'll definitely be using Climate Air Solutions from now on.",
    },
  ];

  const renderStars = (rating) => "&starf;".repeat(rating);

  if (reviewsGrid) {
    reviewsGrid.innerHTML = reviews
      .map(
        (review) => `
          <article class="review-card card">
            <div class="review-card__top">
              <div>
                <h3>${review.name}</h3>
              </div>
              <div class="review-card__rating" aria-label="${review.rating} out of 5 stars">
                ${renderStars(review.rating)}
              </div>
            </div>
            <p>${review.text}</p>
          </article>
        `
      )
      .join("");
  }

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
