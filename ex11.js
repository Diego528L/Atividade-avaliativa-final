const prompt = require('prompt-sync')({ sigint: true });
let numeros = [4,9,2,7];
let posicao = -1;
let i = 0
while(i < 4){
    if(numeros[i] === 7){
        posicao = i;
 }
 i = i + 1
}
console.log(posicao);