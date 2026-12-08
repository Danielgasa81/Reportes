// 1. Buscador en tiempo real sobre las tarjetas de prevención
const buscadorPlaga = document.querySelector("#buscador-plaga");
const consejos = document.querySelectorAll(".consejo-plaga");

if (buscadorPlaga) {
  buscadorPlaga.addEventListener("input", () => {
    const texto = buscadorPlaga.value.toLowerCase().trim();

    consejos.forEach((tarjeta) => {
      const contenido = tarjeta.textContent.toLowerCase();
      tarjeta.classList.toggle("oculto", !contenido.includes(texto));
    });
  });
}

// 2. Acordeón interactivo de preguntas frecuentes
const itemsAcordeon = document.querySelectorAll(".acordeon-item");

itemsAcordeon.forEach((item) => {
  const titulo = item.querySelector(".acordeon-titulo");
  const signo = titulo.querySelector("span");

  titulo.addEventListener("click", () => {
    const abierto = item.classList.toggle("abierto");
    signo.textContent = abierto ? "-" : "+";
  });
});
