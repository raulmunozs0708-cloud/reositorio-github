function invertirColeccion<T>(elementos: T[]): T[] {
    return [...elementos].reverse();
}

let identificadores: string[] = [
    "ENV001",
    "ENV002",
    "ENV003",
    "ENV004"
];

let montos: number[] = [
    25.50,
    80.00,
    45.75,
    120.00
];

let identificadoresInvertidos: string[] =
    invertirColeccion(identificadores);

let montosInvertidos: number[] =
    invertirColeccion(montos);

console.log(`Identificadores originales: ${identificadores}`);
console.log(`Identificadores invertidos: ${identificadoresInvertidos}`);

console.log(`Montos originales: ${montos}`);
console.log(`Montos invertidos: ${montosInvertidos}`);