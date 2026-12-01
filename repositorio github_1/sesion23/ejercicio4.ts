interface Solicitud {
    id: number;
    nombreEstudiante: string;
    problemaReportado: string;
}

let solicitudes: Solicitud[] = [
    {
        id: 1,
        nombreEstudiante: "Ana López",
        problemaReportado: "No puede iniciar sesión"
    },
    {
        id: 2,
        nombreEstudiante: "Carlos Pérez",
        problemaReportado: "Problema con la impresora"
    },
    {
        id: 3,
        nombreEstudiante: "María García",
        problemaReportado: "No tiene conexión a Internet"
    },
    {
        id: 4,
        nombreEstudiante: "José Martínez",
        problemaReportado: "Problema con el correo"
    }
];

// Agregar solicitud al final mediante push()
solicitudes.push({
    id: 5,
    nombreEstudiante: "Pedro Hernández",
    problemaReportado: "Computadora lenta"
});

// Agregar solicitud urgente al inicio mediante unshift()
solicitudes.unshift({
    id: 6,
    nombreEstudiante: "Luis Ramírez",
    problemaReportado: "Servidor no responde"
});

console.log("===== SOLICITUDES INICIALES =====");
console.log(solicitudes);

// Atender la primera solicitud mediante shift()
let solicitudAtendida: Solicitud | undefined = solicitudes.shift();

if (solicitudAtendida !== undefined) {
    console.log(
        `Solicitud atendida: ${solicitudAtendida.nombreEstudiante}`
    );
}

// Retirar la última solicitud mediante pop()
let solicitudCancelada: Solicitud | undefined = solicitudes.pop();

if (solicitudCancelada !== undefined) {
    console.log(
        `Solicitud retirada: ${solicitudCancelada.nombreEstudiante}`
    );
}

// Insertar solicitud prioritaria en índice 1 sin eliminar
solicitudes.splice(1, 0, {
    id: 7,
    nombreEstudiante: "Sofía Torres",
    problemaReportado: "Equipo bloqueado - Prioridad"
});

// Retirar la solicitud del índice 3
let solicitudDerivada: Solicitud[] = solicitudes.splice(3, 1);

if (solicitudDerivada.length > 0) {
    console.log(
        `Solicitud derivada a otro técnico: ${solicitudDerivada[0].nombreEstudiante}`
    );
}

// Obtener las próximas dos solicitudes mediante slice()
let proximasSolicitudes: Solicitud[] = solicitudes.slice(0, 2);

console.log("");
console.log("===== PRÓXIMAS DOS SOLICITUDES =====");

proximasSolicitudes.forEach(solicitud => {
    console.log(
        `${solicitud.id} - ${solicitud.nombreEstudiante} - ${solicitud.problemaReportado}`
    );
});

console.log("");
console.log("===== FILA COMPLETA =====");

solicitudes.forEach(solicitud => {
    console.log(
        `${solicitud.id} - ${solicitud.nombreEstudiante} - ${solicitud.problemaReportado}`
    );
});

/*
Operaciones que modificaron el arreglo original:

push() -> agrega elementos al final.
unshift() -> agrega elementos al inicio.
shift() -> elimina el primer elemento.
pop() -> elimina el último elemento.
splice() -> puede agregar o eliminar elementos.

slice() no modifica el arreglo original.
Se utilizó para obtener una copia de las próximas dos solicitudes.
*/