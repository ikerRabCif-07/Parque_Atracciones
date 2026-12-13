const lista = document.getElementById("reservas");
const estado = document.getElementById("estado");
const plantilla = document.getElementById("reserva");
const vacio = document.querySelector(".sin-reservas");

function mostrarReserva(reserva) {
    const tarjeta = plantilla.content.cloneNode(true);
    tarjeta.querySelector("h2").textContent = reserva.nombre;
    tarjeta.querySelector("p").textContent = reserva.tipo + " · " + reserva.reservasSimuladas + " personas delante";
    tarjeta.querySelector("strong").textContent = reserva.reservasSimuladas + 1;
    const boton = tarjeta.querySelector(".cancelar");
    boton.setAttribute("aria-label", "Cancelar reserva de " + reserva.nombre);
    boton.addEventListener("click", () => {
        if (!window.confirm("¿Cancelar tu reserva de " + reserva.nombre + "?")) return;
        try {
            cancelarReserva(reserva.id);
            cargarReservas();
        } catch {
            estado.hidden = false;
            estado.textContent = "No se pudo cancelar la reserva. Inténtalo de nuevo.";
        }
    });
    return tarjeta;
}

const aviso = document.getElementById("aviso");

function cargarReservas() {
    try {
        const reservas = leerReservas();
        lista.replaceChildren(...reservas.map(mostrarReserva));
        vacio.hidden = reservas.length > 0;
        aviso.hidden = !reservas.length;
        estado.hidden = true;
        document.querySelectorAll('a[href^="index.html"]').forEach(enlace => {
            enlace.href = rutaLocal("index.html", reservas);
        });
    } catch {
        vacio.hidden = true;
        aviso.hidden = true;
        lista.replaceChildren();
        estado.hidden = false;
        estado.textContent = "No se pudieron leer las reservas. Comprueba el almacenamiento del navegador.";
    }
}

window.addEventListener("pageshow", cargarReservas);
window.addEventListener("storage", cargarReservas);
