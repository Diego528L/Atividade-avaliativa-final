const prompt = require('prompt-sync')({ sigint: true })
let notas = [9, 8, 6, 10];
let conceito = [];

let i = 0;
while (i < 4) {
    if (notas[i] >= 9) {
        conceito.push("A");
    } else if (notas[i] >= 7) {
        conceito.push("B");
    } else {
        conceito.push("C");
    }
    i = i + 1;
}

console.log(conceito);