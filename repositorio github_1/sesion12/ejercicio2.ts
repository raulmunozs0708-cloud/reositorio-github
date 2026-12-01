function calcularPromedio(...notas: number[]): number {
    if (notas.length === 0) {
        return 0;
    }

    let suma: number = 0;

    for (let nota of notas) {
        suma += nota;
    }

    return suma / notas.length;
}

console.log(`Promedio de 3 notas: ${calcularPromedio(80, 90, 100).toFixed(2)}`);
console.log(`Promedio de 4 notas: ${calcularPromedio(70, 85, 90, 95).toFixed(2)}`);
console.log(`Promedio sin notas: ${calcularPromedio().toFixed(2)}`);