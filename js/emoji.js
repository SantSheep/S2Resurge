document.addEventListener("DOMContentLoaded", async () => {
  try {
    const response = await fetch("../dioses/gods.json");
    const gods = await response.json();

    // Autocompletar
    initAutocomplete("guessInput", "guessBtn", gods);

    const input = document.getElementById("guessInput");
    const button = document.getElementById("guessBtn");
    const emojiContainer = document.getElementById("emojiContainer");
    const gameMessage = document.getElementById("gameMessage");
    const actionsDiv = document.getElementById("gameActions");

    let secretGod = null;
    let revealed = 1; // emojis revelados
    let finished = false;

    function pickSecret() {
      secretGod = gods[Math.floor(Math.random() * gods.length)];
      revealed = 1;
      finished = false;
      console.log("Dios secreto:", secretGod);
    }

    function showEmojis() {
      emojiContainer.innerHTML = "";
      const emojis = secretGod.emojis; // array en gods.json

      emojis.forEach((emoji, index) => {
        const span = document.createElement("span");
        span.textContent = index < revealed ? emoji : "❓";
        emojiContainer.appendChild(span);
      });
    }

    function resetGame() {
      pickSecret();
      showEmojis();
      gameMessage.style.display = "none";
      gameMessage.textContent = "";
      actionsDiv.innerHTML = "";
      input.disabled = false;
      button.disabled = false;
      input.value = "";
    }

    function endGame(win) {
      finished = true;
      emojiContainer.innerHTML = "";

      const img = document.createElement("img");
      img.src = secretGod.image;
      img.classList.add("result-img");
      if (!win) img.classList.add("fail");

      emojiContainer.appendChild(img);

      gameMessage.style.display = "block";
      gameMessage.textContent = win
        ? `🎉 ¡Correcto! Era ${secretGod.name}`
        : `❌ Fallaste. Era ${secretGod.name}`;

      input.disabled = true;
      button.disabled = true;

      actionsDiv.innerHTML = `
        <button id="retryBtn">🔄 Reintentar</button>
        <button id="homeBtn">🏠 Ir a Smitedle</button>
      `;

      document.getElementById("retryBtn").addEventListener("click", resetGame);
      document.getElementById("homeBtn").addEventListener("click", () => {
        window.location.href = "smitedle.html";
      });
    }

    function checkGuess() {
      if (finished) return;

      const guess = input.value.trim().toLowerCase();
      if (!guess) return;

      if (guess === secretGod.name.toLowerCase()) {
        endGame(true);
      } else {
        revealed++;
        if (revealed > secretGod.emojis.length) {
          endGame(false);
        } else {
          showEmojis();
        }
      }

      input.value = "";
    }

    button.addEventListener("click", checkGuess);
    input.addEventListener("keypress", (e) => {
      if (e.key === "Enter") checkGuess();
    });

    // Inicializar primera partida
    resetGame();
  } catch (error) {
    console.error("Error cargando gods.json:", error);
  }
});
