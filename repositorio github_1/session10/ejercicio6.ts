function mostrarEncabezado(): void {
    console.log("====================================");
    console.log("       SISTEMA DE REGISTRO DE VENTAS");
    console.log("====================================");
}

function validarPrecio(precioIngresado: string): number {
    let precio: number = Number(precioIngresado);

    if (isNaN(precio) || precio < 0) {
        return 0;
    }

    return precio;
}

function clasificarCliente(tipoCliente: string): string {
    if (tipoCliente.toLowerCase() === "frecuente") {
        return "Cliente frecuente";
    } else {
        return "Cliente ocasional";
    }
}

function calcularTotalVenta(precio: number, cantidad: number): number {
    return precio * cantidad;
}

function mostrarResumen(
    nombreCliente: string,
    tipoCliente: string,
    precio: number,
    cantidad: number,
    total: number
): void {
    console.log("");
    console.log("===== RESUMEN DE LA VENTA =====");
    console.log("Cliente: " + nombreCliente);
    console.log("Tipo de cliente: " + tipoCliente);
    console.log("Precio del producto: $" + precio.toFixed(2));
    console.log("Cantidad: " + cantidad);
    console.log("Total de la venta: $" + total.toFixed(2));
    console.log("===============================");
}

mostrarEncabezado();

let nombreCliente: string = "Raúl";
let tipoClienteIngresado: string = "frecuente";
let precioIngresado: string = "25.50";
let cantidad: number = 3;

let precio: number = validarPrecio(precioIngresado);

let tipoCliente: string = clasificarCliente(tipoClienteIngresado);

let totalVenta: number = calcularTotalVenta(precio, cantidad);

mostrarResumen(
    nombreCliente,
    tipoCliente,
    precio,
    cantidad,
    totalVenta
);