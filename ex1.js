const prompt = require('prompt-sync')({ sigint: true });
let numeros = [2,4,6,8];
let soma = 0;
let i = 0;
while (i < 4){
    soma = soma + numeros [i]
    i = i + 1
}
console.log(soma);

