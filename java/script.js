


/* =====================================
   1. LOCALIZAR ELEMENTOS
===================================== */

const entrarBtn = document.getElementById("entrarBtn");

const telaInicial = document.getElementById("telaInicial");
const telaCadastro = document.getElementById("telaCadastro");
const telaChat = document.getElementById("telaChat");
const telaSecundaria = document.getElementById("telaSecundaria");

const cadastroForm = document.getElementById("cadastroForm");

const mensagemInicial = document.getElementById("mensagemInicial");
const enviarInicialBtn = document.getElementById("enviarInicialBtn");

const respostaUsuario = document.getElementById("respostaUsuario");
const enviarBtn = document.getElementById("enviarBtn");

const areaMensagens = document.getElementById("areaMensagens");

const perfilBtn = document.getElementById("perfilBtn");
const novoChatBtn = document.getElementById("novoChatBtn");
const imagensBtn = document.getElementById("imagensBtn");
const historicoBtn = document.getElementById("historicoBtn");
const configBtn = document.getElementById("configBtn");

const anexarBtn = document.getElementById("anexarBtn");
const microfoneBtn = document.getElementById("microfoneBtn");


/* =====================================
   2. CONTROLE DAS TELAS
===================================== */

function mostrarTela(tela) {

    telaInicial.classList.add("escondido");
    telaCadastro.classList.add("escondido");
    telaChat.classList.add("escondido");
    telaSecundaria.classList.add("escondido");

    tela.classList.remove("escondido");

    entrarBtn.style.display =
        tela === telaInicial || tela === telaChat
            ? "block"
            : "none";
}


/* =====================================
   3. BOTÃO ENTRAR E PERFIL
===================================== */

entrarBtn.addEventListener("click", () => {
    mostrarTela(telaCadastro);
});

perfilBtn.addEventListener("click", () => {
    mostrarTela(telaCadastro);
});


/* =====================================
   4. CADASTRO DO USUÁRIO
===================================== */

cadastroForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const experiencia = document.getElementById("experiencia").value;
    const area = document.getElementById("area").value;

    if (!nome || !experiencia || !area) {
        alert("Preencha todos os campos!");
        return;
    }

    const usuario = {
        nome,
        experiencia,
        area
    };

    localStorage.setItem("usuarioBYTE", JSON.stringify(usuario));

    mostrarTela(telaChat);

    areaMensagens.innerHTML = "";

    adicionarMensagem(
        `Olá, ${nome}! Seja bem-vindo ao BYTE. Vamos começar nossa conversa?`,
        "byte"
    );

});


/* =====================================
   5. NOVO CHAT
===================================== */

novoChatBtn.addEventListener("click", () => {

    areaMensagens.innerHTML = "";

    mostrarTela(telaInicial);

    mensagemInicial.value = "";

});


/* =====================================
   6. ENVIAR MENSAGEM INICIAL
===================================== */

function iniciarConversa() {

    const mensagem = mensagemInicial.value.trim();

    if (mensagem === "") {
        alert("Digite uma mensagem primeiro!");
        return;
    }

    mostrarTela(telaChat);

    areaMensagens.innerHTML = "";

    adicionarMensagem(mensagem, "usuario");

    mensagemInicial.value = "";

    responderByte(mensagem);
}

enviarInicialBtn.addEventListener("click", iniciarConversa);

mensagemInicial.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {
        iniciarConversa();
    }

});


/* =====================================
   7. ADICIONAR MENSAGENS
===================================== */

function adicionarMensagem(texto, tipo) {

    const mensagem = document.createElement("div");

    mensagem.classList.add("mensagem");

    if (tipo === "usuario") {
        mensagem.classList.add("usuario-mensagem");
    } else {
        mensagem.classList.add("byte-mensagem");
    }

    mensagem.textContent = texto;

    areaMensagens.appendChild(mensagem);

    areaMensagens.scrollTop = areaMensagens.scrollHeight;

}


