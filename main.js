const mobileToggle = document.querySelector(".mobile-toggle");
const navLinks = document.querySelector(".nav-links");

if (mobileToggle && navLinks) {
  mobileToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
}

const reveals = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

reveals.forEach((item) => revealObserver.observe(item));

const counters = document.querySelectorAll("[data-count]");
const countObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const target = entry.target;
      const endValue = Number(target.dataset.count);
      let current = 0;
      const increment = Math.max(1, Math.floor(endValue / 60));
      const timer = setInterval(() => {
        current += increment;
        if (current >= endValue) {
          current = endValue;
          clearInterval(timer);
        }
        target.textContent = current.toLocaleString();
      }, 20);
      countObserver.unobserve(target);
    });
  },
  { threshold: 0.6 }
);

counters.forEach((counter) => countObserver.observe(counter));

const heroCard = document.querySelector("[data-parallax]");
if (heroCard) {
  const depth = Number(heroCard.dataset.depth ?? 12);
  window.addEventListener("mousemove", (event) => {
    const { innerWidth, innerHeight } = window;
    const x = (event.clientX / innerWidth - 0.5) * depth;
    const y = (event.clientY / innerHeight - 0.5) * depth;
    heroCard.style.transform = `translate(${x}px, ${y}px)`;
  });
}

const modal = document.querySelector(".modal");
const modalTitle = modal?.querySelector("[data-modal-title]");
const modalCopy = modal?.querySelector("[data-modal-copy]");
const modalImage = modal?.querySelector("[data-modal-image]");
const modalTags = modal?.querySelector("[data-modal-tags]");
const modalClose = modal?.querySelector(".modal-close");

const openModal = (data) => {
  if (!modal) return;
  if (modalTitle) modalTitle.textContent = data.title ?? "Project Spotlight";
  if (modalCopy) modalCopy.textContent = data.description ?? "";
  if (modalImage) modalImage.src = data.image ?? "";
  if (modalTags) modalTags.textContent = data.tags ?? "";
  modal.classList.add("active");
};

document.querySelectorAll("[data-modal]").forEach((trigger) => {
  if (!["BUTTON", "A"].includes(trigger.tagName)) {
    trigger.setAttribute("role", "button");
    trigger.tabIndex = 0;
  }

  const handleOpen = () => {
    const data = {
      title: trigger.dataset.title,
      description: trigger.dataset.description,
      image: trigger.dataset.image,
      tags: trigger.dataset.tags,
    };
    openModal(data);
  };

  trigger.addEventListener("click", handleOpen);
  trigger.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleOpen();
    }
  });
});

const closeModal = () => modal?.classList.remove("active");

modalClose?.addEventListener("click", closeModal);
modal?.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal?.classList.contains("active")) {
    closeModal();
  }
});
