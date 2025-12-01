const prompt = require('prompt-sync')({ sigint: true })
let numero = 5;

while(numero <= 10){
    let vez = 1;
    while(vez <= 10){
    console.log(numero + "x" + vez + "=" + (numero * vez));
    vez = vez + 1;

}
console.log("_____________");
numero = numero + 1;
}