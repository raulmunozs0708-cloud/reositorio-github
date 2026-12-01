interface Producto {
    id: number;
    nombre: string;
    precio: number;
    stock: number;
    categoria: string;
}

interface ItemCarrito {
    productoId: number;
    cantidad: number;
}

let catalogo: Producto[] = [
    {
        id: 1,
        nombre: "Laptop",
        precio: 650.00,
        stock: 5,
        categoria: "Computación"
    },
    {
        id: 2,
        nombre: "Mouse",
        precio: 15.50,
        stock: 10,
        categoria: "Accesorios"
    },
    {
        id: 3,
        nombre: "Teclado",
        precio: 25.00,
        stock: 0,
        categoria: "Accesorios"
    }
];

// Agregar un producto mediante push()
catalogo.push({
    id: 4,
    nombre: "Monitor",
    precio: 180.00,
    stock: 7,
    categoria: "Computación"
});

// Obtener productos con existencias mediante filter()
let productosDisponibles: Producto[] = catalogo.filter(
    producto => producto.stock > 0
);

console.log("===== PRODUCTOS CON EXISTENCIAS =====");

productosDisponibles.forEach(producto => {
    console.log(
        `${producto.nombre} - Stock: ${producto.stock}`
    );
});

// Buscar producto por identificador mediante find()
function buscarProducto(productoId: number): Producto | undefined {
    return catalogo.find(producto => producto.id === productoId);
}

// Carrito de compras
let carrito: ItemCarrito[] = [
    {
        productoId: 1,
        cantidad: 2
    },
    {
        productoId: 2,
        cantidad: 3
    }
];

// Generar detalle mediante map()
let detallePedido = carrito.map(item => {
    let producto = buscarProducto(item.productoId);

    if (producto === undefined) {
        return {
            nombre: "Producto no encontrado",
            cantidad: item.cantidad,
            subtotal: 0
        };
    }

    return {
        nombre: producto.nombre,
        cantidad: item.cantidad,
        subtotal: producto.precio * item.cantidad
    };
});

// Calcular total mediante reduce()
let total: number = detallePedido.reduce(
    (suma, item) => suma + item.subtotal,
    0
);

// Descontar unidades mediante forEach()
carrito.forEach(item => {
    let producto = buscarProducto(item.productoId);

    if (producto !== undefined) {
        producto.stock -= item.cantidad;
    }
});

// Mostrar detalle
console.log("");
console.log("===== DETALLE DEL PEDIDO =====");

detallePedido.forEach(item => {
    console.log(
        `${item.nombre} - Cantidad: ${item.cantidad} - Subtotal: $${item.subtotal.toFixed(2)}`
    );
});

console.log("");
console.log(`Total de la compra: $${total.toFixed(2)}`);

console.log("");
console.log("===== EXISTENCIAS ACTUALIZADAS =====");

catalogo.forEach(producto => {
    console.log(
        `${producto.nombre}: ${producto.stock} unidades`
    );
});