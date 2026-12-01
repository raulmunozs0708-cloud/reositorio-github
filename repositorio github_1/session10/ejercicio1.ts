function calcularAreaRectangulo(largo: number, ancho: number): number {
    return largo * ancho;
}

let areaEspacio1: number = calcularAreaRectangulo(8, 5);
let areaEspacio2: number = calcularAreaRectangulo(12, 7);

console.log("Área del primer espacio: " + areaEspacio1 + " metros cuadrados.");
console.log("Área del segundo espacio: " + areaEspacio2 + " metros cuadrados.");