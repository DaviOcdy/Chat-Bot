const API = "http://localhost:3000";

// Cadastro
async function cadastrar() {

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;

    if (!nome || !email || !senha) {
        alert("Preencha todos os campos.");
        return;
    }

    const resposta = await fetch(API + "/auth/cadastro", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            nome,
            email,
            senha
        })
    });

    const dados = await resposta.json();

    if (dados.erro) {
        alert(dados.erro);
    } else {
        alert("Cadastro realizado com sucesso!");
        window.location.href = "login.html";
    }
}

// Login
async function login() {

    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;

    if (!email || !senha) {
        alert("Preencha todos os campos.");
        return;
    }

    const resposta = await fetch(API + "/auth/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email,
            senha
        })
    });

    const dados = await resposta.json();

    if (dados.erro) {
        alert(dados.erro);
        return;
    }

    localStorage.setItem("token", dados.token);
    localStorage.setItem("usuario_id", dados.usuario_id);

    window.location.href = "chatbot.html";
}

// Ao abrir chatbot.html, exige login
if (window.location.pathname.includes("chatbot.html")) {

    const token = localStorage.getItem("token");

    if (!token) {
        alert("Faça login primeiro.");
        window.location.href = "login.html";
    }
}

// Enviar mensagem
async function enviarMensagem() {

    const campo = document.getElementById("mensagem");

    const texto = campo.value.trim();

    if (texto === "") return;

    const mensagens = document.getElementById("mensagens");

    mensagens.innerHTML += `
        <div class="mensagem-usuario">
            <strong>Você:</strong> ${texto}
        </div>
    `;

    const resposta = await fetch(API + "/chatbot", {

        method: "POST",

        headers: {
            "Content-Type": "application/json",
            "Authorization": localStorage.getItem("token")
        },

        body: JSON.stringify({

            usuario_id: localStorage.getItem("usuario_id"),

            mensagem: texto

        })

    });

    const dados = await resposta.json();

    mensagens.innerHTML += `
        <div class="mensagem-bot">
            <strong>Bot:</strong> ${dados.resposta}
        </div>
    `;

    mensagens.scrollTop = mensagens.scrollHeight;

    campo.value = "";
}

// Logout
function logout() {

    localStorage.removeItem("token");
    localStorage.removeItem("usuario_id");

    window.location.href = "login.html";

}