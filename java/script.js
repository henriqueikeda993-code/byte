


/* =====================================
   1. INICIALIZAÇÃO DO BYTE
===================================== */

function iniciarByte() {

    const obterElemento = id => document.getElementById(id);

    /* ELEMENTOS DO HTML */

    const telaInicial = obterElemento("telaInicial");
    const telaChat = obterElemento("telaChat");
    const telaPerfil = obterElemento("telaPerfil");
    const telaHistorico = obterElemento("telaHistorico");
    const telaConfig = obterElemento("telaConfig");

    const entrarBtn = obterElemento("entrarBtn");
    const perfilBtn = obterElemento("perfilBtn");
    const novoChatBtn = obterElemento("novoChatBtn");
    const historicoBtn = obterElemento("historicoBtn");
    const configBtn = obterElemento("configBtn");

    const mensagemInicial = obterElemento("mensagemInicial");
    const enviarInicial = obterElemento("enviarInicial");

    const areaMensagens = obterElemento("areaMensagens");
    const respostaUsuario = obterElemento("respostaUsuario");
    const enviarBtn = obterElemento("enviarBtn");

    const perfilNome = obterElemento("perfilNome");
    const perfilExperiencia = obterElemento("perfilExperiencia");
    const perfilArea = obterElemento("perfilArea");
    const totalMensagens = obterElemento("totalMensagens");

    const salvarPerfilBtn = obterElemento("salvarPerfilBtn");
    const voltarPerfilBtn = obterElemento("voltarPerfilBtn");

    const listaHistorico = obterElemento("listaHistorico");
    const voltarHistoricoBtn = obterElemento("voltarHistoricoBtn");

    const apiKeyInput = obterElemento("apiKey");
    const endpointInput = obterElemento("endpoint");
    const deploymentInput = obterElemento("deploymentName");
    const conectarBtn = obterElemento("conectarBtn");
    const statusConexao = obterElemento("statusConexao");
    const voltarConfigBtn = obterElemento("voltarConfigBtn");

    /* CONFERIR SE O HTML FOI CARREGADO */

    const elementosObrigatorios = {
        telaInicial,
        telaChat,
        telaPerfil,
        telaHistorico,
        telaConfig,
        entrarBtn,
        perfilBtn,
        novoChatBtn,
        historicoBtn,
        configBtn,
        mensagemInicial,
        enviarInicial,
        areaMensagens,
        respostaUsuario,
        enviarBtn,
        perfilNome,
        perfilExperiencia,
        perfilArea,
        totalMensagens,
        salvarPerfilBtn,
        voltarPerfilBtn,
        listaHistorico,
        voltarHistoricoBtn,
        apiKeyInput,
        endpointInput,
        deploymentInput,
        conectarBtn,
        statusConexao,
        voltarConfigBtn
    };

    const elementosAusentes = Object.entries(elementosObrigatorios)
        .filter(([nome, elemento]) => !elemento)
        .map(([nome]) => nome);

    if (elementosAusentes.length > 0) {
        console.error(
            "BYTE: elementos não encontrados no HTML:",
            elementosAusentes
        );

        alert(
            "Não foi possível iniciar o BYTE. Verifique o HTML e os IDs dos elementos."
        );

        return;
    }


    /* =====================================
       2. ARMAZENAMENTO
    ===================================== */

    const CHAVE_USUARIO = "byte_usuario";
    const CHAVE_CONVERSAS = "byte_conversas";
    const CHAVE_CONFIG = "byte_config";
    const CHAVE_CONTADOR = "byte_total_mensagens";

    function lerArmazenamento(chave, valorPadrao) {
        try {
            const dados = localStorage.getItem(chave);

            return dados ? JSON.parse(dados) : valorPadrao;

        } catch (erro) {
            console.error("Erro ao ler armazenamento:", erro);
            return valorPadrao;
        }
    }

    function salvarArmazenamento(chave, dados) {
        try {
            localStorage.setItem(chave, JSON.stringify(dados));

        } catch (erro) {
            console.error("Erro ao salvar armazenamento:", erro);
        }
    }


    /* =====================================
       3. DADOS DO USUÁRIO E CONFIGURAÇÕES
    ===================================== */

    let usuario = lerArmazenamento(CHAVE_USUARIO, {
        nome: "",
        experiencia: "",
        area: ""
    });

    let conversas = lerArmazenamento(CHAVE_CONVERSAS, []);

    let configuracao = lerArmazenamento(CHAVE_CONFIG, {
         apiKey : "",
        endpoint : "",
        deployment : ""
    });

    if (!Array.isArray(conversas)) {
        conversas = [];
    }

    let totalDeMensagens = Number(
        lerArmazenamento(CHAVE_CONTADOR, 0)
    ) || 0;

    let conversaAtual = null;
    let aguardandoResposta = false;

    /* =====================================
   VOZ DO BYTE
===================================== */

let vozAtiva = true;
let reconhecimento = null;
let ouvindo = false;

const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

if (SpeechRecognition) {
    reconhecimento = new SpeechRecognition();
    reconhecimento.lang = "pt-BR";
    reconhecimento.continuous = false;
    reconhecimento.interimResults = false;
}


    /* =====================================
       4. CRIAR CONVERSA
    ===================================== */

    function criarConversa() {
        return {
            id: String(Date.now()) +
                Math.random().toString(16).slice(2),

            titulo: "Nova conversa",

            data: new Date().toISOString(),

            mensagens: []
        };
    }

    conversaAtual = criarConversa();


    /* =====================================
       5. SALVAR CONVERSA
    ===================================== */

    function salvarConversaAtual() {

        if (
            !conversaAtual ||
            conversaAtual.mensagens.length === 0
        ) {
            return;
        }

        const indice = conversas.findIndex(
            conversa => conversa.id === conversaAtual.id
        );

        if (indice >= 0) {
            conversas[indice] = conversaAtual;

        } else {
            conversas.unshift(conversaAtual);
        }

        salvarArmazenamento(CHAVE_CONVERSAS, conversas);
    }


    /* =====================================
       6. TROCAR DE TELA
    ===================================== */

    const todasTelas = [
        telaInicial,
        telaChat,
        telaPerfil,
        telaHistorico,
        telaConfig
    ];

    function mostrarTela(telaEscolhida) {

        if (!telaEscolhida) {
            console.error("BYTE: tela não encontrada.");
            return;
        }

        todasTelas.forEach(tela => {
            tela.classList.add("escondido");
        });

        telaEscolhida.classList.remove("escondido");
    }

    function atualizarMenu(botaoSelecionado) {

        document.querySelectorAll(".menu-btn").forEach(botao => {
            botao.classList.remove("active");
        });

        if (botaoSelecionado) {
            botaoSelecionado.classList.add("active");
        }
    }


    /* =====================================
       7. EXIBIR MENSAGENS
    ===================================== */

    function adicionarMensagemNaTela(texto, tipo) {

        const mensagem = document.createElement("div");

        mensagem.classList.add("mensagem", tipo);
        mensagem.textContent = texto;

        areaMensagens.appendChild(mensagem);

        areaMensagens.scrollTop = areaMensagens.scrollHeight;
    }

    function mostrarDigitando() {

        removerDigitando();

        const digitando = document.createElement("div");

        digitando.classList.add("mensagem", "byte");
        digitando.id = "byteDigitando";
        digitando.textContent = "BYTE está pensando...";

        areaMensagens.appendChild(digitando);

        areaMensagens.scrollTop = areaMensagens.scrollHeight;
    }

    function removerDigitando() {

        const digitando = document.getElementById("byteDigitando");

        if (digitando) {
            digitando.remove();
        }
    }

    function atualizarTelaConversa() {

        areaMensagens.innerHTML = "";

        conversaAtual.mensagens.forEach(mensagem => {

            adicionarMensagemNaTela(
                mensagem.content,
                mensagem.role === "user" ? "usuario" : "byte"
            );

        });
    }


    /* =====================================
       8. INSTRUÇÕES DO BYTE
    ===================================== */

    function criarInstrucaoByte() {

        return `
Você é o BYTE, um assistente virtual especializado exclusivamente
em programação, desenvolvimento de software e tecnologia da informação.

SEU OBJETIVO:
Ajudar o usuário a aprender programação, entender códigos,
resolver problemas técnicos, estudar e se preparar para entrevistas de TI.

ASSUNTOS PERMITIDOS:
- Python
- Java
- JavaScript
- HTML e CSS
- SQL e bancos de dados
- Desenvolvimento Front-end e Back-end
- Inteligência Artificial
- Cibersegurança
- Redes de computadores
- Sistemas operacionais
- Git e GitHub
- Lógica de programação
- Engenharia de software
- Entrevistas e carreiras na área de TI

ASSUNTOS FORA DO ESCOPO:
Se o usuário perguntar sobre assuntos que não sejam relacionados
à programação ou tecnologia, explique educadamente que você é
especializado nesses assuntos e convide-o a fazer uma pergunta
sobre tecnologia.

CONVERSA NATURAL:
- Converse de maneira natural.
- Não obrigue o usuário a preencher formulários.
- Não faça várias perguntas de cadastro de uma só vez.
- Não repita perguntas que o usuário já respondeu.
- Adapte suas explicações ao nível de conhecimento informado.
- Se o usuário fizer uma pergunta direta, responda primeiro.
- Não transforme toda conversa em uma entrevista.

ENSINO:
- Explique conceitos de forma clara.
- Use exemplos de código quando forem úteis.
- Explique o que cada parte do código faz.
- Ajude a encontrar e corrigir erros.
- Crie exercícios quando o usuário solicitar.
- Pode simular entrevistas de TI quando solicitado.
- Não invente resultados de execução de códigos.

ESTILO:
- Responda em português brasileiro.
- Seja educado, paciente e objetivo.
- Organize respostas longas em tópicos.
- Não invente informações.

PERFIL DO USUÁRIO:
Nome: ${usuario.nome || "Ainda não informado"}.
Experiência: ${usuario.experiencia || "Ainda não informada"}.
Área: ${usuario.area || "Ainda não informada"}.

Use essas informações como contexto.
`;
    }


    /* =====================================
       9. IDENTIFICAR INFORMAÇÕES DO PERFIL
    ===================================== */

    function atualizarPerfilPelaMensagem(texto) {

        const mensagem = texto.trim();

        const nomeEncontrado = mensagem.match(
            /(?:meu nome é|me chamo|pode me chamar de)\s+([a-záàâãéèêíïóôõöúçñ ]{2,40})/i
        );

        if (nomeEncontrado) {

            usuario.nome = nomeEncontrado[1]
                .trim()
                .split(/\s+/)
                .map(palavra =>
                    palavra.charAt(0).toUpperCase() +
                    palavra.slice(1).toLowerCase()
                )
                .join(" ");
        }

        const textoMinusculo = mensagem.toLowerCase();

        if (
            textoMinusculo.includes("sou iniciante") ||
            textoMinusculo.includes("estou começando") ||
            textoMinusculo.includes("começando agora")
        ) {
            usuario.experiencia = "Iniciante";

        } else if (
            textoMinusculo.includes("nível médio") ||
            textoMinusculo.includes("sou intermediário") ||
            textoMinusculo.includes("experiência intermediária")
        ) {
            usuario.experiencia = "Médio";

        } else if (
            textoMinusculo.includes("sou expert") ||
            textoMinusculo.includes("sou avançado") ||
            textoMinusculo.includes("nível avançado")
        ) {
            usuario.experiencia = "Expert";
        }

        const areas = [
            "Python",
            "Java",
            "JavaScript",
            "HTML",
            "CSS",
            "SQL",
            "Cibersegurança",
            "Inteligência Artificial",
            "Redes de Computadores"
        ];

        const areaEncontrada = areas.find(area =>
            textoMinusculo.includes(area.toLowerCase())
        );

        if (areaEncontrada) {
            usuario.area = areaEncontrada;
        }

        salvarArmazenamento(CHAVE_USUARIO, usuario);
    }


    /* =====================================
       10. TÍTULO DA CONVERSA
    ===================================== */

    function atualizarTituloConversa(texto) {

        if (conversaAtual.titulo === "Nova conversa") {

            conversaAtual.titulo = texto.length > 38
                ? texto.substring(0, 38) + "..."
                : texto;
        }
    }


    /* =====================================
       11. MICROSOFT FOUNDRY
    ===================================== */

    function obterUrlRespostas(endpointInformado = configuracao.endpoint) {

        let endpoint = endpointInformado.trim();

        endpoint = endpoint.replace(/\/+$/, "");

        if (endpoint.endsWith("/openai/v1/responses")) {
            return endpoint;
        }

        if (endpoint.endsWith("/openai/v1")) {
            return endpoint + "/responses";
        }

        return endpoint + "/openai/v1/responses";
    }

    function configuracaoCompleta(config = configuracao) {

        return Boolean(
            config.apiKey &&
            config.endpoint &&
            config.deployment
        );
    }

    async function requisitarMicrosoftFoundry(input, config) {

        if (!configuracaoCompleta(config)) {
            throw new Error(
                "Configure a chave da API, o endpoint e o deployment."
            );
        }

        const resposta = await fetch(
            obterUrlRespostas(config.endpoint),
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                    "api-key": config.apiKey
                },

                body: JSON.stringify({
                    model: config.deployment,
                    input: input
                })
            }
        );

        let dados = {};

        try {
            dados = await resposta.json();

        } catch (erro) {
            dados = {};
        }

        if (!resposta.ok) {

            const mensagemErro =
                dados.error?.message ||
                dados.message ||
                "Erro HTTP " + resposta.status;

            throw new Error(mensagemErro);
        }

        return dados;
    }

    function extrairTextoResposta(dados) {

        if (
            typeof dados.output_text === "string" &&
            dados.output_text.trim()
        ) {
            return dados.output_text.trim();
        }

        let texto = "";

        if (Array.isArray(dados.output)) {

            dados.output.forEach(item => {

                if (Array.isArray(item.content)) {

                    item.content.forEach(conteudo => {

                        if (
                            (
                                conteudo.type === "output_text" ||
                                conteudo.type === "text"
                            ) &&
                            conteudo.text
                        ) {
                            texto += conteudo.text;
                        }

                    });
                }

            });
        }

        return texto.trim();
    }

    async function consultarMicrosoftFoundry() {

        if (!configuracaoCompleta()) {

            throw new Error(
                "Antes de conversar, configure a chave da API, o endpoint e o deployment nas Configurações."
            );
        }

        const mensagensParaEnviar = [

            {
                role: "system",
                content: criarInstrucaoByte()
            },

            ...conversaAtual.mensagens.map(mensagem => ({
                role: mensagem.role,
                content: mensagem.content
            }))

        ];

        const dados = await requisitarMicrosoftFoundry(
            mensagensParaEnviar,
            configuracao
        );

        const textoResposta = extrairTextoResposta(dados);

        if (!textoResposta) {
            throw new Error("O BYTE recebeu uma resposta vazia da IA.");
        }

        return textoResposta;
    }


    /* =====================================
       12. ENVIAR MENSAGEM
    ===================================== */

    async function enviarMensagem(texto) {

        texto = texto.trim();

        if (!texto || aguardandoResposta) {
            return;
        }

        mostrarTela(telaChat);
        atualizarMenu(novoChatBtn);

        if (!conversaAtual) {
            conversaAtual = criarConversa();
        }

        adicionarMensagemNaTela(texto, "usuario");

        conversaAtual.mensagens.push({
            role: "user",
            content: texto
        });

        atualizarTituloConversa(texto);
        atualizarPerfilPelaMensagem(texto);

        totalDeMensagens++;

        salvarArmazenamento(
            CHAVE_CONTADOR,
            totalDeMensagens
        );

        salvarConversaAtual();

        respostaUsuario.value = "";
        mensagemInicial.value = "";

        aguardandoResposta = true;

        enviarBtn.disabled = true;
        enviarInicial.disabled = true;

        mostrarDigitando();

        try {

            const resposta = await consultarMicrosoftFoundry();

            removerDigitando();

            adicionarMensagemNaTela(resposta, "byte");
            falarResposta(resposta);

            conversaAtual.mensagens.push({
                role: "assistant",
                content: resposta
            });

            salvarConversaAtual();

        } catch (erro) {

            removerDigitando();

            let mensagemErro = erro.message;

            if (erro instanceof TypeError) {
                mensagemErro =
                    "Falha de comunicação com o servidor. " +
                    "Verifique o endpoint, a conexão e as permissões de CORS.";
            }

            adicionarMensagemNaTela(
                "Não consegui responder agora.\n\n" +
                mensagemErro +
                "\n\nVerifique os dados do Microsoft Foundry nas Configurações.",
                "byte"
            );

            console.error("Erro do BYTE:", erro);

        } finally {

            aguardandoResposta = false;

            enviarBtn.disabled = false;
            enviarInicial.disabled = false;

            respostaUsuario.focus();

        }
    }


