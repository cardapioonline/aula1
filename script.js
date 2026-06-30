function verificarMaiorNumero(){

    let numero1 = 25;
    let numero2 = 40;

    if (numero1 > numero2){
        document.getElementById("resultado").innerHTML =
            `O maior número é ${numero1}`;
    }
    else if (numero2 > numero1){
        document.getElementById("resultado").innerHTML =
            `O maior número é ${numero2}`;
    }
    else {
        document.getElementById("resultado").innerHTML =
            "Os números são iguais";
    }

}