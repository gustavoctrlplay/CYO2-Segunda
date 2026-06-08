const classe = document.getElementById("classe")
const imagem = document.getElementById("img")

function trocarImagem() {
    switch (classe.value.toLowerCase()) { 
        case 'trojan':
            imagem.src = './personagens/trojan.png';
            break;
        case 'iloveyou':
            imagem.src = './personagens/iloveyou.png';
            break;
        case 'bubbleboy':
            imagem.src = './personagens/boy.png';
            break;
        default:
            imagem.src = './personagens/iloveyou.png';
    }
}
 
classe.addEventListener("input", trocarImagem);