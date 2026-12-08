const prompt = require('prompt-sync')();

let numero = Number(prompt("Introdueix un número:"));

let suma = 0;
let i = 1;

while (i <= numero) {
    suma += i;
    i++;
}

console.log("La suma dels números de l'1 al " + numero + " és: " + suma);
