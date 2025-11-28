const prompt = require('prompt-sync')({ sigint: true })
let notas = [8,6,7];
let soma = 0;
 
let i = 0;
while(i < 3 ){
    soma = soma + notas[i];
    i = i +1
}
let media = soma / 3;
if (media >= 6){
    console.log("Aprovado");
}
else{ 
    console.log("Reprovado")
}