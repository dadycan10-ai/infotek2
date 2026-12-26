document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav-links");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      nav.classList.toggle("open");
      const expanded = nav.classList.contains("open");
      toggle.setAttribute("aria-expanded", String(expanded));
    });
  }

  const filterButtons = document.querySelectorAll(".filter-btn");
  const studyCards = document.querySelectorAll("[data-category]");
  if (filterButtons.length && studyCards.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const selected = btn.getAttribute("data-filter");
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        studyCards.forEach((card) => {
          const cats = (card.getAttribute("data-category") || "").split(" ");
          card.style.display = (selected === "all" || cats.includes(selected)) ? "flex" : "none";
        });
      });
    });
  }

  const form = document.querySelector("#inquiry-form");
  const status = document.querySelector("#form-status");
  if (form && status) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.querySelector("[name='name']")?.value || "there";
      status.style.display = "block";
      status.textContent = `Thank you, ${name}. Your inquiry has been recorded for INFOTEK TECHNOLOGY SOLUTIONS INC. Connect this form to Formspree, Web3Forms, or Netlify Forms for live email delivery.`;
      form.reset();
    });
  }
});
