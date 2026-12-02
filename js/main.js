function confirmarExc(event) {
    const confirmacao = confirm("Tem certeza de que deseja apagar este cadastro?");
    if (!confirmacao) {
        event.preventDefault(); 
        return false;
    }
    alert("Registro apagado com sucesso!");
        return true;
}

function confirmarSaida(event) {
    const confirmacao = confirm("Tem certeza que deseja sair dessa página?");
    if (!confirmacao) {
        event.preventDefault();
        return false;
    }
    return true;
}


function salvarFormulario(event) {
  
    event.preventDefault(); 
    alert("Salvo com sucesso!");
    window.location.href = "sigeh_home.html";
}