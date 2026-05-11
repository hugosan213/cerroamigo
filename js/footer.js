function cargarFooter(ruta) {
    fetch(ruta)
        .then(res => {
            if (!res.ok) throw new Error("No se pudo cargar el footer");
            return res.text();
        })
        .then(html => {
            document.getElementById("footer").innerHTML = html;
        })
        .catch(err => console.error("Error al cargar el footer:", err));
}