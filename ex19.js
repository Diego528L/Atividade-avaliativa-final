const prompt = require('prompt-sync')({ sigint: true })
let valores = [10,5,8,12];
let soma = 0;

let i = 0;
while(i < 4){
    soma = soma + valores[i];
    i = i + 1;
}
let media = soma / 4;
let acima = [];
i = 0;
while(i < 4){
    if(valores[i] > media){
        acima.push(valores[i]);
    }
    i = i + 1;
}
console. log("media: " + media);
console.log("acima da media: " + acima);

