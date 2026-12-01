function generarSaludo(nombre: string, apellido?: string): string {
    if (apellido !== undefined) {
        return `Bienvenido, ${nombre} ${apellido}.`;
    }

    return `Bienvenido, ${nombre}.`;
}

let saludo1: string = generarSaludo("Raúl", "Muñoz");
let saludo2: string = generarSaludo("Pedro");

console.log(saludo1);
console.log(saludo2);