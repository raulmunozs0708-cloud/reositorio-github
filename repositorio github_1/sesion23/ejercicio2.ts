interface Paciente {
    identificador: number;
    nombre: string;
    motivoConsulta: string;
}

let pacientes: Paciente[] = [
    {
        identificador: 1,
        nombre: "Ana López",
        motivoConsulta: "Dolor de cabeza"
    },
    {
        identificador: 2,
        nombre: "Carlos Pérez",
        motivoConsulta: "Fiebre"
    },
    {
        identificador: 3,
        nombre: "María García",
        motivoConsulta: "Dolor de estómago"
    },
    {
        identificador: 4,
        nombre: "José Martínez",
        motivoConsulta: "Gripe"
    }
];

// Agregar paciente regular al final
pacientes.push({
    identificador: 5,
    nombre: "Pedro Hernández",
    motivoConsulta: "Dolor de garganta"
});

// Agregar paciente de emergencia al inicio
pacientes.unshift({
    identificador: 6,
    nombre: "Luis Ramírez",
    motivoConsulta: "Emergencia"
});

console.log("===== COLA INICIAL =====");
console.log(pacientes);

// Retirar al primero mediante shift()
let pacienteAtendido: Paciente | undefined = pacientes.shift();

if (pacienteAtendido !== undefined) {
    console.log(
        `Paciente llamado al consultorio: ${pacienteAtendido.nombre}`
    );
}

// Retirar al último mediante pop()
let pacienteCancelado: Paciente | undefined = pacientes.pop();

if (pacienteCancelado !== undefined) {
    console.log(
        `Turno cancelado: ${pacienteCancelado.nombre}`
    );
}

// Insertar paciente preferencial en índice 1
pacientes.splice(1, 0, {
    identificador: 7,
    nombre: "Sofía Torres",
    motivoConsulta: "Atención preferencial"
});

// Retirar paciente del índice 2
let pacienteDerivado: Paciente[] = pacientes.splice(2, 1);

if (pacienteDerivado.length > 0) {
    console.log(
        `Paciente derivado a otro centro: ${pacienteDerivado[0].nombre}`
    );
}

// Obtener los próximos dos pacientes mediante slice()
let proximosPacientes: Paciente[] = pacientes.slice(0, 2);

console.log("");
console.log("===== PRÓXIMOS DOS PACIENTES =====");

proximosPacientes.forEach(paciente => {
    console.log(
        `${paciente.identificador} - ${paciente.nombre} - ${paciente.motivoConsulta}`
    );
});

console.log("");
console.log("===== COLA COMPLETA =====");

pacientes.forEach(paciente => {
    console.log(
        `${paciente.identificador} - ${paciente.nombre} - ${paciente.motivoConsulta}`
    );
});

console.log("");
console.log("La función slice() crea una copia y no modifica la cola original.");