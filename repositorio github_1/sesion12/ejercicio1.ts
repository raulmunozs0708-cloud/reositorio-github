function sumarCalificaciones(...calificaciones: number[]): number {
    let suma: number = 0;

    for (let calificacion of calificaciones) {
        suma += calificacion;
    }

    return suma;
}

console.log(`Suma de 2 calificaciones: ${sumarCalificaciones(80, 90)}`);
console.log(`Suma de 3 calificaciones: ${sumarCalificaciones(75, 85, 95)}`);
console.log(`Suma de 5 calificaciones: ${sumarCalificaciones(70, 80, 90, 85, 95)}`);