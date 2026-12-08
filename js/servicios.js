const botonesFiltro = document.querySelectorAll(".btn-filtro");
const tarjetasServicio = document.querySelectorAll(".servicio-item");
const contadorServicios = document.querySelector("#contador-servicios");

botonesFiltro.forEach((boton) => {
  boton.addEventListener("click", () => {
    // Actualizar estado visual de los botones
    botonesFiltro.forEach((b) => b.classList.remove("seleccionado"));
    boton.classList.add("seleccionado");

    const categoriaElegida = boton.dataset.filtro;
    let visibles = 0;

    tarjetasServicio.forEach((tarjeta) => {
      const coincide = categoriaElegida === "todos" || tarjeta.dataset.categoria === categoriaElegida;
      tarjeta.classList.toggle("oculto", !coincide);
      if (coincide) visibles++;
    });

    contadorServicios.textContent = `Mostrando ${visibles} servicios disponibles.`;
  });
});

// Guardar servicio elegido y redirigir a cotización
const botonesElegir = document.querySelectorAll(".btn-seleccionar");
botonesElegir.forEach((btn) => {
  btn.addEventListener("click", () => {
    localStorage.setItem("servicioSeleccionado", btn.dataset.servicio);
    window.location.href = "contacto.html";
  });
});
