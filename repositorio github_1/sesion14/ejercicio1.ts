function obtenerPrimerElemento<T>(elementos: T[]): T {
    return elementos[0];
}

let nombres: string[] = ["Carlos", "María", "Pedro"];
let tickets: number[] = [101, 102, 103];

let primerNombre: string = obtenerPrimerElemento(nombres);
let primerTicket: number = obtenerPrimerElemento(tickets);

console.log(`Primer nombre de la lista: ${primerNombre}`);
console.log(`Primer ticket de la lista: ${primerTicket}`);