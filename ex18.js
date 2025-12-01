const prompt = require('prompt-sync')({ sigint: true })
function verificar (senha){
    if(senha.length >= 6 ){
        console.log("senha fraca");
}else{
    console.log("senha ok");
}
}
verificar("abc123");
verificar("123");