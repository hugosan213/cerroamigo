document.addEventListener("DOMContentLoaded", () => {

    const id = Number(document.body.dataset.cabana);
    const cabana = cabanas[id];

    if (!cabana) return;

    // INFO
    document.getElementById("nombreCabana").textContent = cabana.nombre;

    document.getElementById("precioCabana").innerHTML =
        `$${cabana.precio.toLocaleString()} <span>/ noche</span>`;

    // CARRUSEL
    cargarCarrusel(cabana);

    // TARJETAS OTRAS CABAÑAS
    cargarOtrasCabanas(cabana);
});