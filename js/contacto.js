const formCotizacion = document.querySelector("#form-cotizacion");
const selectPlaga = document.querySelector("#tipo-plaga");
const inputMetros = document.querySelector("#metros-inmueble");
const inputNombre = document.querySelector("#nombre-cliente");

const resumenServicio = document.querySelector("#resumen-servicio");
const resumenMetros = document.querySelector("#resumen-metros");
const resumenPrecio = document.querySelector("#resumen-precio");
const mensajeEnvio = document.querySelector("#mensaje-envio");

function actualizarCotizacion() {
  const precioBase = Number(selectPlaga.value);
  const metros = Number(inputMetros.value) || 80;
  // Si pasa de 100 m², se suma $4 por cada metro adicional
  const extra = metros > 100 ? (metros - 100) * 4 : 0;
  const total = precioBase + extra;

  const textoOpcion = selectPlaga.options[selectPlaga.selectedIndex].text.split(" (")[0];
  resumenServicio.textContent = textoOpcion;
  resumenMetros.textContent = metros;
  resumenPrecio.textContent = total;
}

// Recuperar servicio preseleccionado desde servicios.html si existe
const guardado = localStorage.getItem("servicioSeleccionado");
if (guardado) {
  for (let i = 0; i < selectPlaga.options.length; i++) {
    if (selectPlaga.options[i].text.toLowerCase().includes(guardado.toLowerCase().slice(0, 12))) {
      selectPlaga.selectedIndex = i;
      break;
    }
  }
  localStorage.removeItem("servicioSeleccionado");
}

selectPlaga.addEventListener("change", actualizarCotizacion);
inputMetros.addEventListener("input", actualizarCotizacion);
actualizarCotizacion();

formCotizacion.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const nombre = inputNombre.value.trim();
  mensajeEnvio.style.display = "block";
  mensajeEnvio.textContent = `Gracias, ${nombre}. Tu solicitud por $${resumenPrecio.textContent} MXN fue registrada. Un técnico se comunicará en breve.`;
  formCotizacion.reset();
  actualizarCotizacion();
});
