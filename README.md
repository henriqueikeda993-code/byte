# 🤖 BYTE – Assistente Virtual

## 📌 Sobre o projeto

O BYTE é um assistente virtual desenvolvido para auxiliar pessoas que desejam aprender programação, tirar dúvidas sobre tecnologia e se preparar para o mercado de trabalho na área de Tecnologia da Informação (TI).

O projeto utiliza inteligência artificial para proporcionar uma experiência de conversa interativa, permitindo que o usuário envie perguntas e receba explicações sobre programação e desenvolvimento de software.

O objetivo é oferecer um ambiente de aprendizagem acessível, simples e interativo.

## 🎯 Objetivos

- Auxiliar no aprendizado de programação.
- Responder dúvidas sobre tecnologia.
- Explicar conceitos e códigos de programação.
- Ajudar na preparação para entrevistas de emprego na área de TI.
- Oferecer uma experiência de conversa com inteligência artificial.

## ⚙️ Funcionalidades

O BYTE possui as seguintes funcionalidades:

- **Novo chat:** permite iniciar uma nova conversa com o assistente.
- **Perfil do usuário:** permite cadastrar nome, nível de experiência e área de interesse.
- **Histórico:** permite consultar, recuperar e excluir conversas anteriores.
- **Configurações:** permite configurar a conexão com o Microsoft Foundry.
- **Chat interativo:** permite enviar mensagens e receber respostas da inteligência artificial.
- **Reconhecimento de voz:** permite enviar mensagens utilizando o microfone, quando o navegador oferece suporte.
- **Resposta por voz:** permite que o BYTE leia suas respostas em voz alta.

## 💻 Tecnologias utilizadas

O projeto foi desenvolvido utilizando:

- HTML5 – estrutura das páginas.
- CSS3 – estilização e organização visual.
- JavaScript – funcionalidades, interações e comunicação com a inteligência artificial.
- Microsoft Foundry – serviço utilizado para conectar o BYTE a um modelo de inteligência artificial.
- Git e GitHub – versionamento e hospedagem do código.

## 🔑 Como configurar a chave de API

Para que o BYTE consiga conversar com a inteligência artificial, é necessário configurar os dados disponibilizados pelo Microsoft Foundry.

### 1. Acessar o Microsoft Foundry

Entre no portal:

https://ai.azure.com/

Acesse seu projeto e verifique se existe um modelo de inteligência artificial implantado (Deployment).

### 2. Obter os dados de conexão

Você precisará de três informações:

- **API Key:** chave utilizada para autenticar as solicitações.
- **Endpoint:** endereço do serviço do Microsoft Foundry.
- **Deployment Name:** nome do modelo implantado.

### 3. Configurar no BYTE

Abra o projeto e acesse a opção **Configurações**.

Preencha os campos:

| Campo | Informação |
|---|---|
| Chave da API | Cole sua API Key |
| Endpoint | Informe o endereço do serviço |
| Deployment | Informe o nome do modelo implantado |

Depois, clique em **Conectar**.

O BYTE realizará uma solicitação de teste para verificar a comunicação com o Microsoft Foundry.

Se a conexão for estabelecida corretamente, será exibida uma mensagem de confirmação.

### 4. Utilizar o assistente

Após conectar, volte à tela inicial, inicie uma conversa e envie sua primeira mensagem.

O BYTE estará pronto para responder às suas dúvidas sobre programação e tecnologia.

## ⚠️ Segurança

A versão atual utiliza JavaScript no navegador para realizar a conexão com o Microsoft Foundry.

Por esse motivo, a chave de API pode ser visualizada por meio das ferramentas do navegador.

**Recomendações:**
- Não publique sua chave de API no GitHub.
- Não compartilhe suas credenciais.
- Utilize uma chave de teste quando possível.
- Para disponibilizar o projeto publicamente, recomenda-se implementar um servidor para proteger as credenciais.

## 📁 Estrutura do projeto

```text
BYTE/
│
├── css/
│   └── style.css
│
├── js/
│   └── script.js
│
├── index.html
│
└── README.md
```

## 👨‍💻 Considerações finais

O BYTE foi desenvolvido como um projeto de aprendizagem e aplicação prática de conhecimentos em desenvolvimento web e inteligência artificial.

Durante seu desenvolvimento, foram trabalhados conceitos de estruturação HTML, estilização CSS, programação JavaScript, manipulação de elementos da página, armazenamento local, integração com APIs e versionamento de código utilizando GitHub.

O projeto busca demonstrar como a inteligência artificial pode ser utilizada para apoiar o aprendizado e a preparação profissional na área de Tecnologia da Informação.

**BYTE – Seu assistente de programação e tecnologia! 🤖**
