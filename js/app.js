let listaDeNomes = [];

function adicionar(){
    let nome = document.getElementById('nome-amigo').value;
    nome = nome.toUpperCase();

    if(nome == ''){
        alert('Infome o nome do amigo!');
        return;
    }else if (listaDeNomes.includes(nome)){
        alert(nome + ' já foi adicionado na lista, digite outro nome!');
        return;
    }

    listaDeNomes.push(nome);
    document.getElementById('lista-amigos').innerHTML += ` ${nome} <br>`;
    document.getElementById('nome-amigo').value = '';

}

function sortear(){
    let sorteio = document.getElementById('lista-sorteio');
    sorteio.innerHTML = '';
    if (listaDeNomes.length < 4){
        alert('Precisa de no mínimo 4 pessoas para realizar o sorteio!');
        return;
    }
    embaralhar(listaDeNomes);
    for(let i = 0; i < listaDeNomes.length; i++ ) {
        if(i + 1 == listaDeNomes.length){
            sorteio.innerHTML += listaDeNomes[i] + ' --> ' + listaDeNomes[0] + '<br>';
        } else{
            sorteio.innerHTML += listaDeNomes[i] + ' --> ' + listaDeNomes[i + 1] + '<br>';
        }    
    }
}

function reiniciar(){
    listaDeNomes = [];
    document.getElementById('lista-amigos').innerHTML = '';
    document.getElementById('lista-sorteio').innerHTML = '';
}

function embaralhar(lista) {
    for (let indice = lista.length; indice; indice--) {
        const indiceAleatorio = Math.floor(Math.random() * indice);
        [lista[indice - 1], lista[indiceAleatorio]] = [lista[indiceAleatorio], lista[indice - 1]];
    }
}
