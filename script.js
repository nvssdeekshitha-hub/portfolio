(() => {
  "use strict";

  const RECIPIENT_EMAIL = "nvssdeekshitha@gmail.com";

  /* ------------------------------------------------------------------------
     Project Case Study Data (Verified from Resume)
     ------------------------------------------------------------------------ */
  const PROJECTS = {
    nearhand: {
      eyebrow: "Project 01 · First Prize — YARIN Hackathon",
      title: "NearHand",
      subtitle: "AI-Assisted Elderly Care Coordination",
      overview:
        "NearHand is an intelligent emergency alerting and care-support coordination platform built to ensure timely, reliable assistance for elderly individuals.",
      highlights: [
        "Identifies the specific type of care or emergency assistance needed from incoming requests.",
        "Matches cases with suitable available support personnel and explains each recommendation clearly.",
        "Includes planned response monitoring and dynamic rerouting to preserve continuity when an initial assistance plan fails.",
        "Awarded First Prize at YARIN: Build a Better Tomorrow Hackathon."
      ],
      metrics: null,
      stack: ["React", "Node.js", "SQL", "LLMs"]
    },
    dogbreed: {
      eyebrow: "Project 02 · Deep Learning & Computer Vision",
      title: "Dog Breed Detection",
      subtitle: "50-Class Deep Learning Image Classification",
      overview:
        "An end-to-end computer vision classification pipeline engineered to distinguish across 50 dog breeds accurately using transfer learning and staged training.",
      highlights: [
        "Leveraged EfficientNetB0 backbone with transfer learning in TensorFlow/Keras.",
        "Applied image augmentation strategies to improve robustness against varied lighting and poses.",
        "Trained through staged fine-tuning to achieve strong multi-class evaluation performance."
      ],
      metrics: [
        { label: "Top-1 Accuracy", value: "93.79%" },
        { label: "Top-3 Accuracy", value: "99.51%" },
        { label: "Macro F1-Score", value: "0.9365" }
      ],
      stack: ["Python", "TensorFlow", "Keras", "EfficientNetB0"]
    },
    terratech: {
      eyebrow: "Project 03 · Predictive Analytics",
      title: "TerraTech",
      subtitle: "Land Acquisition Delay Prediction",
      overview:
        "A collaborative decision-support prototype created to surface potential land-acquisition delays early and assist teams with proactive risk assessment.",
      highlights: [
        "Applies machine learning and predictive analytics to flag potential schedule bottlenecks early.",
        "Supports structured risk assessment to aid decision-making before delays escalate.",
        "Developed in a collaborative team setting tackling a practical real-world planning problem."
      ],
      metrics: null,
      stack: ["Machine Learning", "Predictive Analytics"]
    }
  };

  /* ------------------------------------------------------------------------
     1. Scroll Progress & Sticky Header State
     ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById("siteHeader");
  const scrollProgress = document.getElementById("scrollProgress");

  const updateScrollUI = () => {
    const scrollY = window.scrollY;
    if (siteHeader) {
      siteHeader.classList.toggle("is-scrolled", scrollY > 12);
    }
    if (scrollProgress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;
      scrollProgress.style.width = `${pct.toFixed(2)}%`;
    }
  };

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");

  const setDrawerOpen = (isOpen) => {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    mobileDrawer.hidden = !isOpen;
  };

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const currentlyOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setDrawerOpen(!currentlyOpen);
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setDrawerOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        setDrawerOpen(false);
        menuToggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Active Section Link Highlighting
     ------------------------------------------------------------------------ */
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === id);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((section) => navObserver.observe(section));
  }

  /* ------------------------------------------------------------------------
     4. Scroll-Triggered Reveal Animations
     ------------------------------------------------------------------------ */
  const revealItems = document.querySelectorAll(".reveal");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const delay = Number(entry.target.dataset.delay || 0);
          window.setTimeout(() => {
            entry.target.classList.add("is-visible");
          }, delay);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
    );

    revealItems.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     5. Skill Category Filter Chips
     ------------------------------------------------------------------------ */
  const skillFilterButtons = document.querySelectorAll("[data-skill-filter]");
  const skillCards = document.querySelectorAll("[data-skill-category]");

  skillFilterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const target = button.dataset.skillFilter;

      skillFilterButtons.forEach((btn) => btn.classList.toggle("is-active", btn === button));

      skillCards.forEach((card) => {
        const match = target === "all" || card.dataset.skillCategory === target;
        card.classList.toggle("is-hidden", !match);
        if (match) {
          card.classList.add("is-visible");
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     6. Interactive Project Detail Modal
     ------------------------------------------------------------------------ */
  const projectModal = document.getElementById("projectModal");
  const modalBody = document.getElementById("modalBody");
  const modalClose = document.getElementById("modalClose");
  let lastTriggerButton = null;

  const createEl = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  const openProjectModal = (projectKey, triggerEl) => {
    const data = PROJECTS[projectKey];
    if (!data || !projectModal || !modalBody) return;

    lastTriggerButton = triggerEl;
    modalBody.innerHTML = "";

    modalBody.appendChild(createEl("p", "modal-eyebrow", data.eyebrow));
    const titleEl = createEl("h3", "modal-title", data.title);
    titleEl.id = "modalTitle";
    modalBody.appendChild(titleEl);
    modalBody.appendChild(createEl("p", "modal-subtitle", data.subtitle));
    modalBody.appendChild(createEl("p", "project-summary", data.overview));

    if (data.metrics) {
      const strip = createEl("div", "metrics-strip");
      data.metrics.forEach((metric) => {
        const box = createEl("div", "metric-box");
        box.appendChild(createEl("span", "metric-num", metric.value));
        box.appendChild(createEl("span", "metric-label", metric.label));
        strip.appendChild(box);
      });
      modalBody.appendChild(strip);
    }

    const highlightsSection = createEl("div", "modal-section");
    highlightsSection.appendChild(createEl("h4", "", "Key Highlights"));
    const list = createEl("ul", "modal-list");
    data.highlights.forEach((item) => {
      list.appendChild(createEl("li", "", item));
    });
    highlightsSection.appendChild(list);
    modalBody.appendChild(highlightsSection);

    const stackSection = createEl("div", "modal-section");
    stackSection.appendChild(createEl("h4", "", "Technologies"));
    const tags = createEl("div", "project-tags");
    data.stack.forEach((tech) => {
      tags.appendChild(createEl("span", "tech-tag", tech));
    });
    stackSection.appendChild(tags);
    modalBody.appendChild(stackSection);

    const footerNote = createEl("div", "modal-section");
    const profileLink = createEl("a", "btn btn-sm btn-outline", "View GitHub Profile");
    profileLink.href = "https://github.com/nvssdeekshitha-hub";
    profileLink.target = "_blank";
    profileLink.rel = "noopener noreferrer";
    footerNote.appendChild(profileLink);
    modalBody.appendChild(footerNote);

    projectModal.hidden = false;
    document.body.style.overflow = "hidden";
    modalClose.focus();
  };

  const closeProjectModal = () => {
    if (!projectModal || projectModal.hidden) return;
    projectModal.hidden = true;
    document.body.style.overflow = "";
    if (lastTriggerButton) {
      lastTriggerButton.focus();
      lastTriggerButton = null;
    }
  };

  document.querySelectorAll(".project-detail-btn").forEach((btn) => {
    btn.addEventListener("click", () => openProjectModal(btn.dataset.project, btn));
  });

  if (modalClose) {
    modalClose.addEventListener("click", closeProjectModal);
  }

  if (projectModal) {
    projectModal.addEventListener("click", (event) => {
      if (event.target === projectModal) closeProjectModal();
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && projectModal && !projectModal.hidden) {
      closeProjectModal();
    }
  });

  /* ------------------------------------------------------------------------
     7. Copy-to-Clipboard Controls
     ------------------------------------------------------------------------ */
  const copyText = async (text) => {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const helper = document.createElement("textarea");
    helper.value = text;
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.opacity = "0";
    document.body.appendChild(helper);
    helper.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(helper);
    return ok;
  };

  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy;
      if (!value) return;
      try {
        await copyText(value);
        const original = btn.textContent;
        btn.textContent = "Copied!";
        window.setTimeout(() => {
          btn.textContent = original;
        }, 1800);
      } catch {
        btn.textContent = "Failed";
      }
    });
  });

  /* ------------------------------------------------------------------------
     8. Contact Form Validation & Honest Email Composer
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById("contactForm");
  const copyFormMessageBtn = document.getElementById("copyFormMessageBtn");
  const formStatus = document.getElementById("formStatus");

  const fields = {
    name: {
      input: document.getElementById("senderName"),
      error: document.getElementById("nameError"),
      validate: (val) => (val.trim().length >= 2 ? "" : "Please enter your name (at least 2 characters).")
    },
    email: {
      input: document.getElementById("senderEmail"),
      error: document.getElementById("emailError"),
      validate: (val) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim())
          ? ""
          : "Please enter a valid email address."
    },
    subject: {
      input: document.getElementById("messageSubject"),
      error: document.getElementById("subjectError"),
      validate: (val) => (val.trim().length >= 3 ? "" : "Please enter a brief subject.")
    },
    message: {
      input: document.getElementById("messageBody"),
      error: document.getElementById("messageError"),
      validate: (val) =>
        val.trim().length >= 10 ? "" : "Please write a message of at least 10 characters."
    }
  };

  const validateField = (key) => {
    const field = fields[key];
    if (!field || !field.input) return true;
    const errorMsg = field.validate(field.input.value);
    const wrapper = field.input.closest(".form-field");
    if (wrapper) wrapper.classList.toggle("has-error", Boolean(errorMsg));
    if (field.error) field.error.textContent = errorMsg;
    return !errorMsg;
  };

  const validateAllFields = () => {
    let allValid = true;
    Object.keys(fields).forEach((key) => {
      if (!validateField(key)) allValid = false;
    });
    return allValid;
  };

  const showFormStatus = (message, isError = false) => {
    if (!formStatus) return;
    formStatus.textContent = message;
    formStatus.classList.toggle("is-error", isError);
    formStatus.hidden = false;
  };

  const buildFormattedMessage = () => {
    const name = fields.name.input.value.trim();
    const email = fields.email.input.value.trim();
    const subject = fields.subject.input.value.trim();
    const message = fields.message.input.value.trim();
    return {
      subject,
      body: `Hi Sai Deekshitha,\n\n${message}\n\nBest regards,\n${name}\n(${email})`
    };
  };

  Object.keys(fields).forEach((key) => {
    const input = fields[key].input;
    if (!input) return;
    input.addEventListener("blur", () => validateField(key));
    input.addEventListener("input", () => {
      if (input.closest(".form-field")?.classList.contains("has-error")) {
        validateField(key);
      }
    });
  });

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!validateAllFields()) {
        showFormStatus("Please fix the highlighted fields before continuing.", true);
        return;
      }

      const { subject, body } = buildFormattedMessage();
      const mailtoUrl = `mailto:${RECIPIENT_EMAIL}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;

      showFormStatus(
        `Validation passed. Opening your default email client addressed to ${RECIPIENT_EMAIL} (no message is sent automatically by this static site).`
      );
      window.location.href = mailtoUrl;
    });
  }

  if (copyFormMessageBtn) {
    copyFormMessageBtn.addEventListener("click", async () => {
      if (!validateAllFields()) {
        showFormStatus("Please complete all required fields before copying your message.", true);
        return;
      }
      const { subject, body } = buildFormattedMessage();
      const fullText = `To: ${RECIPIENT_EMAIL}\nSubject: ${subject}\n\n${body}`;
      try {
        await copyText(fullText);
        showFormStatus(
          `Formatted message copied to your clipboard. You can paste it into any email app to send to ${RECIPIENT_EMAIL}.`
        );
      } catch {
        showFormStatus(
          `Could not access clipboard automatically. Please use "Compose in Email Client" or email ${RECIPIENT_EMAIL} directly.`,
          true
        );
      }
    });
  }
})();
