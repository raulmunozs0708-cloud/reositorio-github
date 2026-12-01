function sumarArreglo(numeros: number[]): number {
    let suma: number = 0;

    for (let numero of numeros) {
        suma += numero;
    }

    return suma;
}

function sumarConRest(...numeros: number[]): number {
    let suma: number = 0;

    for (let numero of numeros) {
        suma += numero;
    }

    return suma;
}

// La primera función recibe un arreglo completo,
// por eso se utilizan corchetes [] para crear el arreglo.
let numeros: number[] = [10, 20, 30, 40];

let resultadoArreglo: number = sumarArreglo(numeros);

// La segunda función utiliza un parámetro rest,
// por eso los números se pueden enviar separados por comas.
let resultadoRest: number = sumarConRest(10, 20, 30, 40);

console.log(`Suma utilizando un arreglo: ${resultadoArreglo}`);
console.log(`Suma utilizando parámetros rest: ${resultadoRest}`);

// El operador de propagación (...) permite tomar un arreglo
// existente y enviar sus elementos como argumentos separados
// a una función que utiliza rest.
let resultadoSpread: number = sumarConRest(...numeros);

console.log(`Suma utilizando spread: ${resultadoSpread}`);