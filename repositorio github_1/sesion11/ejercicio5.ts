function realizarBusqueda(
    textoBusqueda: string,
    maximoResultados: number = 5
): void {
    console.log(
        `Buscando: "${textoBusqueda}". Se pueden mostrar hasta ${maximoResultados} resultados.`
    );
}

realizarBusqueda("Programación");
realizarBusqueda("TypeScript", 10);