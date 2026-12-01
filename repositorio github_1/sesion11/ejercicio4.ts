function calcularPrecioFinal(
    precioBase: number,
    porcentajeImpuesto?: number
): number {
    if (porcentajeImpuesto !== undefined) {
        let impuesto: number = precioBase * (porcentajeImpuesto / 100);
        return precioBase + impuesto;
    }

    return precioBase;
}

let precio1: number = calcularPrecioFinal(100);
let precio2: number = calcularPrecioFinal(250, 13);

console.log("Precio sin impuesto: $" + precio1.toFixed(2));
console.log("Precio con 13% de impuesto: $" + precio2.toFixed(2));