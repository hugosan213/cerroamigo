function cargarCarrusel(cabana) {

    const carrusel = document.getElementById("carrusel");
    const miniaturas = document.getElementById("miniaturas");

    carrusel.innerHTML = "";
    miniaturas.innerHTML = "";

    cabana.imagenes.forEach((img, i) => {

        const slide = document.createElement("img");
        slide.src = img;
        if (i === 0) slide.classList.add("activa");
        carrusel.appendChild(slide);

        const thumb = document.createElement("img");
        thumb.src = img;
        thumb.classList.add("miniatura");
        if (i === 0) thumb.classList.add("activa");

        thumb.onclick = () => mostrarSlide(i);

        miniaturas.appendChild(thumb);
    });
}

function mostrarSlide(i) {

    document.querySelectorAll(".slide-carrusel img")
        .forEach((img, index) => {
            img.classList.toggle("activa", index === i);
        });

    document.querySelectorAll(".miniatura")
        .forEach((img, index) => {
            img.classList.toggle("activa", index === i);
        });
}