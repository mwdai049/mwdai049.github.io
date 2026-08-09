// ==========================================================================
// Monica Dai — Personal Site Scripts
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
  highlightActiveNavLink();
  setupMobileNavToggle();
  setupContactForm();
  setFooterYear();
  setupProjectModals();
});

/**
 * Adds the "active" class to the nav link matching the current page,
 * so the navbar highlights correctly on every page without duplicating markup.
 */
function highlightActiveNavLink() {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach((link) => {
    const linkPage = link.getAttribute("href");
    link.classList.toggle("active", linkPage === currentPage);
  });
}

/**
 * Toggles the mobile navigation menu open/closed.
 */
function setupMobileNavToggle() {
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (!toggle || !links) return;

  toggle.addEventListener("click", () => {
    const isOpen = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Close the mobile menu after a link is clicked.
  links.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => links.classList.remove("open"));
  });
}

/**
 * Placeholder contact form handling.
 * TODO: Replace with a real submission handler (e.g. Formspree, Netlify Forms,
 * EmailJS, or a custom backend endpoint) once one is set up.
 */
function setupContactForm() {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  if (!form || !status) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    status.textContent =
      "This form isn't connected to anything yet — please email me directly for now!";
    status.style.color = "#7a5c00";
  });
}

/**
 * Wires up project cards so clicking (or pressing Enter/Space on) the card
 * itself pops open a modal with the full write-up — the card's hover/focus
 * highlight, cursor, and slight lift are the only cue that it's clickable,
 * instead of a separate "Read more" button. Closed via the × button,
 * clicking outside the panel, or pressing Escape.
 */
function setupProjectModals() {
  const modals = document.querySelectorAll(".project-modal");
  if (!modals.length) return;

  function closeModal(modal) {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }

  function openModal(modal) {
    modals.forEach(closeModal);
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  }

  document.querySelectorAll(".project-card").forEach((card) => {
    // The modal is a sibling (not a descendant) of the card on purpose: if it
    // lived inside .project-card, the card's hover/focus `transform` would
    // make it the containing block for the modal's `position: fixed`,
    // trapping the "full-screen" overlay inside the card's own box instead.
    const modal = card.nextElementSibling;
    if (!modal || !modal.classList.contains("project-modal")) return;

    card.addEventListener("click", () => openModal(modal));

    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openModal(modal);
      }
    });
  });

  modals.forEach((modal) => {
    const closeBtn = modal.querySelector(".project-modal-close");
    if (closeBtn) {
      closeBtn.addEventListener("click", () => closeModal(modal));
    }

    // Clicking the dimmed backdrop (but not the panel itself) closes the modal.
    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closeModal(modal);
      }
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      modals.forEach((modal) => {
        if (modal.classList.contains("is-open")) {
          closeModal(modal);
        }
      });
    }
  });
}

/**
 * Keeps the footer copyright year current automatically.
 */
function setFooterYear() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}
