const prompt = require('prompt-sync')({ sigint: true });
let valores =[5,12,3,18,7];
let cont = 0;

let i = 0 ;
while(i < 5 ){
    if(valores[i] > 10){
        cont = cont + 1;
    }
    i = i + 1;
}
console.log(cont);