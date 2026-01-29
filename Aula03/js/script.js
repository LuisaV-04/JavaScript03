function verificar() {
    const valor = document.getElementById('ternario').value;
    (valor === "1") ? alert("o número digitado é 1") : alert("número igual a 2");
}

function conferir() {
    const valor = document.getElementById('ternario2').value;
    if (valor === "1") {
        alert("o número digitado é 1"); 

    } else 
        alert("número igual a 2");
}

function pesquisar() {
    const nome = document.getElementById('nome').value;
    const img = document.getElementById('imagem');

    if(nome === "digimon" || nome == "Digimon") {
        img.setAttribute('src', 'img/digimon.png')
    } 
    else if(nome === "dragon ball" || nome === "Dragon Ball" || nome === "Deagon ball") {
        img.setAttribute('src', 'img/image.png')
    }
    else if (nome === "google" || nome === "Google"){
        window.location.href = "https://www.google.com.br"
    }
    else {
        img.setAttribute('src', 'img/duvida.png')
    }
}