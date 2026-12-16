// ==========================================================================
// Darshan PN — Portfolio Interactivity & Motion
// ==========================================================================

const PROJECT_DETAILS = {
  attendance: {
    category: "Computer Vision • Python",
    title: "Face Recognition Attendance System",
    summary:
      "A desktop and camera-integrated attendance solution built with Python and OpenCV. It captures live video frames, matches facial encodings against registered user profiles, and automatically writes timestamped attendance entries into a MySQL database.",
    highlights: [
      "Captures and encodes facial profiles during user registration.",
      "Detects and recognizes registered faces in real time using OpenCV.",
      "Prevents duplicate entries and logs date/time directly into MySQL.",
      "Reduces manual roll-call errors and generates structured attendance records."
    ],
    tags: ["Python", "OpenCV", "MySQL", "Computer Vision"]
  },
  chatbot: {
    category: "AI Web App • Flask",
    title: "AI Chatbot",
    summary:
      "An interactive conversational web assistant powered by Python and Flask. User prompts are sent cleanly to a backend route that communicates with an AI API and returns structured, context-aware answers in real time.",
    highlights: [
      "Clean, responsive chat interface for asking questions interactively.",
      "Flask backend handles request routing, validation, and API calls.",
      "Integrates external AI APIs for natural language responses.",
      "Designed for fast, clear Q&A across general and technical queries."
    ],
    tags: ["Python", "Flask", "AI API", "HTML", "CSS"]
  },
  ecommerce: {
    category: "Full-Stack Web • Flask + MySQL",
    title: "E-Commerce Website",
    summary:
      "A complete full-stack shopping web application built using Python, Flask, HTML, CSS, and MySQL. Supports browsing product catalogs, managing shopping cart items, and registering or logging in securely.",
    highlights: [
      "Dynamic product listings retrieved from a relational MySQL database.",
      "Interactive shopping cart with add, remove, and quantity tracking.",
      "User registration and login system with session management.",
      "Responsive storefront UI styled cleanly with custom CSS."
    ],
    tags: ["Python", "Flask", "HTML5", "CSS3", "MySQL"]
  },
  expense: {
    category: "FinTech Utility • Budgeting",
    title: "Personal Expense Management System",
    summary:
      "A personal finance application inspired by commerce and accounting workflows. Helps individuals log income sources, categorize daily expenses, track savings progress, and keep monthly budgets under control.",
    highlights: [
      "Record and categorize income and daily expenses effortlessly.",
      "Monitor monthly budget limits and remaining balances at a glance.",
      "Track savings growth over time with clear summary metrics.",
      "Built around structured relational tables for reliable financial records."
    ],
    tags: ["Python", "MySQL", "HTML5", "CSS3", "Budgeting"]
  }
};

