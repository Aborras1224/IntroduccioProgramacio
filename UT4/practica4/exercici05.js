const prompt = require('prompt-sync')();

let nota = Number(prompt("Introdueix una nota (-1 per acabar):"));

let quantitat = 0;
let suma = 0;

while (nota !== -1) {
    suma += nota;
    quantitat++;

    nota = Number(prompt("Introdueix una nota (-1 per acabar):"));
}

if (quantitat > 0) {
    let mitjana = suma / quantitat;

    console.log("Nombre de notes: " + quantitat);
    console.log("Suma total: " + suma);
    console.log("Mitjana: " + mitjana);
} else {
    console.log("No s'ha introduït cap nota: no es pot calcular la mitjana.");
}
