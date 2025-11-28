const frase = "A arara azul voa baixo.";

let contador = 0;
for (const letra of frase) {
    if (letra.toLowerCase() === 'a') {
        contador++;
    }
}

console.log(contador);
