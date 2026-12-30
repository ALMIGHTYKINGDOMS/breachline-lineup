(() => {
  "use strict";
  const doc = document;
  const buttons = Array.from(doc.querySelectorAll(".filter"));
  const cards = Array.from(doc.querySelectorAll(".op"));

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const side = button.dataset.filter || "all";
      buttons.forEach((other) => {
        const active = other === button;
        other.classList.toggle("is-active", active);
        other.setAttribute("aria-pressed", String(active));
      });
      cards.forEach((card) => {
        card.classList.toggle("is-hidden", !(side === "all" || card.dataset.side === side));
      });
    });
  });
})();
