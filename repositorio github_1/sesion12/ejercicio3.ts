function registrarTelefonos(
    nombre: string,
    ...telefonos: string[]
): void {
    console.log(`Estudiante: ${nombre}`);

    for (let i = 0; i < telefonos.length; i++) {
        console.log(`Teléfono ${i + 1}: ${telefonos[i]}`);
    }

    console.log("");
}

registrarTelefonos("Raúl", "7777-1111");

registrarTelefonos("Pedro", "7777-2222", "7888-3333");

registrarTelefonos(
    "María",
    "7777-4444",
    "7888-5555",
    "7999-6666"
);