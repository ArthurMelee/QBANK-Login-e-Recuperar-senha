// se não existir senha salva ainda → senha padrão
if (!localStorage.getItem("senha")) {
    localStorage.setItem("senha", "1234");
}

// Função de login
function login() {
    let usuario = document.getElementById("usuario").value;
    let senha = document.getElementById("senha").value;

    if (usuario === "fulano" && senha === localStorage.getItem("senha")) {
        window.location.href = "principal.html";
    } else {
        alert("Usuário ou senha incorretos!");
    }
}

// Função para trocar senha
function trocarSenha() {
    let nova = document.getElementById("nova").value;
    let confirma = document.getElementById("confirma").value;

    if (nova === "" || confirma === "") {
        alert("Preencha todos os campos!");
        return;
    }
    if (nova !== confirma) {
        alert("As senhas não conferem.");
        return;
    }

    localStorage.setItem("senha", nova);
    alert("Senha alterada com sucesso!");
    window.location.href = "login.html";
}