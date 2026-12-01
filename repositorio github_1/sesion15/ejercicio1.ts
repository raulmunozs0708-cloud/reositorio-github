function duplicarPrecio(precio: number): void {
    precio = precio * 2;

    console.log(`Precio dentro de la función: $${precio}`);
}

let precioOriginal: number = 25.50;

console.log(`Precio antes de llamar a la función: $${precioOriginal}`);

duplicarPrecio(precioOriginal);

console.log(`Precio después de llamar a la función: $${precioOriginal}`);

/*
El precio original no cambia porque los números se pasan por valor.
La función recibe una copia del valor de precioOriginal.
Por eso, aunque el parámetro se multiplique por dos dentro
de la función, la variable original conserva su valor.
*/