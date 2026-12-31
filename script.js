/* =========================================================
   Supreeta Mathad — Portfolio Interactivity (Vanilla JS)
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  /* ---------------- 1. Animated Typing Effect ---------------- */
  const typingEl = document.getElementById("typingText");
  const roles = [
    "Java Developer",
    "Software Developer",
    "Full Stack Developer"
  ];

  if (typingEl) {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      typingEl.textContent = roles[0];
    } else {
      let roleIdx = 0;
      let charIdx = roles[0].length;
      let isDeleting = true;

      const typeLoop = () => {
        const currentRole = roles[roleIdx];

        if (isDeleting) {
          charIdx--;
          typingEl.textContent = currentRole.slice(0, charIdx);
        } else {
          charIdx++;
          typingEl.textContent = currentRole.slice(0, charIdx);
        }

        let delay = isDeleting ? 55 : 95;

        if (!isDeleting && charIdx === currentRole.length) {
          delay = 1600;
          isDeleting = true;
        } else if (isDeleting && charIdx === 0) {
          isDeleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          delay = 320;
        }

        setTimeout(typeLoop, delay);
      };

      setTimeout(typeLoop, 1800);
    }
  }

  /* ---------------- 2. Navbar Toggle (Mobile) ---------------- */
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  const navItems = document.querySelectorAll(".nav-link");

  const closeMobileMenu = () => {
    navLinks.classList.remove("open");
    navToggle.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  };

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      navToggle.classList.toggle("open", isOpen);
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navItems.forEach((link) => {
      link.addEventListener("click", closeMobileMenu);
    });

    document.addEventListener("click", (e) => {
      if (navLinks.classList.contains("open") && !navLinks.contains(e.target) && !navToggle.contains(e.target)) {
        closeMobileMenu();
      }
    });
  }

  /* ---------------- 3. Scroll Progress, Sticky Nav & Back-to-Top ---------------- */
  const navbar = document.getElementById("navbar");
  const scrollProgress = document.getElementById("scrollProgress");
  const backToTop = document.getElementById("backToTop");
  const sections = document.querySelectorAll("main section[id]");

  const handleScroll = () => {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;

    if (scrollProgress) {
      scrollProgress.style.width = `${progress}%`;
    }

    if (navbar) {
      navbar.classList.toggle("scrolled", scrollY > 40);
    }

    if (backToTop) {
      backToTop.classList.toggle("visible", scrollY > 450);
    }

    // Active navigation link highlight
    let currentId = "home";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 130;
      if (scrollY >= sectionTop) {
        currentId = section.id;
      }
    });

    navItems.forEach((link) => {
      const target = link.getAttribute("href").replace("#", "");
      link.classList.toggle("active", target === currentId);
    });
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------------- 4. Scroll Reveal Animations ---------------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in-view"));
  }

  /* ---------------- 5. Animated Stat Counters ---------------- */
  const counters = document.querySelectorAll("[data-count]");
  const animateCounter = (el) => {
    const target = parseFloat(el.dataset.count);
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const duration = 1200;
    const startTime = performance.now();

    const step = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = (target * eased).toFixed(decimals);
      if (t < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target.toFixed(decimals);
      }
    };

    requestAnimationFrame(step);
  };

  if (counters.length && "IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach((c) => counterObserver.observe(c));
  }

  /* ---------------- 6. Skills Category Filter ---------------- */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const skillPanels = document.querySelectorAll(".skill-panel");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", String(isActive));
      });

      skillPanels.forEach((panel) => {
        const match = filter === "all" || panel.dataset.category === filter;
        panel.classList.toggle("hidden", !match);
        if (match) {
          panel.classList.add("in-view");
        }
      });
    });
  });

  /* ---------------- 7. Toast Notification Helper ---------------- */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  const showToast = (message) => {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3400);
  };

  /* ---------------- 8. Copy Email Button ---------------- */
  const copyButtons = document.querySelectorAll(".copy-btn");
  copyButtons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy;
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        showToast("Email copied to clipboard!");
      } catch {
        const temp = document.createElement("textarea");
        temp.value = value;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
        showToast("Email copied to clipboard!");
      }
    });
  });

  /* ---------------- 9. Contact Form Submission (mailto fallback) ---------------- */
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("senderName").value.trim();
      const email = document.getElementById("senderEmail").value.trim();
      const message = document.getElementById("senderMessage").value.trim();

      if (!name || !email || !message) {
        showToast("Please fill in all fields before sending.");
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        showToast("Please enter a valid email address.");
        return;
      }

      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`Hi Supreeta,\n\n${message}\n\nBest regards,\n${name}\n(${email})`);
      window.location.href = `mailto:supreeta04mathad@gmail.com?subject=${subject}&body=${body}`;

      showToast("Opening your email client to send the message!");
      contactForm.reset();
    });
  }

  /* ---------------- 10. Resume Modal (Preview & Save/Print PDF) ---------------- */
  const openResumeBtn = document.getElementById("openResumeBtn");
  const resumeModal = document.getElementById("resumeModal");
  const closeResumeBtn = document.getElementById("closeResumeBtn");
  const printResumeBtn = document.getElementById("printResumeBtn");

  const openModal = () => {
    if (!resumeModal) return;
    resumeModal.hidden = false;
    document.body.style.overflow = "hidden";
    closeResumeBtn?.focus();
  };

  const closeModal = () => {
    if (!resumeModal) return;
    resumeModal.hidden = true;
    document.body.style.overflow = "";
    openResumeBtn?.focus();
  };

  if (openResumeBtn && resumeModal) {
    openResumeBtn.addEventListener("click", openModal);
  }

  if (closeResumeBtn) {
    closeResumeBtn.addEventListener("click", closeModal);
  }

  if (resumeModal) {
    resumeModal.addEventListener("click", (e) => {
      if (e.target === resumeModal) {
        closeModal();
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && resumeModal && !resumeModal.hidden) {
      closeModal();
    }
  });

  if (printResumeBtn) {
    printResumeBtn.addEventListener("click", () => {
      window.print();
    });
  }
});
