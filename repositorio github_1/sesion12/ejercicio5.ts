function construirMensaje(...fragmentos: string[]): string {
    return fragmentos.join(" ");
}

let mensaje1: string = construirMensaje(
    "Bienvenido",
    "a",
    "la",
    "Universidad",
    "de",
    "Oriente"
);

let mensaje2: string = construirMensaje(
    "Su",
    "trámite",
    "ha",
    "sido",
    "procesado"
);

console.log(`Mensaje 1: ${mensaje1}`);
console.log(`Mensaje 2: ${mensaje2}`);