const celulas = document.querySelectorAll('.casa');
const btnreinicia = document.getElementById('reiniciar');
const pegaJogadorAtual = document.getElementById('jogadorAtual');
let terminado = false;
let turno = 9;
let jogadorAtual = 'X';


celulas.forEach(celula =>{
    celula.addEventListener('click', incrementaCasa);    
})

btnreinicia.addEventListener('click', reiniciaJogo);

function incrementaCasa(e){
    if(!terminado){
        verificaCasaVazia(e);
        const celula = e.target;
        if(celula.textContent === ''){
            celula.textContent = jogadorAtual;
            turno--;
            celula.classList.add(jogadorAtual === 'X' ? 'x' : 'o');            
            verificaVencedor();
            if(!terminado){
                jogadorAtual = jogadorAtual === 'X' ? 'O' : 'X';
                verificaJogadorAtual();
            }            
        }        
    }
    
}

function verificaJogadorAtual(){
    if(jogadorAtual === 'X')
        pegaJogadorAtual.innerText = 'Vez do jogador X';
    else
        pegaJogadorAtual.innerText = 'Vez do jogador O';        
}

function verificaCasaVazia(e) {
    const celula = e.target;
    if(celula.textContent === ''){
        return true;
    }
    else{
        window.alert('Essa casa já foi preenchida!');
        turno++;
        return false;        
    }
}


function reiniciaJogo() {
    celulas.forEach(celula => {
        celula.textContent = '';
        celula.classList.remove('x', 'o', 'vencedor');
    });
    jogadorAtual = 'X';
    pegaJogadorAtual.innerText = 'Vez do jogador X';
    terminado = false;
}

function verificaVencedor() {
    const combinacoesVencedoras = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];

    combinacoesVencedoras.forEach(combinacao => {
        if(celulas[combinacao[0]].textContent === jogadorAtual &&
           celulas[combinacao[1]].textContent === jogadorAtual &&
           celulas[combinacao[2]].textContent === jogadorAtual) {
            window.alert(`Jogador ${jogadorAtual} venceu!`);
            pegaJogadorAtual.innerText = `Jogador ${jogadorAtual} venceu!`;
            
            celulas[combinacao[0]].classList.add('vencedor');
            celulas[combinacao[1]].classList.add('vencedor');
            celulas[combinacao[2]].classList.add('vencedor');

            terminado = true;
           }
        
        if(turno === 0 && !terminado){
            window.alert('Velha! Ninguém venceu.');
            pegaJogadorAtual.innerText = 'Velha! Ninguém venceu.';
            terminado = true;
        }

    });
}

