
function animarContacto() {

  const logo = document.querySelector(".logo");
  const texto = document.querySelector(".texto-contacto");

  if (!logo || !texto) return;

  const trigger = window.innerHeight * 0.8;

  if (logo.getBoundingClientRect().top < trigger) {
    logo.classList.add("aparecer");
  }

  if (texto.getBoundingClientRect().top < trigger) {
    texto.classList.add("aparecer");
  }
}

window.addEventListener("scroll", animarContacto);
window.addEventListener("load", animarContacto);