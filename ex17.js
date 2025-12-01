const prompt = require('prompt-sync')({ sigint: true })
let numero = [1, 2, 3, 4, 5];
let invertido = [];
let i = 4;
while(i >= 0){
    invertido.push(numero[i]);
    i = i - 1;
}
console.log(invertido);