const revealItems = document.querySelectorAll(
  ".about, .params, .location, .finance, .contact, .atmosphere"
);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  },
  { threshold: 0.18 }
);

revealItems.forEach((el) => {
  el.classList.add("will-reveal");
  observer.observe(el);
});

document.querySelector(".lead-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const button = event.currentTarget.querySelector('button[type="submit"]');
  const original = button.textContent;
  button.textContent = "Заявка принята";
  button.disabled = true;
  event.currentTarget.reset();
  window.setTimeout(() => {
    button.textContent = original;
    button.disabled = false;
  }, 2400);
});
