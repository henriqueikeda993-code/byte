


/* =====================================
   1. LOCALIZAR ELEMENTOS DO HTML
===================================== */

const entrarBtn = document.getElementById("entrarBtn");

const telaInicial = document.getElementById("telaInicial");
const telaCadastro = document.getElementById("telaCadastro");

const nomeUsuario = document.getElementById("nomeUsuario");
const experiencia = document.getElementById("experiencia");
const area = document.getElementById("area");

const comecarBtn = document.getElementById("comecarBtn");
const voltarBtn = document.getElementById("voltarBtn");

const erroCadastro = document.getElementById("erroCadastro");

const mensagemInicial = document.getElementById("mensagemInicial");
const enviarInicial = document.getElementById("enviarInicial");


/* =====================================
   2. DADOS DO USUÁRIO
===================================== */

let usuario = {
    nome: "",
    experiencia: "",
    area: ""
};


/* =====================================
   3. FUNÇÃO PARA TROCAR DE TELA
===================================== */

function mostrarTela(telaEscolhida) {

    telaInicial.classList.add("escondido");
    telaCadastro.classList.add("escondido");

    telaEscolhida.classList.remove("escondido");

}


/* =====================================
   4. BOTÃO ENTRAR
===================================== */

entrarBtn.addEventListener("click", function() {

    erroCadastro.textContent = "";

    mostrarTela(telaCadastro);

});


/* =====================================
   5. ABRIR CADASTRO PELO MENU
===================================== */

document.getElementById("perfilBtn")
    .addEventListener("click", function() {

        mostrarTela(telaCadastro);

    });


/* =====================================
   6. VALIDAR CADASTRO
===================================== */

comecarBtn.addEventListener("click", function() {

    const nome = nomeUsuario.value.trim();
    const nivel = experiencia.value;
    const tema = area.value;

    // Verificar se os campos foram preenchidos

    if (nome === "" || nivel === "" || tema === "") {

        erroCadastro.textContent =
            "Por favor, preencha todos os campos.";

        return;

    }

    // Guardar os dados do usuário

    usuario.nome = nome;
    usuario.experiencia = nivel;
    usuario.area = tema;

    // Mostrar confirmação

    alert(
        "Cadastro realizado!\n\n" +
        "Nome: " + usuario.nome + "\n" +
        "Experiência: " + usuario.experiencia + "\n" +
        "Área: " + usuario.area
    );

    console.log("Dados do usuário:", usuario);

});


/* =====================================
   7. BOTÃO VOLTAR
===================================== */

voltarBtn.addEventListener("click", function() {

    erroCadastro.textContent = "";

    mostrarTela(telaInicial);

});


/* =====================================
   8. CAMPO DE MENSAGEM INICIAL
===================================== */

enviarInicial.addEventListener("click", function() {

    const mensagem = mensagemInicial.value.trim();

    if (mensagem === "") {

        return;

    }

    // Abre o formulário para iniciar a preparação

    mostrarTela(telaCadastro);

    mensagemInicial.value = "";

});


mensagemInicial.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        enviarInicial.click();

    }

});


/* =====================================
   9. MENU LATERAL
===================================== */

const botoesMenu = document.querySelectorAll(".menu-item");

botoesMenu.forEach(function(botao) {

    botao.addEventListener("click", function() {

        botoesMenu.forEach(function(item) {

            item.classList.remove("active");

        });

        botao.classList.add("active");

    });

});


/* =====================================
   10. NOVO CHAT
===================================== */

document.getElementById("novoChatBtn")
    .addEventListener("click", function() {

        mostrarTela(telaInicial);

        mensagemInicial.value = "";

    });


/* =====================================
   11. OUTRAS ÁREAS DO MENU
===================================== */

document.getElementById("imagensBtn")
    .addEventListener("click", function() {

        alert("A galeria de imagens será desenvolvida em outra etapa.");

    });


document.getElementById("historicoBtn")
    .addEventListener("click", function() {

        alert("O histórico será desenvolvido na etapa 7.");

    });


document.getElementById("configBtn")
    .addEventListener("click", function() {

        alert("As configurações serão desenvolvidas futuramente.");

    });


/* =====================================
   12. TESTE DE CONEXÃO
===================================== */

console.log("BYTE iniciado com sucesso!");
console.log("HTML, CSS e JavaScript conectados!");

