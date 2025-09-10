document.addEventListener("DOMContentLoaded", async () => {
  // Cargar dioses desde el JSON
  const response = await fetch("/dioses/gods.json");
  const gods = await response.json();

  // Elegir dios secreto aleatorio
  const secret = gods[Math.floor(Math.random() * gods.length)];
  console.log("Dios secreto:", secret); // debug

  const input = document.getElementById("guessInput");
  const button = document.getElementById("guessBtn");
  const resultsBody = document.getElementById("resultsBody");
  const gameMessage = document.getElementById("gameMessage");

  button.addEventListener("click", () => {
    const guess = input.value.trim();
    if (!guess) return;

    const god = gods.find(g => g.name.toLowerCase() === guess.toLowerCase());
    const row = document.createElement("tr");

    if (god) {
      row.innerHTML = `
        <td>${god.name}</td>
        <td>${god.class}</td>
        <td>${god.role}</td>
        <td>${god.year}</td>
        <td>${god.name === secret.name ? "✅ Correcto" : "❌"}</td>
      `;
      resultsBody.appendChild(row);

      if (god.name === secret.name) {
        gameMessage.textContent = `🎉 ¡Ganaste! El dios era ${secret.name}`;
        input.disabled = true;
        button.disabled = true;
      }
    } else {
      gameMessage.textContent = "⚠️ Ese dios no está en la lista.";
    }

    input.value = "";
  });
});
