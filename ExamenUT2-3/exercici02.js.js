const prompt = require("prompt-sync")()

let client = prompt('client: ')
let hores = Number(prompt('Hores de mà d`obra: '))
let cost = Number(prompt('Cost de les peces (€): '))
let contracte = prompt('Te contracte de manteniment (si/no): ')
let urgent = prompt('Servei urgent? (si/no): ')


let nombre = "--- PRESSUPOST ---"
console.log(nombre)
console.log(client)
console.log(hores*35)
console.log(cost)
console.log(contracte)
console.log((hores*35)+(cost))
console.log(((hores*35)+(cost))/0.21)


