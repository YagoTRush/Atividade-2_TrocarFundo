let titulo = document.querySelector("h1")
let fundo = document.querySelector("body")
let click = false

function alterarFundo(){
    click = !click

    if(click === true){
        titulo.classList.add("titulo")
        fundo.classList.add("fundo")
    } else{
        titulo.classList.remove("titulo")
        fundo.classList.remove("fundo")
    }
}

const botao = document.querySelector("button")
botao.addEventListener("click", alterarFundo)