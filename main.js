console.log("Página de inicio del repositorio cargada");

// Marca en la tabla la carpeta que corresponde a la página actual
const enlaces = document.querySelectorAll("tbody a");

enlaces.forEach((enlace) => {
    enlace.addEventListener("click", () => {
        console.log("Abriendo:", enlace.getAttribute("href"));
    });
});

// Cuenta cuántas carpetas hay enlazadas
const filas = document.querySelectorAll("tbody tr");
console.log("Carpetas enlazadas:", filas.length);

// Resalta la fila al pasar el ratón por encima
filas.forEach((fila) => {
    fila.addEventListener("mouseenter", () => {
        fila.style.borderLeft = "4px solid #f03a47";
    });

    fila.addEventListener("mouseleave", () => {
        fila.style.borderLeft = "";
    });
});
