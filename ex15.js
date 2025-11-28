const prompt = require('prompt-sync')({ sigint: true })
let animais = ["gato", "cachorro"];
let frases = [];
let i = 0;
while(i < 2){
    frases.push("Eu gosto de " + animais[i]);
    i = i + 1;
}
console.log(frases);