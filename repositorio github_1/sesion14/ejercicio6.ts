// DOCUMENTACIÓN SOBRE any Y TIPOS GENÉRICOS

/*
El tipo any permite recibir prácticamente cualquier tipo
de dato, pero reduce la seguridad de tipos de TypeScript.

Cuando utilizamos any, TypeScript deja de comprobar muchas
operaciones y puede permitir errores que solamente se
descubrirán cuando el programa se ejecute.

Por ejemplo:

let dato: any = "Hola";
dato = 100;

dato.toUpperCase();

Con any, TypeScript puede permitir esta operación aunque
el valor actual sea un número.


En cambio, utilizando un tipo genérico:

function procesarDato<T>(dato: T): T {
    return dato;
}

TypeScript conserva el tipo original del dato.

Si enviamos un string:

let texto = procesarDato("Hola");

TypeScript sabe que texto es string.

Si enviamos un number:

let numero = procesarDato(100);

TypeScript sabe que numero es number.


VENTAJAS DE LOS GENÉRICOS:

1. Conservan la información del tipo de dato.
2. Detectan errores durante la compilación.
3. Proporcionan mejor autocompletado en el editor.
4. Permiten reutilizar una función con diferentes tipos.
5. Evitan utilizar any innecesariamente.


CONCLUSIÓN:

Aunque any permite escribir menos código, reduce la
seguridad del programa porque oculta información sobre
los tipos y puede permitir errores.

Los tipos genéricos con <T> permiten reutilizar las
funciones manteniendo la información de los tipos.
Por esta razón, los genéricos son una alternativa
más segura que utilizar any.
*/

function procesarDatoGenerico<T>(dato: T): T {
    return dato;
}

let texto: string = procesarDatoGenerico("UNIVO");
let numero: number = procesarDatoGenerico(2026);
let estado: boolean = procesarDatoGenerico(true);

console.log(`Texto: ${texto}`);
console.log(`Número: ${numero}`);
console.log(`Estado: ${estado}`);