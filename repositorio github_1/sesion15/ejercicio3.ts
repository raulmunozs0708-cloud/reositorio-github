const producto = {
    nombre: "Cuaderno",
    precio: 2.50
};

function actualizarProducto(producto: {
    nombre: string;
    precio: number;
    disponible?: boolean;
}): void {
    producto.disponible = true;
}

console.log("Producto antes de actualizar:");
console.log(producto);

actualizarProducto(producto);

console.log("Producto después de actualizar:");
console.log(producto);

