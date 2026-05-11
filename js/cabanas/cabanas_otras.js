function cargarOtrasCabanas(cabana) {

    const cont = document.getElementById("otrasCabanas");
    if (!cont || !cabana?.otras) return;

    cont.innerHTML = "";

    cabana.otras.forEach(id => {

        const c = cabanas[id];
        if (!c) return;

        const card = document.createElement("article");
        card.className = "tarjeta-cabana";

        card.innerHTML = `
            <div class="imagen-tarjeta">
                <img src="${c.imagenes[0]}" alt="${c.nombre}">
            </div>

            <div class="contenido-tarjeta">
                <h4>${c.nombre}</h4>
                <p>${c.descripcion || ""}</p>

                <div class="pie-tarjeta">
                    <span>👥 ${c.capacidad || ""}</span>

                    <a class="btn-ver" href="cabana.html?id=${id}">
                        Ver más
                    </a>
                </div>
            </div>
        `;

        cont.appendChild(card);
    });
}