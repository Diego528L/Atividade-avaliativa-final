const prompt = require('prompt-sync')({ sigint: true })
const amigos = [
    { nome: "Ana", idade: 14 },
    { nome: "leo", idade: 18 },
    { nome: "Nina", idade: 13 },
    
];
const resultado = amigos.filter(i => i.idade >= 18);
console.log(resultado)