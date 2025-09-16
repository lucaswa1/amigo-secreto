let amigos = [];

function adicionarAmigo(){
    let nome = document.querySelector('input').value;
    if (nome == ""){
        alert("Por favor, insira um nome");
    } else {
        amigos.push(nome);
        limparCampo();
    }
    atualizarListaAmigos();
}

function limparCampo(){
    nome = document.querySelector('input');
    nome.value = "";
}

function atualizarListaAmigos (){
    let lista = document.getElementById('listaAmigos');
    lista.innerHTML = "";
    let i = 0;
    while(i < amigos.length){
        lista.innerHTML += "<li>" + amigos[i] + "</li>";
        i++;
    }
}

function sortearAmigo(){
    if (amigos.length === 0) {
        alert("A lista está vazia! Adicione amigos antes de sortear.");
        return;
    }
    let resultado = document.getElementById('resultado');
    let i = parseInt((Math.random() * amigos.length));
    resultado.innerHTML = amigos[i];
}