/* =====================================
   VOZ DO BYTE - FALAR E ESCUTAR
===================================== */

// BYTE responde falando
function falarResposta(texto) {

    if (!vozAtiva || !("speechSynthesis" in window)) {
        return;
    }

    window.speechSynthesis.cancel();

    const fala = new SpeechSynthesisUtterance(texto);

    fala.lang = "pt-BR";
    fala.rate = 1;
    fala.pitch = 1;
    fala.volume = 1;

    window.speechSynthesis.speak(fala);
}


// BYTE escuta o usuário
function escutarUsuario() {

    if (!reconhecimento) {
        alert("Seu navegador não oferece reconhecimento de voz.");
        return;
    }

    if (ouvindo) {
        reconhecimento.stop();
        return;
    }

    reconhecimento.onstart = () => {
        ouvindo = true;
        botaoMicrofone.textContent = "🔴 Ouvindo...";
    };

    reconhecimento.onresult = (event) => {

        const texto = event.results[0][0].transcript;

        if (texto.trim()) {
            enviarMensagem(texto);
        }
    };

    reconhecimento.onerror = (event) => {
        console.error("Erro no microfone:", event.error);
    };

    reconhecimento.onend = () => {
        ouvindo = false;
        botaoMicrofone.textContent = "🎤 Falar";
    };

    reconhecimento.start();
}



    /* =====================================
       13. INICIAR CONVERSA
    ===================================== */

    function abrirConversaInicial() {

        if (!conversaAtual) {
            conversaAtual = criarConversa();
        }

        mostrarTela(telaChat);
        atualizarMenu(novoChatBtn);

        atualizarTelaConversa();

        if (conversaAtual.mensagens.length === 0) {

            adicionarMensagemNaTela(
                "Olá! Eu sou o BYTE. 🤖\n\n" +
                "Estou aqui para ajudar você com programação e tecnologia. " +
                "O que você gostaria de aprender ou resolver hoje?",
                "byte"
            );
        }
    }


    /* =====================================
       14. NOVO CHAT
    ===================================== */

    function iniciarNovoChat() {

        salvarConversaAtual();

        conversaAtual = criarConversa();

        areaMensagens.innerHTML = "";

        respostaUsuario.value = "";
        mensagemInicial.value = "";

        mostrarTela(telaInicial);
        atualizarMenu(novoChatBtn);
    }

    novoChatBtn.addEventListener("click", iniciarNovoChat);


    /* =====================================
       15. ENVIAR PELA TELA INICIAL
    ===================================== */

    enviarInicial.addEventListener("click", () => {

        const texto = mensagemInicial.value.trim();

        if (texto) {
            enviarMensagem(texto);
        }
    });

    mensagemInicial.addEventListener("keydown", event => {

        if (event.key === "Enter") {
            event.preventDefault();
            enviarInicial.click();
        }
    });


    /* =====================================
       16. ENVIAR PELO CHAT
    ===================================== */

    enviarBtn.addEventListener("click", () => {

        enviarMensagem(respostaUsuario.value);
    });

    respostaUsuario.addEventListener("keydown", event => {

        if (event.key === "Enter") {
            event.preventDefault();
            enviarBtn.click();
        }
    });


    /* =====================================
       17. BOTÃO ENTRAR
    ===================================== */

    entrarBtn.addEventListener("click", () => {

        abrirConversaInicial();
    });


    /* =====================================
       18. PERFIL DO USUÁRIO
    ===================================== */

    function abrirPerfil() {

        perfilNome.value = usuario.nome || "";
        perfilExperiencia.value = usuario.experiencia || "";
        perfilArea.value = usuario.area || "";

        totalMensagens.textContent =
            "Mensagens enviadas: " + totalDeMensagens;

        mostrarTela(telaPerfil);
        atualizarMenu(perfilBtn);
    }

    perfilBtn.addEventListener("click", abrirPerfil);

    salvarPerfilBtn.addEventListener("click", () => {

        usuario.nome = perfilNome.value.trim();

        usuario.experiencia = perfilExperiencia.value;

        usuario.area = perfilArea.value.trim();

        salvarArmazenamento(CHAVE_USUARIO, usuario);

        alert("Perfil atualizado com sucesso!");

        mostrarTela(telaInicial);
        atualizarMenu(novoChatBtn);
    });

    voltarPerfilBtn.addEventListener("click", () => {

        mostrarTela(telaInicial);
        atualizarMenu(novoChatBtn);
    });


    /* =====================================
       19. HISTÓRICO DE CONVERSAS
    ===================================== */

    function abrirHistorico() {

        salvarConversaAtual();

        listaHistorico.innerHTML = "";

        if (conversas.length === 0) {

            listaHistorico.textContent =
                "Nenhuma conversa salva ainda.";

        } else {

            conversas.forEach(conversa => {

                const item = document.createElement("div");
                item.className = "item-historico";

                const botaoAbrir = document.createElement("button");

                botaoAbrir.textContent =
                    conversa.titulo || "Conversa sem título";

                botaoAbrir.addEventListener("click", () => {

                    conversaAtual = conversa;

                    atualizarTelaConversa();

                    mostrarTela(telaChat);
                    atualizarMenu(novoChatBtn);
                });

                const botaoExcluir = document.createElement("button");

                botaoExcluir.className = "excluir-historico";
                botaoExcluir.textContent = "Excluir";

                botaoExcluir.addEventListener("click", () => {

                    const confirmar = confirm(
                        "Deseja excluir esta conversa?"
                    );

                    if (!confirmar) {
                        return;
                    }

                    conversas = conversas.filter(
                        item => item.id !== conversa.id
                    );

                    salvarArmazenamento(
                        CHAVE_CONVERSAS,
                        conversas
                    );

                    if (
                        conversaAtual &&
                        conversaAtual.id === conversa.id
                    ) {
                        conversaAtual = criarConversa();
                    }

                    abrirHistorico();
                });

                item.appendChild(botaoAbrir);
                item.appendChild(botaoExcluir);

                listaHistorico.appendChild(item);
            });
        }

        mostrarTela(telaHistorico);
        atualizarMenu(historicoBtn);
    }

    historicoBtn.addEventListener("click", abrirHistorico);

    voltarHistoricoBtn.addEventListener("click", () => {

        mostrarTela(telaInicial);
        atualizarMenu(novoChatBtn);
    });


    /* =====================================
       20. CONFIGURAÇÕES
    ===================================== */

    function abrirConfiguracoes() {

        apiKeyInput.value = configuracao.apiKey || "";

        endpointInput.value = configuracao.endpoint || "";

        deploymentInput.value = configuracao.deployment || "";

        statusConexao.textContent = configuracaoCompleta()
            ? "Dados de conexão salvos neste navegador."
            : "Configure os dados para conectar.";

        mostrarTela(telaConfig);

        atualizarMenu(configBtn);

        console.log("BYTE: tela de configurações aberta.");
    }

    configBtn.addEventListener("click", abrirConfiguracoes);


    /* BOTÃO CONECTAR */

    conectarBtn.addEventListener("click", async () => {

        const apiKey = apiKeyInput.value.trim();

        const endpoint = endpointInput.value.trim();

        const deployment = deploymentInput.value.trim();

        if (!apiKey || !endpoint || !deployment) {

            statusConexao.textContent =
                "Preencha a chave da API, o endpoint e o deployment.";

            return;
        }

        if (!endpoint.startsWith("https://")) {

            statusConexao.textContent =
                "O endpoint precisa começar com https://";

            return;
        }

        const novaConfiguracao = {
            apiKey: apiKey,
            endpoint: endpoint,
            deployment: deployment
        };

        statusConexao.textContent =
            "Testando conexão com Microsoft Foundry...";

        conectarBtn.disabled = true;

        try {

            const dados = await requisitarMicrosoftFoundry(
                "Responda apenas: BYTE conectado!",
                novaConfiguracao
            );

            const textoResposta = extrairTextoResposta(dados);

            if (!textoResposta) {
                throw new Error(
                    "O servidor respondeu, mas não retornou texto."
                );
            }

            configuracao = novaConfiguracao;

            salvarArmazenamento(CHAVE_CONFIG, configuracao);

            statusConexao.textContent =
                "Conectado com sucesso ao Microsoft Foundry!";

            alert("BYTE conectado com sucesso! 🤖");

            console.log("BYTE: conexão com Microsoft Foundry realizada.");

        } catch (erro) {

            let mensagemErro = erro.message;

            if (erro instanceof TypeError) {
                mensagemErro =
                    "Falha de rede ou CORS. Verifique o endpoint e as permissões de acesso do navegador.";
            }

            statusConexao.textContent =
                "Erro na conexão: " + mensagemErro;

            console.error("Erro Microsoft Foundry:", erro);

        } finally {

            conectarBtn.disabled = false;
        }
    });


    /* BOTÃO VOLTAR DAS CONFIGURAÇÕES */

    voltarConfigBtn.addEventListener("click", () => {

        mostrarTela(telaInicial);

        atualizarMenu(novoChatBtn);
    });



