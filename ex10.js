const prompt = require('prompt-sync')({ sigint: true });
let valores = [1, 2, 3, 4,];
let dobrados = valores.map((valores) => {
    return valores * 2;
});
console.log(dobrados);
console.log(valores)