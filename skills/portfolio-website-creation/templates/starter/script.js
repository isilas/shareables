(() => {
  "use strict";
  const filters = document.querySelector("#filters");
  const input = document.querySelector("#search");
  const category = document.querySelector("#category");
  const reset = document.querySelector("#reset");
  const status = document.querySelector("#results");
  const cards = [...document.querySelectorAll("#project-list .project")];
  if (!filters || !input || !category || !reset || !status || !cards.length) return;
  const searchable = cards.map(card => ({
    card,
    text: card.textContent.toLocaleLowerCase().replace(/\s+/g, " "),
    category: card.dataset.category
  }));
  function update() {
    const words = input.value.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
    let count = 0;
    for (const item of searchable) {
      const show = (!category.value || item.category === category.value) &&
        words.every(word => item.text.includes(word));
      item.card.hidden = !show;
      if (show) count++;
    }
    status.textContent = count === 0 ? "No matching projects. Try another term or clear the filters." :
      count + (count === 1 ? " project" : " projects");
  }
  input.addEventListener("input", update);
  category.addEventListener("change", update);
  reset.addEventListener("click", () => {
    input.value = "";
    category.value = "";
    update();
    input.focus();
  });
  filters.hidden = false;
  update();
})();
