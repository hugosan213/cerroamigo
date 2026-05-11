function cargarNavbar() {

    let rutaNavbar = "";

    if (window.location.pathname.includes("/html/cabanas/")) {
        rutaNavbar = "../navbar.html";
    } else {
        rutaNavbar = "html/navbar.html";
    }

    fetch(rutaNavbar)
        .then(res => res.text())
        .then(html => {

            document.getElementById("navbar").innerHTML = html;

        })
        .catch(err => console.error("Error navbar:", err));

}

document.addEventListener("DOMContentLoaded", cargarNavbar);