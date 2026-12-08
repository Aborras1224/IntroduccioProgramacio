const prompt = require('prompt-sync')();

const CONTRASENYA = "LLEVANT";

let intents = 0;
let correcte = false;

while (intents < 5) {

    intents++;

    console.log("Intent " + intents + " de 5");

    let contrasenya = prompt("Introdueix la contrasenya:");

    if (contrasenya === CONTRASENYA) {
        console.log("Accés autoritzat!");
        correcte = true;
        break;
    } else {
        console.log("Contrasenya incorrecta.");
    }
}

if (correcte === false) {
    console.log("Accés bloquejat!");
}
