//let titilo =  document.querySelector('h1');
//titilo.innerHTML = 'Jogo do Numero secreto';

//let paragrafo = document.querySelector('p');
//paragrafo.innerHTML = 'Escolha um numero entre 1 e 10';

let listaDeNumeros = [];
let numeroLimite = 10;
let numeroSecreto = gerarNumeroAleatorio()
let tentativas = 1;


function exibirTextoTela(tag, texto){
    let cammpo = document.querySelector(tag);
    cammpo.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.2});
}

function limparCampo(){
    chute = document.querySelector('input');
    chute.value = '';
}

function verificarChute(){
    let chute = document.querySelector('input').value;
    console.log(numeroSecreto);

    if(chute == numeroSecreto){
        exibirTextoTela('h1', 'Acertou!');
        let palavraTentativa = tentativas > 1 ? 'tentativas': 'tentativa';
        let mensagem = `Parabéns você descobriu o numero secreto com ${tentativas} ${palavraTentativa}`; 
        exibirTextoTela('p', mensagem);

        document.getElementById('reiniciar').removeAttribute('disabled');

    }else{
        if(chute > numeroSecreto){
            exibirTextoTela('p', 'O numero secreto é menor');
        }else{
            exibirTextoTela('p', 'O numero secreto é maior');
        }
        tentativas += 1;
        limparCampo();
    }
}

function gerarNumeroAleatorio(){
    let quantidadeDeElemntosNaLista = listaDeNumeros.length;

    if(quantidadeDeElemntosNaLista == numeroLimite){
        listaDeNumeros = []
    }

    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    if(listaDeNumeros.includes(numeroEscolhido)){
        return gerarNumeroAleatorio();
    }else{
        listaDeNumeros.push(numeroEscolhido);
        console.log(listaDeNumeros);
        return numeroEscolhido;
    }
}

function reiniciarJogo(){
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    exibirMensagemInicial();
     document.getElementById('reiniciar').setAttribute('disabled', true);
}

function exibirMensagemInicial(){
    exibirTextoTela('h1', 'Jogo do Numero secreto');
    exibirTextoTela('p', 'Escolha um numero entre 1 e 10');
}

exibirMensagemInicial();

