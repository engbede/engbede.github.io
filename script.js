
/* =========================================================
   EMMANUEL NGBEDE — PORTFOLIO INTERACTIONS

   Features:
   - Mobile navigation
   - Active navigation links
   - Expandable project and experience cards
   - Scroll reveal animations
   - Email copy functionality
   - Automatic footer year
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  // -------------------------------------------------------
  // 1. ELEMENT REFERENCES
  // -------------------------------------------------------

  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");

  const navItems = navMenu
    ? navMenu.querySelectorAll("a")
    : [];

  const sections = document.querySelectorAll("main section[id]");

  // -------------------------------------------------------
  // 2. MOBILE NAVIGATION
  // -------------------------------------------------------

  function closeMenu() {
    if (!menuToggle || !navMenu) return;

    menuToggle.classList.remove("active");
    navMenu.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");
  }

  if (menuToggle && navMenu) {
    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");

      menuToggle.classList.toggle("active", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Close the menu after selecting a navigation link.
    navItems.forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    // Close the menu with Escape.
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    });

    // Close the menu when clicking outside it.
    document.addEventListener("click", (event) => {
      if (
        !menuToggle.contains(event.target) &&
        !navMenu.contains(event.target)
      ) {
        closeMenu();
      }
    });
  }

  // -------------------------------------------------------
  // 3. ACTIVE NAVIGATION LINK
  // -------------------------------------------------------

  if ("IntersectionObserver" in window && sections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const currentId = entry.target.id;

          navItems.forEach((link) => {
            const isActive =
              link.getAttribute("href") === `#${currentId}`;

            link.classList.toggle("active", isActive);

            if (isActive) {
              link.setAttribute("aria-current", "location");
            } else {
              link.removeAttribute("aria-current");
            }
          });
        });
      },
      {
        rootMargin: "-30% 0px -55% 0px",
        threshold: 0
      }
    );

    sections.forEach((section) => {
      sectionObserver.observe(section);
    });
  }

  // -------------------------------------------------------
  // 4. PROJECT AND EXPERIENCE CARD EXPANSION
  // -------------------------------------------------------

  const expandButtons = document.querySelectorAll(".card-expand");

  expandButtons.forEach((button) => {
    const card = button.closest(".project-card, .timeline-card");

    if (!card) return;

    button.setAttribute("aria-expanded", "false");

    button.addEventListener("click", () => {
      const isOpen = card.classList.toggle("is-open");

      button.setAttribute("aria-expanded", String(isOpen));
    });
  });

  // -------------------------------------------------------
  // 5. SCROLL REVEAL ANIMATIONS
  // -------------------------------------------------------

  const revealElements = document.querySelectorAll(
    ".section, .project-card, .timeline-card, .skill-card, .value-item"
  );

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (
    "IntersectionObserver" in window &&
    !prefersReducedMotion
  ) {
    revealElements.forEach((element) => {
      element.classList.add("reveal");
    });

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.12
      }
    );

    revealElements.forEach((element) => {
      revealObserver.observe(element);
    });
  } else {
    revealElements.forEach((element) => {
      element.classList.add("revealed");
    });
  }

  // -------------------------------------------------------
  // 6. COPY EMAIL ADDRESS
  // -------------------------------------------------------

  const copyEmailButton = document.getElementById("copyEmail");
  const copyFeedback = document.getElementById("copyFeedback");

  if (copyEmailButton) {
    const emailAddress = "emmanuelngbededon30@gmail.com";

    copyEmailButton.addEventListener("click", async () => {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(emailAddress);
        } else {
          const temporaryInput = document.createElement("textarea");

          temporaryInput.value = emailAddress;
          temporaryInput.style.position = "fixed";
          temporaryInput.style.opacity = "0";

          document.body.appendChild(temporaryInput);
          temporaryInput.select();

          const copied = document.execCommand("copy");
          temporaryInput.remove();

          if (!copied) {
            throw new Error("Copy operation failed.");
          }
        }

        if (copyFeedback) {
          copyFeedback.textContent = "Email address copied!";
        }

        copyEmailButton.textContent = "Copied!";
      } catch (error) {
        if (copyFeedback) {
          copyFeedback.textContent =
            "Copy unavailable. Please use the email link.";
        }
      }

      window.setTimeout(() => {
        copyEmailButton.textContent = "Copy Email";

        if (copyFeedback) {
          copyFeedback.textContent = "";
        }
      }, 3000);
    });
  }

  // -------------------------------------------------------
  // 7. AUTOMATIC FOOTER YEAR
  // -------------------------------------------------------

  const yearElement = document.getElementById("currentYear");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
});
