function initAutocomplete(inputId, buttonId, gods) {
  const input = document.getElementById(inputId);
  const button = document.getElementById(buttonId);

  // Buscar lista existente en el HTML
  let suggestions = document.getElementById("suggestions");
  if (!suggestions) {
    suggestions = document.createElement("ul");
    suggestions.id = "suggestions";
    suggestions.className = "suggestions-list";
    input.parentNode.appendChild(suggestions);
  }


  input.addEventListener("input", () => {
    const query = input.value.toLowerCase().trim();
    suggestions.innerHTML = "";

    if (query.length === 0) {
      suggestions.style.display = "none";
      return;
    }

    const matches = gods.filter(g => g.name.toLowerCase().includes(query));
    if (matches.length > 0) {
      matches.forEach(god => {
        const li = document.createElement("li");
        li.classList.add("suggestion-item");

        li.innerHTML = `
          <img src="${god.image}" alt="${god.name}" class="suggestion-img">
          <span>${god.name}</span>
        `;

        li.addEventListener("click", () => {
          input.value = god.name;
          suggestions.style.display = "none";
          button.click(); // dispara búsqueda
        });

        suggestions.appendChild(li);
      });
      suggestions.style.display = "block";
    } else {
      suggestions.style.display = "none";
    }
  });

  // Ocultar sugerencias si se hace clic fuera
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-container")) {
      suggestions.style.display = "none";
    }
  });
}
