
/* =========================================================
   EMMANUEL NGBEDE — PORTFOLIO INTERACTIONS
   Navigation, interactive cards, reveal animations and email
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  const navItems = document.querySelectorAll(".nav-links a");
  const sections = document.querySelectorAll("main section[id]");

  // -------------------------------------------------------
  // 1. MOBILE NAVIGATION
  // -------------------------------------------------------

  function closeMenu() {
    if (!menuToggle || !navLinks) return;

    menuToggle.classList.remove("active");
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  if (menuToggle && navLinks) {
    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("active");

      menuToggle.classList.toggle("active", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navItems.forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    });

    document.addEventListener("click", (event) => {
      if (
        !menuToggle.contains(event.target) &&
        !navLinks.contains(event.target)
      ) {
        closeMenu();
      }
    });
  }

  // -------------------------------------------------------
  // 2. ACTIVE NAVIGATION LINK
  // -------------------------------------------------------

  if ("IntersectionObserver" in window && sections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const currentId = entry.target.getAttribute("id");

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
  // 3. INTERACTIVE CARDS
  // -------------------------------------------------------

  const interactiveCards = document.querySelectorAll(
    ".project-card, .timeline-card, .skill-card"
  );

  interactiveCards.forEach((card) => {
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    card.setAttribute("aria-expanded", "false");

    function toggleCard() {
      const isOpen = card.classList.toggle("is-open");
      card.setAttribute("aria-expanded", String(isOpen));
    }

    card.addEventListener("click", (event) => {
      // Allow normal navigation when a link inside the card is clicked.
      if (event.target.closest("a, button")) return;

      toggleCard();
    });

    card.addEventListener("keydown", (event) => {
      if (event.target !== card) return;

      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggleCard();
      }
    });
  });

  // -------------------------------------------------------
  // 4. SCROLL REVEAL ANIMATIONS
  // -------------------------------------------------------

  const revealElements = document.querySelectorAll(
    ".section, .project-card, .timeline-card, .skill-card, .value-item"
  );

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    revealElements.forEach((element) => {
      element.classList.add("reveal");
    });

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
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
  // 5. COPY EMAIL ADDRESS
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
            throw new Error("Copy command was unsuccessful.");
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
  // 6. AUTOMATIC FOOTER YEAR
  // -------------------------------------------------------

  const yearElement = document.getElementById("currentYear");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
});
