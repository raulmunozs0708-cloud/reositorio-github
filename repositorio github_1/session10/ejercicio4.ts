function crearSaludo(nombre: string): string {
    return `Hola ${nombre}, bienvenido a la Universidad de Oriente.`;
}

let saludo1: string = crearSaludo("Raúl");
let saludo2: string = crearSaludo("Pedro");

console.log(saludo1);
console.log(saludo2);