function removeElemento(){
    document.getElementById("p1").remove();
}
function substituirElemento(elemento){
    let pai = document.getElementById("div1");
    let filho = document.getElementById("p1");
    let elementonovo = document.createElement("p");
    let rotulo = document.createTextNode("Este é novo");
    elementonovo.appendChild(rotulo);
    pai.replaceChild(elementonovo, filho);
}

var meuEvento = document.getElementById("meuEvento")
meuEvento.addEventListener("click", mensagem);
meuEvento.addEventListener("click", mensagem1);
meuEvento.addEventListener("mouseover", mensagem2);
meuEvento.addEventListener("mouseout", mensagem3);
function mensagem(){
    document.getElementById("mensagem").innerHTML += "Ola Pessoaç! <br>";
    
}
function mensagem1(){
    document.getElementById("mensagem").innerHTML += "Tchau Pessoal! <br>";
}
function mensagem2(){
    document.getElementById("mensagem").innerHTML += "Mouse sobre o Elemento! <br>";
    //alert("Mouse sobre o elemento");
}
function mensagem3(){
    document.getElementById("mensagem").innerHTML += "Tirou o mouse! <br>";
    //alert("Mouse fora do elemento")
}