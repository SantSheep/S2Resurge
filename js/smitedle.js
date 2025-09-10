document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".mode-card");

  cards.forEach(card => {
    card.addEventListener("click", () => {
      const link = card.getAttribute("data-link");
      if (link) {
        window.location.href = link; // Ajusta la ruta según tu proyecto
      }
    });
  });
});


document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".mode-card");

  cards.forEach(card => {
    // Asignar la imagen del atributo data-image al pseudo-elemento
    const imageUrl = card.getAttribute("data-image");
    card.style.setProperty("--bg-image", `url(${imageUrl})`);

    // Redirigir cuando se hace clic
    card.addEventListener("click", () => {
      const link = card.getAttribute("data-link");
      if (link) {
        // 👉 sin "pages/", porque smitedle.html ya vive en /pages
        window.location.href = link;
      }
    });
  });
});

