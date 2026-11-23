function confirmarExclusao(event) {
    const confirmacao = confirm("Tem certeza de que deseja apagar este cadastro?");
    if (!confirmacao) {
        event.preventDefault(); 
        return false;
    }
    alert("Registro apagado com sucesso!");
    return true;
}