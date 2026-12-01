function identidad<T>(dato: T): T {
    return dato;
}

let nombre: string = identidad<string>("Raúl");
let carnet: number = identidad<number>(2026001);
let solvente: boolean = identidad<boolean>(true);

let nombreInferido = identidad("Pedro");
let numeroInferido = identidad(2026123);
let estadoInferido = identidad(false);

console.log(`Nombre explícito: ${nombre}`);
console.log(`Carnet explícito: ${carnet}`);
console.log(`Estado de solvencia explícito: ${solvente}`);

console.log(`Nombre inferido: ${nombreInferido}`);
console.log(`Número inferido: ${numeroInferido}`);
console.log(`Estado inferido: ${estadoInferido}`);