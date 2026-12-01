function encontrarMayor(...valores: number[]): number {
    if (valores.length === 0) {
        return 0;
    }

    let mayor: number = valores[0];

    for (let valor of valores) {
        if (valor > mayor) {
            mayor = valor;
        }
    }

    return mayor;
}

console.log(`Mayor valor de las ventas: $${encontrarMayor(150, 250, 180)}`);
console.log(`Mayor valor de las ventas: $${encontrarMayor(500, 320, 750, 410)}`);
console.log(`Mayor valor sin ventas: $${encontrarMayor()}`);