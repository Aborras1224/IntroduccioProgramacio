const prompt = require('prompt-sync')();

const CONTRASENYA = "SMX2026";

while (true) {
    let contrasenya = prompt("Introdueix la contrasenya:");

    if (contrasenya === CONTRASENYA) {
        console.log("Accés autoritzat!");
        break;
    } else {
        console.log("Contrasenya incorrecta.");
    }
}
