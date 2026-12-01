const producto = {
    nombre: "Cuaderno",
    precio: 2.5
};

function actualizarProducto(producto: {
    nombre: string;
    precio: number;
    disponible?: boolean;
}): void {
    console.log("Producto antes de actualizar:");
    console.log(producto);

    producto.disponible = true;

    console.log("Producto después de actualizar:");
    console.log(producto);
}

actualizarProducto(producto);