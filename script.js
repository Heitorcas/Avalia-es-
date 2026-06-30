function avaliacoes(){
    let nome, resposta, resultado;
    nome=document.getElementById("nome1").value;
    resposta=document.getElementById("txtopcao").value;
    resultado=document.getElementById("resultado");
    if(nome=="" || resposta==""){
        resultado.innerHTML="Preenchao nome e selecione uma opção.";
        return;
    }

    switch(resposta){
        case "A":
            resultado.innerHTML = nome + ", sua avaliação foi: Excelente.";
            break;

        case "B":
            resultado.innerHTML = nome + ", sua avaliação foi: Bom.";
            break;

        case "C":
            resultado.innerHTML = nome + ", sua avaliação foi: Regular.";
            break;

        case "D":
            resultado.innerHTML = nome + ", sua avaliação foi: Insuficiente.";
            break;

        default:
            resultado.innerHTML = "Preencha o nome e selecione uma opção.";
    }

}