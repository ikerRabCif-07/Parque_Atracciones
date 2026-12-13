const lista = document.querySelector(".lista");
const plantilla = document.getElementById("tarjeta");
const estado = document.getElementById("estado");
const tipos = ["Intensa", "Familiar", "Acuática", "Infantil"];

function crearTarjeta(atraccion) {
    const tarjeta = plantilla.content.firstElementChild.cloneNode(true);
    const tipo = tarjeta.querySelector(".tipo");
    const imagen = document.getElementById(atraccion.ilustracion);

    tarjeta.dataset.id = atraccion.id;
    if (imagen) {
        tarjeta.prepend(imagen.content.cloneNode(true));
    } else {
        tarjeta.prepend(document.createElement("div"));
    }
    tarjeta.querySelector("h3").textContent = atraccion.nombre;
    tipo.textContent = atraccion.tipo;
    tipo.classList.add("t" + tipos.indexOf(atraccion.tipo));
    const boton = tarjeta.querySelector("button");

    const reservada = misReservas.has(atraccion.id);
    tarjeta.querySelector(".cola").textContent = reservada
        ? "Tu turno: " + (atraccion.reservasSimuladas + 1)
        : atraccion.reservasSimuladas + " personas en cola";
    if (reservada) boton.textContent = "Ver reserva";
    boton.setAttribute("aria-label", (reservada ? "Ver reserva de " : "Reservar ") + atraccion.nombre);
    boton.addEventListener("click", () => abrirReservas(reservada ? null : atraccion.id));
    return tarjeta;
}

const misReservas = new Set();

function abrirReservas(id) {
    try {
        if (id) guardarReserva(id);
        location.assign(rutaLocal("reservas.html", leerReservas()));
    } catch {
        estado.hidden = false;
        estado.textContent = "Activa el almacenamiento del navegador para usar las reservas.";
        estado.scrollIntoView({ block: "center" });
    }
}

function cargarAtracciones() {
    misReservas.clear();
    try {
        leerReservas().forEach(item => misReservas.add(item.id));
        estado.hidden = true;
    } catch {
        estado.hidden = false;
        estado.textContent = "El almacenamiento est\u00e1 bloqueado. Solo puedes consultar el cat\u00e1logo.";
    }
    lista.replaceChildren(...atracciones.map(crearTarjeta));
    document.getElementById("total").textContent = atracciones.length;
}

document.getElementById("mis-reservas").addEventListener("click", () => abrirReservas());
window.addEventListener("pageshow", cargarAtracciones);
window.addEventListener("storage", cargarAtracciones);
