const prompt = require('prompt-sync')({ sigint: true });
let nomes = ["João","Larissa","Ana","Carlos"];


const resultado = nomes.filter(n => n === "Ana");
console.log(resultado)

