let botao = document.getElementById('botao')
botao.addEventListener('click', selecionar)

let enterword = document.getElementById('write')
let result = document.getElementById('result')

function selecionar() {

    let word = enterword.value.trim().toLowerCase()
    
    if (word === 'angola') {
        result.innerHTML=`Você é Angolano!`
    }
    else{
        result.innerHTML ="Você é estrangeiro!"
    }
}
/* Usar este código com o to Uppercase e toLowercase*/