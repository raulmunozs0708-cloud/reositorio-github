const esNumeroPar = (numero: number): boolean => {
    return numero % 2 === 0;
};

let numero1: number = 10;
let numero2: number = 7;
let numero3: number = 24;

console.log(`El número ${numero1} es ${esNumeroPar(numero1) ? "par" : "impar"}.`);
console.log(`El número ${numero2} es ${esNumeroPar(numero2) ? "par" : "impar"}.`);
console.log(`El número ${numero3} es ${esNumeroPar(numero3) ? "par" : "impar"}.`);