
function crearTarjetaCabana(id) {

    const c = cabanas[id];

    const div = document.createElement("div");
    div.className = "tarjeta-cabana";

    div.innerHTML = `
        <div class="imagen-tarjeta">
            <img src="${c.imagen}" alt="${c.nombre}">
        </div>

        <div class="contenido-tarjeta">
            <h4>${c.nombre}</h4>
            <p>${c.descripcion}</p>

            <div class="pie-tarjeta">
                <span>👥 ${c.capacidad}</span>
                <a class="btn-ver" href="html/cabanas/cabana_${id}.html">Ver más</a>
            </div>
        </div>
    `;

    return div;
}

function renderCabanasLanding(limite = 3) {

    const contenedor = document.getElementById("cabanas-container");
    if (!contenedor) return;

    contenedor.innerHTML = "";

    const ids = Object.keys(cabanas).slice(0, limite);

    ids.forEach(id => {
        contenedor.appendChild(crearTarjetaCabana(id));
    });
}

document.addEventListener("DOMContentLoaded", () => {
    renderCabanasLanding(3);
});