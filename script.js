// ─────────────────────────────────────────
//  1. FILTER BUTTONS  (Nature / Urban / All)
// ─────────────────────────────────────────

// Get all filter buttons and all gallery cards
const filterButtons = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".card");

// When any filter button is clicked...
filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    // Remove "active" style from all buttons, add it to the one clicked
    filterButtons.forEach(function (btn) {
      btn.classList.remove("active");
    });
    button.classList.add("active");

    // Read which category this button represents (all / nature / urban)
    const filter = button.getAttribute("data-filter");

    // Show or hide each card based on its category
    cards.forEach(function (card) {
      const category = card.getAttribute("data-category");

      if (filter === "all" || category === filter) {
        card.classList.remove("hidden"); // show
      } else {
        card.classList.add("hidden"); // hide
      }
    });
  });
});

// ─────────────────────────────────────────
//  2. LIGHTBOX  (click a card → big image)
// ─────────────────────────────────────────

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");

// When any card is clicked, open the lightbox with that image
cards.forEach(function (card) {
  card.addEventListener("click", function () {
    const img = card.querySelector("img");
    const title = card.querySelector("h2");

    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = title.textContent;

    lightbox.classList.add("open"); // show lightbox
  });
});

// Close lightbox when ✕ button is clicked
lightboxClose.addEventListener("click", function () {
  lightbox.classList.remove("open");
});

// Close lightbox when clicking the dark background
lightbox.addEventListener("click", function (event) {
  if (event.target === lightbox) {
    lightbox.classList.remove("open");
  }
});

// Close lightbox when pressing the Escape key on keyboard
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    lightbox.classList.remove("open");
  }
});

// ─────────────────────────────────────────
//  4. SMOOTH NAV  (highlight active link on scroll)
// ─────────────────────────────────────────

const sections = document.querySelectorAll("section, main");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", function () {
  let current = "";

  sections.forEach(function (section) {
    // If we've scrolled past the top of this section, mark it as current
    if (window.scrollY >= section.offsetTop - 120) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(function (link) {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});

// ─────────────────────────────────────────
//  5. SKILL BARS  (animate when About scrolls into view)
// ─────────────────────────────────────────

const skillFills = document.querySelectorAll(".skill-fill");
const aboutSection = document.getElementById("about");
let skillsAnimated = false; // so we only animate once

window.addEventListener("scroll", function () {
  if (skillsAnimated) return; // already done, skip

  // Check if the About section is visible on screen
  const rect = aboutSection.getBoundingClientRect();
  if (rect.top < window.innerHeight - 100) {
    skillFills.forEach(function (bar) {
      bar.style.width = bar.style.width; // trigger the CSS transition
    });
    skillsAnimated = true;
  }
});

// ─────────────────────────────────────────
//  6. CONTACT FORM  (show success message on submit)
// ─────────────────────────────────────────

const contactForm = document.getElementById("contactForm");
const formSuccess = document.getElementById("formSuccess");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault(); // stop page from reloading

  // Show the success message
  formSuccess.style.display = "block";

  // Clear all the form fields
  contactForm.reset();

  // Hide the success message after 4 seconds
  setTimeout(function () {
    formSuccess.style.display = "none";
  }, 4000);
});

// ── Scroll Reveal
const revealEls = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.1 },
);
revealEls.forEach(function (el) {
  observer.observe(el);
});

// ── Nav blur on scroll
window.addEventListener("scroll", function () {
  if (window.scrollY > 50) {
    document.querySelector("nav").classList.add("scrolled");
  } else {
    document.querySelector("nav").classList.remove("scrolled");
  }
});

// ── Cursor glow
const glow = document.createElement("div");
glow.classList.add("cursor-glow");
document.body.appendChild(glow);
document.addEventListener("mousemove", function (e) {
  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";
});
