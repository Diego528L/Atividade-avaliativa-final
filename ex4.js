const prompt = require('prompt-sync')({ sigint: true })
let valor = [10,50,22,3,7];
let maior = valor [0];
let i = 1
while(i < 5 ){
    if(valor[i] > maior){
        maior = valor[i];
    }
    i = i + 1;
}
console.log(maior)
