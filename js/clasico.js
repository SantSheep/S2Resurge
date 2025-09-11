document.addEventListener("DOMContentLoaded", async () => {
  try {
    const response = await fetch("../dioses/gods.json");
    const gods = await response.json();

    // ⬇️ Aquí inicializamos autocompletado
    initAutocomplete("guessInput", "guessBtn", gods);

    let lastGod = null;
    let secret = pickSecret(gods);

    const input = document.getElementById("guessInput");
    const button = document.getElementById("guessBtn");
    const resultsBody = document.getElementById("resultsBody");
    const gameMessage = document.getElementById("gameMessage");
    const table = document.getElementById("resultsTable");
    const actionsDiv = document.getElementById("gameActions");

    function pickSecret(gods) {
      let available = gods;
      if (lastGod) {
        available = gods.filter(g => g.name !== lastGod.name);
      }
      const chosen = available[Math.floor(Math.random() * available.length)];
      lastGod = chosen;
      return chosen;
    }

    function resetGame() {
      secret = pickSecret(gods);
      console.log("Nuevo dios secreto:", secret);

      resultsBody.innerHTML = "";
      table.style.display = "none";
      gameMessage.style.display = "none";
      gameMessage.textContent = "";
      actionsDiv.innerHTML = "";

      input.disabled = false;
      button.disabled = false;
      input.value = "";
    }

    function checkGuess() {
      const guess = input.value.trim();
      if (!guess) return;

      const god = gods.find(g => g.name.toLowerCase() === guess.toLowerCase());
      if (!god) {
        gameMessage.textContent = "⚠️ Ese dios no está en la lista.";
        gameMessage.style.display = "block";
        input.value = "";
        return;
      }

      const row = document.createElement("tr");
      const attributes = [
        { value: `<img src="${god.image}" class="result-img">`, key: "image" },
        { value: god.role, key: "role" },
        { value: god.pantheon, key: "pantheon" },
        { value: god.race, key: "race" },
        { value: god.lane, key: "lane" },
        { value: god.year, key: "year" },
        { value: god.height, key: "height" }
      ];

      attributes.forEach((attr, index) => {
        const cell = document.createElement("td");
        const div = document.createElement("div");
        div.classList.add("result-box");

        if (attr.key === "image") {
          div.innerHTML = attr.value;
          div.classList.add("result-correct");
        } else if (attr.key === "year") {
          if (Number(attr.value) === Number(secret.year)) {
            div.textContent = attr.value;
            div.classList.add("result-correct");
          } else {
            const diff = Number(attr.value) > Number(secret.year) ? "Más nuevo" : "Más viejo";
            div.textContent = `${attr.value} (${diff})`;
            div.classList.add("result-wrong");
          }
        } else if (attr.key === "height") {
          if (attr.value === secret.height) {
            div.textContent = attr.value;
            div.classList.add("result-correct");
          } else {
            const guessHeight = parseFloat(attr.value);
            const secretHeight = parseFloat(secret.height);
            const hint = guessHeight > secretHeight ? "Más alto" : "Más bajo";
            div.textContent = `${attr.value} (${hint})`;
            div.classList.add("result-wrong");
          }
        } else if (attr.key === "lane") {
          const guessLanes = attr.value.split("/").map(l => l.trim().toLowerCase());
          const secretLanes = secret.lane.split("/").map(l => l.trim().toLowerCase());

          if (guessLanes.join(",") === secretLanes.join(",")) {
            div.textContent = attr.value;
            div.classList.add("result-correct");
          } else if (guessLanes.some(lane => secretLanes.includes(lane))) {
            div.textContent = attr.value;
            div.classList.add("result-partial");
          } else {
            div.textContent = attr.value;
            div.classList.add("result-wrong");
          }
        } else {
          div.textContent = attr.value;
          if (String(attr.value).toLowerCase() === String(secret[attr.key]).toLowerCase()) {
            div.classList.add("result-correct");
          } else {
            div.classList.add("result-wrong");
          }
        }

        setTimeout(() => {
          div.style.transform = "rotateY(0deg)";
          div.style.opacity = "1";
        }, index * 500);

        cell.appendChild(div);
        row.appendChild(cell);
      });

      resultsBody.appendChild(row);
      table.style.display = "table";

      if (god.name === secret.name) {
        const allCorrect = row.querySelectorAll(".result-correct").length === attributes.length;
        if (allCorrect) {
          gameMessage.textContent = `🎉 ¡Ganaste! El dios era ${secret.name}`;
          gameMessage.style.display = "block";

          input.disabled = true;
          button.disabled = true;

          actionsDiv.innerHTML = `
            <button class="btn btn-warning" id="retryBtn">🔄 Reintentar</button>
            <button class="btn btn-secondary" id="homeBtn">🏠 Ir a Smitedle</button>
          `;

          document.getElementById("retryBtn").addEventListener("click", () => resetGame());
          document.getElementById("homeBtn").addEventListener("click", () => {
            window.location.href = "smitedle.html";
          });
        }
      }

      input.value = "";
    }

    button.addEventListener("click", checkGuess);
    input.addEventListener("keypress", (e) => {
      if (e.key === "Enter") checkGuess();
    });
  } catch (error) {
    console.error("Error cargando gods.json:", error);
  }
});
