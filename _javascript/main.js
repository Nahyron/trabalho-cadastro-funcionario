
function verficar() {
    let nome = document.getElementById("nome").value;
    let cpf = document.getElementById("cpf").value;

     let nomeRegex = /^[a-zA-Z\s]+$/;
     let cpfRegex = /^\d{1,11}$/;

      if(!nomeRegex.test(nome)) {
        alert("Nome inválido. Use apenas letras e espaços");
        return false;
    }

    if (!cpfRegex.test(cpf)) {
        alert("CPF inválido. Insira um cpf válido");
        return false;
    }

    return true;


   
}