/* =====================================
   8. ENVIAR MENSAGEM NO CHAT
===================================== */

function enviarMensagem() {

    const mensagem = respostaUsuario.value.trim();

    if (mensagem === "") {
        return;
    }

    adicionarMensagem(mensagem, "usuario");

    respostaUsuario.value = "";

    responderByte(mensagem);

}

enviarBtn.addEventListener("click", enviarMensagem);

respostaUsuario.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {
        enviarMensagem();
    }

});


/* =====================================
   9. RESPOSTAS AUTOMÁTICAS DO BYTE
===================================== */

function responderByte(mensagem) {

    const texto = mensagem.toLowerCase();

    let resposta;

    if (texto.includes("olá") || texto.includes("oi")) {

        resposta = "Olá! Como posso ajudar você hoje?";

    } else if (texto.includes("python")) {

        resposta = "Python é uma linguagem de programação muito utilizada. Você gostaria de aprender seus fundamentos?";

    } else if (texto.includes("java")) {

        resposta = "Java é uma linguagem de programação orientada a objetos. Podemos estudar seus principais conceitos!";

    } else if (texto.includes("sql") || texto.includes("banco de dados")) {

        resposta = "SQL é utilizada para consultar e manipular bancos de dados. Podemos começar pelos comandos básicos!";

    } else if (texto.includes("entrevista")) {

        resposta = "Posso ajudar você a se preparar para entrevistas de emprego na área de Tecnologia da Informação!";

    } else {

        resposta = "Entendi! Sou o BYTE, seu assistente virtual. Podemos conversar sobre programação e tecnologia.";

    }

    setTimeout(() => {
        adicionarMensagem(resposta, "byte");
    }, 500);

}


/* =====================================
   10. IMAGENS
===================================== */

imagensBtn.addEventListener("click", () => {

    document.getElementById("tituloSecundario").textContent = "Imagens";

    document.getElementById("textoSecundario").textContent =
        "Área de imagens do BYTE.";

    mostrarTela(telaSecundaria);

});


/* =====================================
   11. HISTÓRICO
===================================== */

historicoBtn.addEventListener("click", () => {

    document.getElementById("tituloSecundario").textContent = "Histórico";

    document.getElementById("textoSecundario").textContent =
        "Suas conversas anteriores poderão ser organizadas aqui.";

    mostrarTela(telaSecundaria);

});


/* =====================================
   12. CONFIGURAÇÕES
===================================== */

configBtn.addEventListener("click", () => {

    document.getElementById("tituloSecundario").textContent = "Configurações";

    document.getElementById("textoSecundario").textContent =
        "Área de configurações do BYTE.";

    mostrarTela(telaSecundaria);

});


/* =====================================
   13. ANEXAR ARQUIVO
===================================== */

anexarBtn.addEventListener("click", () => {

    const seletorArquivo = document.createElement("input");

    seletorArquivo.type = "file";
    seletorArquivo.accept = "image/*,.pdf,.doc,.docx";

    seletorArquivo.addEventListener("change", () => {

        if (seletorArquivo.files.length > 0) {

            alert(
                "Arquivo selecionado: " +
                seletorArquivo.files[0].name
            );

        }

    });

    seletorArquivo.click();

});


/* =====================================
   14. MICROFONE
===================================== */

microfoneBtn.addEventListener("click", () => {

    const Reconhecimento =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

    if (!Reconhecimento) {

        alert("Seu navegador não oferece suporte ao reconhecimento de voz.");

        return;
    }

    const reconhecimento = new Reconhecimento();

    reconhecimento.lang = "pt-BR";

    reconhecimento.start();

    reconhecimento.onresult = (event) => {

        mensagemInicial.value =
            event.results[0][0].transcript;

    };

    reconhecimento.onerror = () => {

        alert("Não foi possível reconhecer sua voz. Tente novamente.");

    };

});


/* =====================================
   15. INICIAR O BYTE
===================================== */

mostrarTela(telaInicial);
