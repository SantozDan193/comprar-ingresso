function comprar() {
    let tipoIngresso = document.getElementById('tipo-ingresso');
    let quantidadeComprada = parseInt(document.getElementById('qtd').value);

    if (tipoIngresso.value == 'pista') {
        comprarPista(quantidadeComprada);
    } else if (tipoIngresso.value == 'superior') {
        comprarSuperior(quantidadeComprada);
    } else {
        comprarInferior(quantidadeComprada);
    }
}

function comprarPista(quantidadeComprada) {
    let qtdPista = parseInt(document.getElementById('qtd-pista').textContent);
    if (quantidadeComprada > qtdPista) {
        alert('Quantidade indisponível.');
    } else {
        qtdPista = qtdPista - quantidadeComprada;
        document.getElementById('qtd-Pista').textContent = qtdPista;
        alert('Compra realizada');
    }
}

function comprarSuperior(quantidadeComprada) {
    let qtdSuperior = parseInt(document.getElementById('qtd-superior').textContent);
    if (quantidadeComprada > qtdSuperior) {
        alert('Quantidade indisponível.');
    } else {
        qtdSuperior = qtdSuperior - quantidadeComprada;
        document.getElementById('qtd-superior').textContent = qtdSuperior;
        alert('Compra realizada');
    }
}

function comprarInferior(quantidadeComprada) {
    let qtdInferior = parseInt(document.getElementById('qtd-inferior').textContent);
    if (quantidadeComprada > qtdInferior) {
        alert('Quantidade indisponível.');
    } else {
        qtdInferior = qtdInferior - quantidadeComprada;
        document.getElementById('qtd-inferior').textContent = qtdInferior;
        alert('Compra realizada');
    }
}