function agregarEstudiante(presentes: string[]): void {
    presentes.push("Pedro");
}

const presentes: string[] = ["Ana", "Carlos", "Mario"];

console.log(`Cantidad de estudiantes antes: ${presentes.length}`);
console.log(`Estudiantes antes: ${presentes}`);

agregarEstudiante(presentes);

console.log(`Cantidad de estudiantes después: ${presentes.length}`);
console.log(`Estudiantes después: ${presentes}`);

/*
Predicción:
El arreglo tendrá cuatro elementos después de ejecutar
la función.

El resultado es diferente al ejercicio anterior porque
los arreglos se pueden modificar desde la función.
La función recibe una referencia al mismo arreglo.
Por eso, el elemento agregado permanece en el arreglo original.
*/