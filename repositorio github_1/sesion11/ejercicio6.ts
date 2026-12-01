function registrarProducto(
    precio: number,
    descripcion?: string
): void {
    console.log(`${descripcion}: $${precio}`);
}

registrarProducto(25.50, "Cuaderno");
registrarProducto(10.00);