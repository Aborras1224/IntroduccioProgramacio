const prompt =require("prompt-sync")()

let equip = (prompt('nombre de tu equipo: '))
let RAM = Number(prompt('memoria RAM en (GB):'))
let capacitat = Number(prompt('Capacidad del disc (GB):'))
let any = Number(prompt('Any de compra:'))
let garantia = Boolean(prompt('Esta en garantia? (si/no):'))

let nom = "===== NetLlevant Inventari ====="
console.log(nom)
let a = "mobre"
console.log(equip)
console.log(RAM*1024)
console.log(capacitat/1024)
console.log(2026-any)
console.log(Boolean(garantia))

let tipus = "--- TIPUS DE DADES ---"
console.log(tipus)
console.log(typeof(equip))
console.log(typeof(RAM))
console.log(typeof(capacitat))
console.log(typeof(any))
console.log(typeof(garantia))
let adrecaIP = "la Adreca IP es l'identificador de cada dispositiu(el DNI dels dispositius)"
console.log(adrecaIP)
