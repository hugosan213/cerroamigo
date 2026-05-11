function cargarSeccion(id, archivo, callback) {
    fetch(archivo)
        .then(res => res.text())
        .then(html => {
            document.getElementById(id).innerHTML = html;

            if (callback) callback();
        })
        .catch(err => console.error("Error cargando:", archivo, err));
}

/* =========================
   NAVBAR
========================= */
function cargarNavbar() {
  fetch("/html/navbar.html")
    .then(res => res.text())
    .then(html => {
      document.getElementById("navbar").innerHTML = html;
    })
    .catch(err => console.error("Error cargando navbar:", err));
}

document.addEventListener("DOMContentLoaded", cargarNavbar);
/* =========================
   HERO
========================= */
cargarSeccion("hero", "html/landing/hero.html");

/* =========================
   RESERVA
========================= */
cargarSeccion("reserva", "html/landing/reserva.html", () => {
    if (typeof initReserva === "function") {
        initReserva();
    }
});

/* =========================
   PARQUE
========================= */
cargarSeccion("nuestro_parque", "html/landing/nuestro_parque.html", () => {
    if (typeof initNuestroParque === "function") {
        initNuestroParque();
    }
});

/* =========================
   CABAÑAS (CORREGIDO)
========================= */
cargarSeccion("cabanas", "html/landing/nuestras_cabanas.html", () => {
    if (typeof renderCabanasLanding === "function") {
        renderCabanasLanding(3); // landing: solo 3
    }
});

/* =========================
   UBICACIÓN (FIX IMPORTANTE)
========================= */
cargarSeccion("ubicacion", "html/landing/ubicacion.html", () => {
    setTimeout(() => {
        if (typeof initUbicacion === "function") {
            initUbicacion();
        }
    }, 100);
});

/* =========================
   OPINIONES
========================= */
cargarSeccion("opinion", "html/landing/opinion.html", () => {
    if (typeof initOpinionesGoogle === "function") {
        initOpinionesGoogle();
    }
});

/* =========================
   CONTACTO
========================= */
cargarSeccion("contacto", "html/landing/contacto.html", () => {
    if (typeof animarContacto === "function") {
        animarContacto();
    }
});

/* =========================
   FOOTER GLOBAL
========================= */
cargarSeccion("footer", "html/footer.html");
