function formatearFecha(fechaISO) {
    const [anio, mes, dia] = fechaISO.split("-");
    return `${dia}/${mes}/${anio}`;
}

function initReserva() {
    const form = document.getElementById("formReserva");

    if (!form) return;

    const entradaInput = document.getElementById("entrada");
    const salidaInput = document.getElementById("salida");

    const salidaPicker = flatpickr(salidaInput, {
        dateFormat: "Y-m-d",
        altInput: true,
        altFormat: "d/m/Y",
        locale: flatpickr.l10ns.es,
        minDate: "today"
    });

    flatpickr(entradaInput, {
        dateFormat: "Y-m-d",
        altInput: true,
        altFormat: "d/m/Y",
        locale: flatpickr.l10ns.es,
        minDate: "today",
        onChange: function(_, dateStr) {
            salidaPicker.set("minDate", dateStr);
        }
    });

    form.addEventListener("submit", function(e) {
        e.preventDefault();

        const nombre = document.getElementById("nombre").value;
        const entrada = entradaInput.value;
        const salida = salidaInput.value;
        const adultos = document.getElementById("adultos").value;
        const cabania = parseInt(document.getElementById("cabaña").value);
        if (cabania > 3) {
            alert("Máximo 3 cabañas");
            return;
        }

        if (!nombre || !entrada || !salida) return;

        if (salida <= entrada) {
            alert("La salida debe ser posterior a la entrada");
            return;
        }

        const telefono = "5491167569395";

const mensaje = `⛰️ Hola! Me gustaría consultar disponibilidad en Cerro Amigo.

👤 Nombre: ${nombre}

🗓️ Fecha de entrada: ${formatearFecha(entrada)}
🗓️ Fecha de salida: ${formatearFecha(salida)}

👨‍🦱 Adultos: ${adultos}
🏠 Cabaña: ${cabania}

Muchas gracias 😊`;

        window.open(
            `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`,
            "_blank"
        );
    });
}