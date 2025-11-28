let nomes = ["João", "Larissa", "Ana", "Carlos"];

const resultado = nomes.find(n => n === "Ana");

if (resultado) {
    console.log(resultado);
} else {
    console.log('Nome não encontrado');
}