/* =====================================
   BOTÕES DE VOZ
===================================== */

function criarBotaoVoz(texto, elemento, funcao) {

    const botao = document.createElement("button");

    botao.type = "button";
    botao.textContent = texto;

    botao.style.padding = "10px 15px";
    botao.style.margin = "6px";
    botao.style.border = "none";
    botao.style.borderRadius = "20px";
    botao.style.background = "#0BBBD0";
    botao.style.color = "#FFFFFF";
    botao.style.cursor = "pointer";

    botao.addEventListener("click", funcao);

    elemento.insertAdjacentElement("afterend", botao);

    return botao;
}


// Microfone da tela inicial
const botaoMicrofoneInicial = criarBotaoVoz(
    "🎤 Falar",
    mensagemInicial,
    escutarUsuario
);


// Microfone do chat
const botaoMicrofone = criarBotaoVoz(
    "🎤 Falar",
    respostaUsuario,
    escutarUsuario
);


// Controle de voz
const botaoVoz = document.createElement("button");

botaoVoz.type = "button";
botaoVoz.textContent = "🔊 Voz ativada";

botaoVoz.style.padding = "10px 15px";
botaoVoz.style.margin = "6px";
botaoVoz.style.border = "none";
botaoVoz.style.borderRadius = "20px";
botaoVoz.style.background = "#07113F";
botaoVoz.style.color = "#FFFFFF";
botaoVoz.style.cursor = "pointer";

botaoVoz.addEventListener("click", () => {

    vozAtiva = !vozAtiva;

    botaoVoz.textContent = vozAtiva
        ? "🔊 Voz ativada"
        : "🔇 Voz desativada";

    if (!vozAtiva) {
        window.speechSynthesis.cancel();
    }
});

enviarBtn.insertAdjacentElement("afterend", botaoVoz);



    /* =====================================
       21. INICIAR O PROJETO
    ===================================== */

    mostrarTela(telaInicial);

    atualizarMenu(novoChatBtn);

    console.log("BYTE iniciado com sucesso!");

    console.log("Perfil carregado.");

    console.log("Conversas carregadas:", conversas.length);

    if (configuracaoCompleta()) {

        console.log(
            "Configuração do Microsoft Foundry encontrada."
        );

    } else {

        console.log(
            "Configure o Microsoft Foundry para conversar com a IA."
        );
    }
}


/* =====================================
   22. GARANTIR CARREGAMENTO DO HTML
===================================== */

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        iniciarByte,
        { once: true }
    );

} else {

    iniciarByte();
}

