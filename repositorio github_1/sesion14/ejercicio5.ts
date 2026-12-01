function contarElementos<T>(elementos: T[]): string {
    return `Se procesaron ${elementos.length} elementos correctamente.`;
}

let codigosBarras: string[] = [
    "750123456",
    "750654321",
    "750987654"
];

let productos: string[] = [
    "Arroz",
    "Frijoles",
    "Azúcar",
    "Leche"
];

let existencias: boolean[] = [
    true,
    false,
    true,
    true,
    false
];

console.log(contarElementos(codigosBarras));
console.log(contarElementos(productos));
console.log(contarElementos(existencias));