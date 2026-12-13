const atracciones = [
    {
        "id": 1,
        "nombre": "Vértigo Solar",
        "tipo": "Intensa",
        "ilustracion": "vista-1"
    },
    {
        "id": 2,
        "nombre": "Noria del Cielo",
        "tipo": "Familiar",
        "ilustracion": "vista-2"
    },
    {
        "id": 3,
        "nombre": "Tobogán Tropical",
        "tipo": "Acuática",
        "ilustracion": "vista-3"
    },
    {
        "id": 4,
        "nombre": "Vuelo Estelar",
        "tipo": "Familiar",
        "ilustracion": "vista-4"
    },
    {
        "id": 5,
        "nombre": "La Gran Caída",
        "tipo": "Intensa",
        "ilustracion": "vista-5"
    },
    {
        "id": 6,
        "nombre": "Bahía Pirata",
        "tipo": "Acuática",
        "ilustracion": "vista-6"
    },
    {
        "id": 7,
        "nombre": "Circo de las Nubes",
        "tipo": "Infantil",
        "ilustracion": "vista-7"
    },
    {
        "id": 8,
        "nombre": "Trueno Rojo",
        "tipo": "Intensa",
        "ilustracion": "vista-8"
    },
    {
        "id": 9,
        "nombre": "Órbita Lunar",
        "tipo": "Familiar",
        "ilustracion": "vista-9"
    },
    {
        "id": 10,
        "nombre": "Las Velas del Sur",
        "tipo": "Familiar",
        "ilustracion": "vista-10"
    },
    {
        "id": 11,
        "nombre": "Espiral Marina",
        "tipo": "Acuática",
        "ilustracion": "vista-11"
    },
    {
        "id": 12,
        "nombre": "Sillas del Viento",
        "tipo": "Infantil",
        "ilustracion": "vista-12"
    },
    {
        "id": 13,
        "nombre": "Desafío Titán",
        "tipo": "Intensa",
        "ilustracion": "vista-13"
    },
    {
        "id": 14,
        "nombre": "Carpa Mágica",
        "tipo": "Infantil",
        "ilustracion": "vista-14"
    },
    {
        "id": 15,
        "nombre": "Expreso del Bosque",
        "tipo": "Familiar",
        "ilustracion": "vista-15"
    },
    {
        "id": 16,
        "nombre": "Marea Brava",
        "tipo": "Acuática",
        "ilustracion": "vista-16"
    },
    {
        "id": 17,
        "nombre": "Giro Polar",
        "tipo": "Infantil",
        "ilustracion": "vista-17"
    },
    {
        "id": 18,
        "nombre": "Huracán Dorado",
        "tipo": "Intensa",
        "ilustracion": "vista-18"
    },
    {
        "id": 19,
        "nombre": "Río Arcoíris",
        "tipo": "Acuática",
        "ilustracion": "vista-19"
    },
    {
        "id": 20,
        "nombre": "El Salto del Duende",
        "tipo": "Infantil",
        "ilustracion": "vista-20"
    },
    {
        "id": 21,
        "nombre": "Fiesta de Colores",
        "tipo": "Infantil",
        "ilustracion": "vista-21"
    },
    {
        "id": 22,
        "nombre": "Cometa Azul",
        "tipo": "Intensa",
        "ilustracion": "vista-22"
    },
    {
        "id": 23,
        "nombre": "La Isla del Tesoro",
        "tipo": "Infantil",
        "ilustracion": "vista-23"
    },
    {
        "id": 24,
        "nombre": "Mirador del Alba",
        "tipo": "Familiar",
        "ilustracion": "vista-24"
    },
    {
        "id": 25,
        "nombre": "Cascada Esmeralda",
        "tipo": "Acuática",
        "ilustracion": "vista-25"
    }
];

const clave = "novaqueue.reservas.v1";
const archivoLocal = location.protocol === "file:";

function leerReservas() {
    const guardadas = JSON.parse(localStorage.getItem(clave) || "[]");
    const ids = Array.isArray(guardadas) ? guardadas : [];

    // Los archivos locales pueden tener almacenamiento separado por página.
    if (archivoLocal && location.hash.startsWith("#reservas=")) {
        ids.unshift(...location.hash.slice(10).split(",").map(Number));
    }

    const reservas = [...new Set(ids)]
        .map(id => atracciones.find(item => item.id === id))
        .filter(Boolean);

    if (archivoLocal && location.hash.startsWith("#reservas=")) {
        localStorage.setItem(clave, JSON.stringify(reservas.map(item => item.id)));
    }
    return reservas;
}

function guardarReserva(id) {
    const ids = leerReservas().map(item => item.id);
    if (!ids.includes(id)) {
        ids.unshift(id);
        localStorage.setItem(clave, JSON.stringify(ids));
    }
}

function rutaLocal(pagina, reservas) {
    if (!archivoLocal || !reservas.length) return pagina;
    return pagina + "#reservas=" + reservas.map(item => item.id).join(",");
}
