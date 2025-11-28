const prompt = require('prompt-sync')({ sigint: true })
let numeros =[1,2,3,4,5,6,];
let pares = [];
let i = 0;
while(i < 6 ){
    if(numeros[i] % 2 === 0){
        pares.push(numeros[i]);
    }
    i = i + 1;
}
console.log(pares)
