function conservarDatoAny(dato: any): any {
    return dato;
}

function conservarDatoGenerico<T>(dato: T): T {
    return dato;
}

// Pruebas utilizando any
let datoTextoAny = conservarDatoAny("Hola");
let datoNumeroAny = conservarDatoAny(100);
let datoBooleanoAny = conservarDatoAny(true);

// Pruebas utilizando genéricos
let datoTextoGenerico = conservarDatoGenerico("Hola");
let datoNumeroGenerico = conservarDatoGenerico(100);
let datoBooleanoGenerico = conservarDatoGenerico(true);

console.log(`Valor con any: ${datoTextoAny}`);
console.log(`Valor con any: ${datoNumeroAny}`);
console.log(`Valor con any: ${datoBooleanoAny}`);

console.log(`Valor genérico: ${datoTextoGenerico}`);
console.log(`Valor genérico: ${datoNumeroGenerico}`);
console.log(`Valor genérico: ${datoBooleanoGenerico}`);

/*
1. TypeScript conserva mejor la información del tipo
   cuando utilizamos la versión genérica.

2. Con any puede pasar inadvertido un error porque
   se permite realizar operaciones sin comprobar
   correctamente el tipo.

3. El genérico permite conservar el tipo original y
   proporciona mayor seguridad durante la compilación.

4. Sí, las dos funciones pueden devolver el mismo
   valor durante la ejecución.

5. La versión genérica es más segura porque TypeScript
   conoce el tipo de dato que recibe y puede detectar
   errores antes de ejecutar el programa.
*/

// Ejemplo de diferencia:

let texto: string = conservarDatoGenerico("Universidad");

// TypeScript sabe que texto es string.
// texto.toUpperCase() es una operación válida.
console.log(texto.toUpperCase());