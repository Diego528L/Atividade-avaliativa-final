const prompt = require('prompt-sync')({ sigint: true })
let numeros = [5, 8, 11, 4, 3];
let soma = 0;
let i = 0;

while(i < 5){
    if(numeros[i] % 2 !== 0){
        soma = soma + numeros[i];
    }
    i = i + 1; 
}
console.log (soma);