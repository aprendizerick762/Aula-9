//obter as referencias dos botoes
let botao_aluno = document.getElementById("botao_aluno");
let botao_professor = document.getElementById("botao_professor");

// Obtem as referencias das divs
let conteudo_aluno = document.getElementById("conteudo_aluno");
let conteudo_professor = document.getElementById("conteudo_professor");

//Inicializa a tela com as divs ocultas
conteudo_aluno.style.display="none";
conteudo_professor.style.display="none";

botao_aluno.addEventListener("click", mostrarAluno);
botao_professor.addEventListener("click", mostrarProfessor);

function mostrarAluno(){
    conteudo_aluno.style.display="";
    conteudo_professor.style.display="none";
}
function mostrarProfessor(){
    conteudo_aluno.style.display="none";
    conteudo_professor.style.display="";
}