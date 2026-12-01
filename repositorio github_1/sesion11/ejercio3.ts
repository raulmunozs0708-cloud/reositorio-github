function registrarEstudiante(
    nombre: string,
    carrera: string = "Ingeniería en Desarrollo de Software"
): string {
    return `Estudiante: ${nombre} - Carrera: ${carrera}`;
}

let estudiante1: string = registrarEstudiante("Raúl");
let estudiante2: string = registrarEstudiante("María", "Ingeniería Industrial");

console.log(estudiante1);
console.log(estudiante2);