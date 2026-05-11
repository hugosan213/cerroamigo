let indiceSlideActual = 0;

const slides = document.querySelectorAll(
    ".slide-carrusel img"
);

const miniaturas = document.querySelectorAll(
    ".miniatura"
);

/* MOSTRAR SLIDE */
function mostrarSlide(indice){

    if(indice >= slides.length){
        indiceSlideActual = 0;
    }
    else if(indice < 0){
        indiceSlideActual = slides.length - 1;
    }
    else{
        indiceSlideActual = indice;
    }

    /* LIMPIAR ACTIVOS */
    slides.forEach(slide => {
        slide.classList.remove("activa");
    });

    miniaturas.forEach(miniatura => {
        miniatura.classList.remove("activa");
    });

    /* ACTIVAR */
    slides[indiceSlideActual].classList.add("activa");

    if(miniaturas[indiceSlideActual]){
        miniaturas[indiceSlideActual].classList.add("activa");
    }
}

/* BOTONES */
function cambiarSlide(direccion){
    mostrarSlide(indiceSlideActual + direccion);
}

/* CLICK MINIATURAS */
function mostrarSlidePrincipal(indice){
    mostrarSlide(indice);
}

/* GALERÍA COMPLETA */
function abrirGaleriaCompleta(){
    alert("Acá abrirías una galería completa o modal.");
}

/* CONTENEDOR MINIATURAS */

const contenedorMiniaturas =
    document.querySelector(".lista-miniaturas");

const botonArriba =
    document.querySelector(".flecha-miniatura.arriba");

const botonAbajo =
    document.querySelector(".flecha-miniatura.abajo");

/* FLECHA ARRIBA */
botonArriba.addEventListener("click", () => {

    contenedorMiniaturas.scrollBy({
        top: -120,
        behavior: "smooth"
    });

});

/* FLECHA ABAJO */
botonAbajo.addEventListener("click", () => {

    contenedorMiniaturas.scrollBy({
        top: 120,
        behavior: "smooth"
    });

});

/* MODAL */

const modal =
    document.getElementById("modalContacto");

function abrirModal(){

    modal.classList.add("activa");

}

function cerrarModal(){

    modal.classList.remove("activa");

}

/* CERRAR SI TOCA AFUERA */

modal.addEventListener("click", (e) => {

    if(e.target === modal){
        cerrarModal();
    }

});

/* INICIO */
mostrarSlide(indiceSlideActual);

/* FORMULARIO WHATSAPP */

const formulario =
    document.getElementById("formularioContacto");

formulario.addEventListener("submit", (e) => {

    e.preventDefault();

    // NOMBRE DE LA CABAÑA
    const nombreCabana =
        document.querySelector(".tarjeta-reserva h2").textContent;

    // CAMPOS
    const nombre =
        formulario.querySelector('input[type="text"]').value;

    const email =
        formulario.querySelector('input[type="email"]').value;

    const telefono =
        formulario.querySelector('.input-telefono input').value;

    const consulta =
        formulario.querySelector('textarea').value;

    // NÚMERO WHATSAPP
    const numeroWhatsapp = "5492945123456";

    // MENSAJE
    const mensaje = `
Hola, quiero consultar por ${nombreCabana}.

Nombre: ${nombre}
Email: ${email}
Teléfono: ${telefono}

Consulta:
${consulta}
    `;

    // URL
    const url =
        `https://wa.me/${numeroWhatsapp}?text=${encodeURIComponent(mensaje)}`;

    // ABRIR WHATSAPP
    window.open(url, "_blank");

});