function calcularPrecioConDescuento(
    precio: number,
    porcentajeDescuento: number = 10
): number {
    let descuento: number = precio * (porcentajeDescuento / 100);
    return precio - descuento;
}

let precioFinal1: number = calcularPrecioConDescuento(100);
let precioFinal2: number = calcularPrecioConDescuento(200, 20);

console.log("Precio con descuento del 10%: $" + precioFinal1.toFixed(2));
console.log("Precio con descuento del 20%: $" + precioFinal2.toFixed(2));