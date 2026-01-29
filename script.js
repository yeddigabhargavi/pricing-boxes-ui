const cards = document.querySelectorAll(".card");

// Open one card at a time
cards.forEach((card) => {
  card.addEventListener("click", () => {
    cards.forEach((c) => c.classList.remove("active"));
    card.classList.add("active");
  });
});

// Prevent dropdown click from closing card
document.querySelectorAll("select").forEach((select) => {
  select.addEventListener("click", (e) => e.stopPropagation());
});

// Auto-open MOST POPULAR on load
document.querySelector(".card.popular")?.classList.add("active");
