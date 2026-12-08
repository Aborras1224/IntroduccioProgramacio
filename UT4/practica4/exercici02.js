const prompt = require('prompt-sync')();

let numero = parseInt(prompt("Introduce un número entero positivo:"));

for (let i = 1; i <= 10; i++) {
    console.log(numero * i);
}
