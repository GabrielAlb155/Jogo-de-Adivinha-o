let numeroSecreto = Math.floor(Math.random() * 100) + 1;
let tentativasRestantes = 10;

document.getElementById("tentativas").innerHTML =
    "Tentativas restantes: " + tentativasRestantes;

function chutar() {
    let palpite = parseInt(document.getElementById("palpite").value);

    if (isNaN(palpite) || palpite < 1 || palpite > 100) {
        document.getElementById("mensagem").innerHTML =
            "Digite um número válido entre 1 e 100.";
        return;
    }

    tentativasRestantes--;

    if (palpite === numeroSecreto) {
        document.getElementById("mensagem").innerHTML =
            "Você acertou! O número secreto era " + numeroSecreto + ".";
        document.querySelector("button").disabled = true;
    } else if (tentativasRestantes === 0) {
        document.getElementById("mensagem").innerHTML =
            "Você perdeu! O número secreto era " + numeroSecreto + ".";
        document.querySelector("button").disabled = true;
    } else if (palpite < numeroSecreto) {
        document.getElementById("mensagem").innerHTML =
            "O número secreto é maior.";
    } else {
        document.getElementById("mensagem").innerHTML =
            "O número secreto é menor.";
    }

    document.getElementById("tentativas").innerHTML =
        "Tentativas restantes: " + tentativasRestantes;

    document.getElementById("palpite").value = "";
}