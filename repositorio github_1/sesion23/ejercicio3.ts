interface Taller {
    id: number;
    nombre: string;
    costo: number;
    cuposDisponibles: number;
}

interface Inscripcion {
    tallerId: number;
    cantidadParticipantes: number;
}

let talleres: Taller[] = [
    {
        id: 1,
        nombre: "Programación Web",
        costo: 50.00,
        cuposDisponibles: 10
    },
    {
        id: 2,
        nombre: "Base de Datos",
        costo: 40.00,
        cuposDisponibles: 8
    },
    {
        id: 3,
        nombre: "Diseño Gráfico",
        costo: 35.00,
        cuposDisponibles: 0
    },
    {
        id: 4,
        nombre: "Redes",
        costo: 45.00,
        cuposDisponibles: 5
    }
];

// Agregar un nuevo taller mediante push()
talleres.push({
    id: 5,
    nombre: "Ciberseguridad",
    costo: 60.00,
    cuposDisponibles: 6
});

// Obtener talleres con cupos mediante filter()
let talleresDisponibles: Taller[] = talleres.filter(
    taller => taller.cuposDisponibles > 0
);

console.log("===== TALLERES CON CUPOS DISPONIBLES =====");

talleresDisponibles.forEach(taller => {
    console.log(
        `${taller.nombre} - Cupos disponibles: ${taller.cuposDisponibles}`
    );
});

// Buscar taller mediante find()
function buscarTaller(tallerId: number): Taller | undefined {
    return talleres.find(taller => taller.id === tallerId);
}

// Inscripciones
let inscripciones: Inscripcion[] = [
    {
        tallerId: 1,
        cantidadParticipantes: 3
    },
    {
        tallerId: 2,
        cantidadParticipantes: 2
    }
];

// Generar resumen mediante map()
let resumenInscripciones = inscripciones.map(inscripcion => {
    let taller = buscarTaller(inscripcion.tallerId);

    if (taller === undefined) {
        return {
            nombre: "Taller no encontrado",
            cantidad: inscripcion.cantidadParticipantes,
            subtotal: 0
        };
    }

    return {
        nombre: taller.nombre,
        cantidad: inscripcion.cantidadParticipantes,
        subtotal: taller.costo * inscripcion.cantidadParticipantes
    };
});

// Calcular total mediante reduce()
let total: number = resumenInscripciones.reduce(
    (suma, inscripcion) => suma + inscripcion.subtotal,
    0
);

// Actualizar cupos mediante forEach()
inscripciones.forEach(inscripcion => {
    let taller = buscarTaller(inscripcion.tallerId);

    if (taller !== undefined) {
        taller.cuposDisponibles -= inscripcion.cantidadParticipantes;
    }
});

// Mostrar resumen
console.log("");
console.log("===== RESUMEN DE INSCRIPCIONES =====");

resumenInscripciones.forEach(inscripcion => {
    console.log(
        `${inscripcion.nombre} - Participantes: ${inscripcion.cantidad} - Subtotal: $${inscripcion.subtotal.toFixed(2)}`
    );
});

console.log("");
console.log(`Total a pagar: $${total.toFixed(2)}`);

console.log("");
console.log("===== CUPOS RESTANTES =====");

talleres.forEach(taller => {
    console.log(
        `${taller.nombre}: ${taller.cuposDisponibles} cupos`
    );
});