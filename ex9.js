const prompt = require('prompt-sync')({ sigint: true })
const materiais = [
    {produto: "lapis", preco: 2 },
    { produto: "mochila", preco: 80 },
    { produto: "caderno", preco: 15 },

];
const resultado = materiais.filter(p => p.preco <=20);
console.log(resultado)