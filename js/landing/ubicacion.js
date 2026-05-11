
function initUbicacion() {

    const info = document.querySelector('.info-ubicacion');
    if (!info) return;

    const observer = new IntersectionObserver((entries, obs) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                obs.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.3
    });

    observer.observe(info);
}

document.addEventListener("DOMContentLoaded", initUbicacion);