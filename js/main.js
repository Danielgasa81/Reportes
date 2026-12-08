// 1. Menú móvil con classList.toggle()
const btnMenu = document.querySelector("#btn-menu");
const menuLista = document.querySelector("#menu-lista");

if (btnMenu && menuLista) {
  btnMenu.addEventListener("click", () => {
    menuLista.classList.toggle("mostrar");
  });
}

// 2. Resaltar automáticamente el enlace activo del <nav>
const enlacesNav = document.querySelectorAll(".menu-lista a");
const paginaActual = window.location.pathname.split("/").pop() || "index.html";

enlacesNav.forEach((enlace) => {
  if (enlace.getAttribute("href") === paginaActual) {
    enlace.classList.add("activo");
  }
});

// 3. Mostrar disponibilidad en tiempo real en index.html
const estadoAtencion = document.querySelector("#estado-atencion");
if (estadoAtencion) {
  const hora = new Date().getHours();
  estadoAtencion.textContent = (hora >= 8 && hora <= 20)
    ? "Disponible ahora: cuadrillas listas para visita hoy."
    : "Horario nocturno: guardia telefónica de emergencias activa.";
}

// 4. Botón para volver al inicio de la página
const btnSubir = document.querySelector("#btn-subir");
if (btnSubir) {
  btnSubir.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// 5. Actualizar año automáticamente en el footer
const anioSpan = document.querySelector("#anio-actual");
if (anioSpan) {
  anioSpan.textContent = new Date().getFullYear();
}
