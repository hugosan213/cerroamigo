const imagenesParque = [
    "assets/nuestro_parque/parque0.jpg",
    "assets/nuestro_parque/parque1.jpg",
    "assets/nuestro_parque/parque2.jpg",
    "assets/nuestro_parque/parque3.jpg",
    "assets/nuestro_parque/parque4.jpg",
    "assets/nuestro_parque/parque5.jpg",
    "assets/nuestro_parque/parque6.jpg",
    "assets/nuestro_parque/parque7.jpg",
    "assets/nuestro_parque/parque8.jpg",
    "assets/nuestro_parque/parque9.jpg"
];

/* =========================
   SELECTOR CORTO
========================= */
const $ = (s) => document.querySelector(s);

/* =========================
   CONTENEDOR
========================= */
function listaParque() {
    return document.getElementById("listaParque");
}

/* =========================
   CONSTRUIR CARRUSEL
========================= */
function construirCarrusel() {

    const contenedor = listaParque();

    if (!contenedor) return;

    contenedor.innerHTML = "";

    imagenesParque.forEach((src, i) => {

        const li = document.createElement("li");

        const img = document.createElement("img");

        img.src = src;

        img.alt = "Nuestro Parque " + (i + 1);

        li.appendChild(img);

        contenedor.appendChild(li);

    });

}

/* =========================
   MOVER CARRUSEL
========================= */
function moverCarrusel(direccion) {

    const contenedor = listaParque();

    if (!contenedor) return;

    if (direccion === "siguiente") {

        contenedor.appendChild(
            contenedor.firstElementChild
        );

    } else {

        contenedor.insertBefore(
            contenedor.lastElementChild,
            contenedor.firstElementChild
        );

    }

    actualizarClases();

}

/* =========================
   CLASES VISUALES
========================= */
function actualizarClases() {

    const items = document.querySelectorAll("#listaParque li");

    if (!items.length) return;

    /* LIMPIAR */
    items.forEach(item => {
        item.className = "";
    });

    /* POSICIONES */
    items.forEach((item, i) => {

        if (i === 0) {

            item.classList.add("oculto");

        }

        else if (i === 1) {

            item.classList.add("anterior");

        }

        else if (i === 2) {

            item.classList.add("activo");

        }

        else if (i === 3) {

            item.classList.add("siguiente");

        }

        else {

            item.classList.add("siguiente-nuevo");

        }

    });

}

/* =========================
   INIT
========================= */
function initNuestroParque() {

    const contenedor = listaParque();

    if (!contenedor) {

        setTimeout(initNuestroParque, 200);

        return;

    }

    construirCarrusel();

    actualizarClases();

    /* CLICK */
    contenedor.onclick = (e) => {

        const item = e.target.closest("li");

        if (!item) return;

        if (item.classList.contains("siguiente")) {

            moverCarrusel("siguiente");

        }

        if (item.classList.contains("anterior")) {

            moverCarrusel("anterior");

        }

    };

    /* AUTO */
    let auto = setInterval(() => {

        moverCarrusel("siguiente");

    }, 4000);

    /* PAUSA HOVER */
    const wrapper = document.querySelector(".nuestro_parque");

    if (wrapper) {

        wrapper.onmouseenter = () => clearInterval(auto);

        wrapper.onmouseleave = () => {

            auto = setInterval(() => {

                moverCarrusel("siguiente");

            }, 4000);

        };

    }

}

/* =========================
   AUTO INICIO
========================= */
document.addEventListener(
    "DOMContentLoaded",
    initNuestroParque
);