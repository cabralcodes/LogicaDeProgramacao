/**
 * @param {number[]} target
 * @param {number} n
 * @return {string[]}
 */

var buildArray = function(target, n) {
    let indice = 0;
    let operacoes = [];
    let numeroAtual = 1;

    while(indice < target.length){
        operacoes.push("Push");

        if(numeroAtual === target[indice]){
            indice++;
        }
        else{
            operacoes.push("Pop");
        }
        numeroAtual++;
    }
    return operacoes;
};
