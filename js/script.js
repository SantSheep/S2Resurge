document.addEventListener("DOMContentLoaded", () => {
  console.log("Página cargada con Bootstrap 5");
});


// Manejo de smitedle para ir a el

document.addEventListener("DOMContentLoaded", function () {
  const smitedleLink = document.querySelector('.nav-link.dropdown-toggle');

// Evento de doble clic

  smitedleLink.addEventListener("dblclick", function (e) {
    e.preventDefault(); // evita que se quede solo desplegado
    console.log("Doble clic detectado: redirigiendo...");
    window.location.href = "/pages/smitedle.html"; // URL de destino
  });
});