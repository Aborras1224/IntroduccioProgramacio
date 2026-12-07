const prompt = require('prompt-sync')();

let num = Number(prompt("Introdueix un número: "));

for (let i = num; i >= 0; i--) {
    console.log(i);
}