document.addEventListener("DOMContentLoaded", () => {
  // 0. Theme management (System / Dark / Light)
  const themeMedia = window.matchMedia("(prefers-color-scheme: dark)");
  const themeButtons = document.querySelectorAll(".theme-btn");

  const applyTheme = (pref) => {
    const resolved = pref === "system" ? (themeMedia.matches ? "dark" : "light") : pref;
    document.documentElement.dataset.theme = resolved;
    document.documentElement.dataset.themePref = pref;

    themeButtons.forEach((btn) => {
      const isActive = btn.dataset.themeValue === pref;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
  };

  const savedThemePref = localStorage.getItem("theme-preference") || "system";
  applyTheme(savedThemePref);

  themeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextPref = btn.dataset.themeValue || "system";
      localStorage.setItem("theme-preference", nextPref);
      applyTheme(nextPref);
    });
  });

  themeMedia.addEventListener("change", () => {
    const currentPref = localStorage.getItem("theme-preference") || "system";
    if (currentPref === "system") {
      applyTheme("system");
    }
  });

  // 1. Dynamic footer year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Sticky navbar state on scroll
  const navbar = document.getElementById("navbar");
  const updateNavbar = () => {
    if (!navbar) return;
    navbar.classList.toggle("scrolled", window.scrollY > 24);
  };
  updateNavbar();
  window.addEventListener("scroll", updateNavbar, { passive: true });

  // 3. Mobile navigation drawer
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mobileMenu.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      mobileMenu.setAttribute("aria-hidden", String(!isOpen));
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        mobileMenu.setAttribute("aria-hidden", "true");
      });
    });
  }

  // 4. Cursor ambient spotlight (desktop pointer)
  const cursorGlow = document.getElementById("cursorGlow");
  if (cursorGlow && window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener("mousemove", (e) => {
      cursorGlow.style.opacity = "1";
      cursorGlow.style.left = `${e.clientX}px`;
      cursorGlow.style.top = `${e.clientY}px`;
    });
  }

  // 5. Subtle 3D tilt on hero terminal card
  const tiltCard = document.querySelector("[data-tilt]");
  if (tiltCard && window.matchMedia("(pointer: fine)").matches) {
    const windowEl = tiltCard.querySelector(".terminal-window");
    tiltCard.addEventListener("mousemove", (e) => {
      const rect = tiltCard.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      if (windowEl) {
        windowEl.style.transform = `rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
      }
    });
    tiltCard.addEventListener("mouseleave", () => {
      if (windowEl) {
        windowEl.style.transform = "rotateY(0deg) rotateX(0deg)";
      }
    });
  }

  // 6. Scroll reveal animation
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  // 7. Active nav link highlighting
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-links a");
  const highlightNav = () => {
    const scrollPos = window.scrollY + 140;
    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute("id");
      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      }
    });
  };
  window.addEventListener("scroll", highlightNav, { passive: true });

  // 8. Project detail modal
  const modal = document.getElementById("projectModal");
  const modalClose = document.getElementById("modalClose");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalSummary = document.getElementById("modalSummary");
  const modalHighlights = document.getElementById("modalHighlights");
  const modalTags = document.getElementById("modalTags");

  const openModal = (key) => {
    const data = PROJECT_DETAILS[key];
    if (!data || !modal) return;

    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;

    modalHighlights.innerHTML = "";
    data.highlights.forEach((point) => {
      const li = document.createElement("li");
      li.textContent = point;
      modalHighlights.appendChild(li);
    });

    modalTags.innerHTML = "";
    data.tags.forEach((tagText) => {
      const span = document.createElement("span");
      span.className = "tag";
      span.textContent = tagText;
      modalTags.appendChild(span);
    });

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  document.querySelectorAll(".open-modal").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.dataset.project));
  });

  if (modalClose) {
    modalClose.addEventListener("click", closeModal);
  }
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && modal.classList.contains("open")) {
      closeModal();
    }
  });

  // 9. Copy-to-clipboard for email & phone
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.dataset.copy;
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        const original = btn.textContent;
        btn.textContent = "Copied!";
        setTimeout(() => {
          btn.textContent = original;
        }, 1600);
      } catch {
        btn.textContent = "Select & Copy";
      }
    });
  });

  // 10. Contact form submission via Formspree
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  const submitBtn = document.getElementById("submitBtn");
  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("senderName").value.trim();
      const email = document.getElementById("senderEmail").value.trim();
      const message = document.getElementById("senderMessage").value.trim();

      formStatus.classList.remove("error");

      if (!name || !email || !message) {
        formStatus.classList.add("error");
        formStatus.textContent = "Please fill in all fields.";
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";
      }
      formStatus.textContent = "Sending your message...";

      try {
        const response = await fetch(contactForm.action, {
          method: "POST",
          body: new FormData(contactForm),
          headers: {
            Accept: "application/json"
          }
        });

        if (response.ok) {
          formStatus.textContent = "Thanks! Your message has been sent successfully.";
          contactForm.reset();
        } else {
          const data = await response.json().catch(() => null);
          formStatus.classList.add("error");
          if (data && Array.isArray(data.errors) && data.errors.length > 0) {
            formStatus.textContent = data.errors.map((err) => err.message).join(", ");
          } else {
            formStatus.textContent = "Oops! There was a problem sending your message. Please try again.";
          }
        }
      } catch {
        formStatus.classList.add("error");
        formStatus.textContent = "Network error. Please check your connection and try again.";
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = "Send Message";
        }
      }
    });
  }
});
