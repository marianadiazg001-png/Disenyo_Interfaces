console.log("app.js conectado");

// 4. Seleccionar el header
const header = document.querySelector("header");
console.log(header);

// 5. Seleccionar todas las tarjetas
const tarjetas = document.querySelectorAll(".tarjeta");

// 6. Comprobar cuántas hay
console.log("Tarjetas encontradas:", tarjetas.length);

// 7. Cambiar el texto del h1
const titulo = document.querySelector("#titulo");
const btnTexto = document.querySelector("#btn-texto");

btnTexto.addEventListener("click", () => {
    titulo.textContent = "¡Título cambiado con JavaScript!";
});

// 9. Añadir la clase destacado
const btnClase = document.querySelector("#btn-clase");

btnClase.addEventListener("click", () => {
    tarjetas[0].classList.add("destacado");
});

// 10. Alternar la clase
const btnToggle = document.querySelector("#btn-toggle");

btnToggle.addEventListener("click", () => {
    tarjetas[0].classList.toggle("destacado");
});
