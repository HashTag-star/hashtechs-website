(() => {
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".primary-nav");

  if (menuButton && navigation) {
    const closeMenu = () => {
      menuButton.setAttribute("aria-expanded", "false");
      navigation.classList.remove("is-open");
    };

    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      navigation.classList.toggle("is-open", !isOpen);
    });

    navigation.addEventListener("click", (event) => {
      if (event.target instanceof HTMLAnchorElement) closeMenu();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMenu();
        menuButton.focus();
      }
    });
  }

  const banner = document.querySelector("#cookie-banner");
  if (banner) {
    let consent = null;
    try {
      consent = window.localStorage.getItem("hashtechs-cookie-choice");
    } catch (error) {
      console.warn("Cookie preference storage is unavailable.", error);
    }

    if (!consent) banner.hidden = false;

    banner.querySelectorAll("[data-consent]").forEach((button) => {
      button.addEventListener("click", () => {
        try {
          window.localStorage.setItem("hashtechs-cookie-choice", button.dataset.consent);
          banner.hidden = true;
        } catch (error) {
          console.warn("Cookie preference could not be saved.", error);
          const copy = banner.querySelector(".cookie-copy p");
          if (copy) {
            copy.textContent = "Your choice could not be saved in this browser. You can manage storage in your browser settings.";
          }
        }
      });
    });
  }

  const form = document.querySelector("#contact-form");
  const status = document.querySelector("#form-status");
  if (form && status) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      const data = new FormData(form);
      const name = String(data.get("name") || "").trim();
      const email = String(data.get("email") || "").trim();
      const message = String(data.get("message") || "").trim();
      if (!name || !email || !message) {
        status.textContent = "Please complete each field before continuing.";
        return;
      }
      const subject = encodeURIComponent(`Project enquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);

      status.textContent = "Opening your email app. If it does not open, email hello@hashtechs.com.";
      window.location.href = `mailto:hello@hashtechs.com?subject=${subject}&body=${body}`;
    });
  }

  const motionSafe = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealItems = document.querySelectorAll(".capability-row, .detail-card, .process-step, .value-list li");
  if (!motionSafe && "IntersectionObserver" in window && revealItems.length) {
    document.body.classList.add("motion-ready");
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  }
})();
