// --- BANCO DE QUESTÕES (40 ITENS) ---
const questions = [
    // BLOCO 1: Fundamentos OSI e IP
    {
        question: "No Modelo OSI, qual é a PDU (unidade de dados) da Camada 1 (Física)?",
        answers: [
            { text: "Pacote", correct: false },
            { text: "Bits", correct: true },
            { text: "Quadro", correct: false },
            { text: "Segmento", correct: false }
        ]
    },
    {
        question: "Em qual camada do Modelo OSI opera o protocolo HTTP?",
        answers: [
            { text: "Transporte (4)", correct: false },
            { text: "Rede (3)", correct: false },
            { text: "Aplicação (7)", correct: true },
            { text: "Sessão (5)", correct: false }
        ]
    },
    {
        question: "Qual dispositivo opera na Camada 2 (Enlace) e usa endereços MAC?",
        answers: [
            { text: "Switch", correct: true },
            { text: "Hub", correct: false },
            { text: "Roteador", correct: false },
            { text: "Repetidor", correct: false }
        ]
    },
    {
        question: "Quantos bits compõem um endereço IPv4?",
        answers: [
            { text: "128 bits", correct: false },
            { text: "64 bits", correct: false },
            { text: "32 bits", correct: true },
            { text: "48 bits", correct: false }
        ]
    },
    {
        question: "Qual a função principal da Máscara de Sub-rede?",
        answers: [
            { text: "Criptografar a conexão", correct: false },
            { text: "Identificar qual parte do IP é Rede e qual é Host", correct: true },
            { text: "Traduzir IP para MAC", correct: false },
            { text: "Gerar IPs dinâmicos", correct: false }
        ]
    },
    // BLOCO 2: Comandos Cisco e VLANs
    {
        question: "Qual comando Cisco cria uma VLAN e entra no modo de configuração dela?",
        answers: [
            { text: "interface vlan 10", correct: false },
            { text: "switchport access vlan 10", correct: false },
            { text: "vlan 10", correct: true },
            { text: "enable vlan 10", correct: false }
        ]
    },
    {
        question: "Qual comando associa uma porta física a uma VLAN específica?",
        answers: [
            { text: "switchport mode trunk", correct: false },
            { text: "switchport access vlan [ID]", correct: true },
            { text: "encapsulation dot1q", correct: false },
            { text: "ip address 192.168.0.1", correct: false }
        ]
    },
    {
        question: "Para passar tráfego de múltiplas VLANs entre switches, a porta deve estar em modo:",
        answers: [
            { text: "Access", correct: false },
            { text: "Trunk", correct: true },
            { text: "Dynamic", correct: false },
            { text: "Passive", correct: false }
        ]
    },
    {
        question: "No roteador, qual comando é essencial na subinterface para roteamento Inter-VLAN?",
        answers: [
            { text: "encapsulation dot1q [vlan-id]", correct: true },
            { text: "switchport mode trunk", correct: false },
            { text: "ip routing", correct: false },
            { text: "no shutdown", correct: false }
        ]
    },
    {
        question: "Qual destas faixas de IP é Privada (Classe C)?",
        answers: [
            { text: "8.8.8.0/24", correct: false },
            { text: "192.168.0.0/24", correct: true },
            { text: "200.156.23.0/24", correct: false },
            { text: "128.0.0.0/8", correct: false }
        ]
    },
    // BLOCO 3: Troubleshooting e Roteamento
    {
        question: "Qual comando exibe um resumo das VLANs e portas atribuídas?",
        answers: [
            { text: "show ip interface brief", correct: false },
            { text: "show vlan brief", correct: true },
            { text: "show running-config", correct: false },
            { text: "config vlan", correct: false }
        ]
    },
    {
        question: "O Roteamento Estático é caracterizado por:",
        answers: [
            { text: "Configuração manual pelo administrador", correct: true },
            { text: "Atualização automática de rotas", correct: false },
            { text: "Uso de protocolos como OSPF", correct: false },
            { text: "Não precisar de endereço IP", correct: false }
        ]
    },
    {
        question: "Qual protocolo da Camada de Transporte garante entrega confiável (orientado a conexão)?",
        answers: [
            { text: "UDP", correct: false },
            { text: "IP", correct: false },
            { text: "TCP", correct: true },
            { text: "ICMP", correct: false }
        ]
    },
    {
        question: "O que acontece na Camada de Rede (3)?",
        answers: [
            { text: "Transmissão de bits", correct: false },
            { text: "Roteamento e Endereçamento Lógico (IP)", correct: true },
            { text: "Criptografia de dados", correct: false },
            { text: "Controle de sessão", correct: false }
        ]
    },
    {
        question: "Para configurar um 'Router-on-a-Stick', onde você coloca o endereço IP?",
        answers: [
            { text: "Na interface física (ex: g0/0)", correct: false },
            { text: "Na subinterface (ex: g0/0.10)", correct: true },
            { text: "Na VLAN do switch", correct: false },
            { text: "No console", correct: false }
        ]
    },
    // BLOCO 4: Conceitos Avançados
    {
        question: "O que é uma Tabela de Roteamento?",
        answers: [
            { text: "Lista de endereços MAC", correct: false },
            { text: "Banco de dados para decisão de caminhos IP", correct: true },
            { text: "Tabela de usuários e senhas", correct: false },
            { text: "Log de erros do sistema", correct: false }
        ]
    },
    {
        question: "Quantos hosts utilizáveis existem em uma rede /24 (Classe C)?",
        answers: [
            { text: "256", correct: false },
            { text: "254", correct: true },
            { text: "65534", correct: false },
            { text: "128", correct: false }
        ]
    },
    {
        question: "Qual a função do protocolo ARP?",
        answers: [
            { text: "Atribuir IPs (DHCP)", correct: false },
            { text: "Traduzir IP para MAC", correct: true },
            { text: "Traduzir Nome para IP (DNS)", correct: false },
            { text: "Roteamento na internet", correct: false }
        ]
    },
    {
        question: "Para sair do modo usuário (>) para o modo privilegiado (#) no Cisco, digita-se:",
        answers: [
            { text: "configure terminal", correct: false },
            { text: "login", correct: false },
            { text: "enable", correct: true },
            { text: "exit", correct: false }
        ]
    },
    {
        question: "Qual comando mostra a configuração que está rodando atualmente na RAM?",
        answers: [
            { text: "show startup-config", correct: false },
            { text: "show ip route", correct: false },
            { text: "show running-config", correct: true },
            { text: "show flash", correct: false }
        ]
    },
    // BLOCO 5: Protocolos e Camadas Extras
    {
        question: "Na Camada de Aplicação, qual protocolo é usado para transferência de arquivos?",
        answers: [
            { text: "HTTP", correct: false },
            { text: "DNS", correct: false },
            { text: "FTP", correct: true },
            { text: "SMTP", correct: false }
        ]
    },
    {
        question: "Qual protocolo traduz nomes de domínio (ex: google.com) em IPs?",
        answers: [
            { text: "DHCP", correct: false },
            { text: "DNS", correct: true },
            { text: "SNMP", correct: false },
            { text: "SSH", correct: false }
        ]
    },
    {
        question: "Qual protocolo permite acesso remoto seguro (criptografado)?",
        answers: [
            { text: "Telnet", correct: false },
            { text: "SSH", correct: true },
            { text: "RDP", correct: false },
            { text: "Ping", correct: false }
        ]
    },
    {
        question: "Na Camada 6 (Apresentação), qual função é executada?",
        answers: [
            { text: "Roteamento", correct: false },
            { text: "Endereçamento físico", correct: false },
            { text: "Criptografia e compressão", correct: true },
            { text: "Controle de sessão", correct: false }
        ]
    },
    {
        question: "A Camada 5 (Sessão) é responsável por:",
        answers: [
            { text: "Transmitir bits", correct: false },
            { text: "Estabelecer e gerenciar diálogos entre aplicações", correct: true },
            { text: "Escolher a melhor rota", correct: false },
            { text: "Detectar erros", correct: false }
        ]
    },
    {
        question: "Como é chamado o PDU na Camada 2 (Enlace)?",
        answers: [
            { text: "Pacote", correct: false },
            { text: "Segmento", correct: false },
            { text: "Quadro (Frame)", correct: true },
            { text: "Bit", correct: false }
        ]
    },
    {
        question: "Como é chamado o PDU na Camada 4 (Transporte)?",
        answers: [
            { text: "Segmento", correct: true },
            { text: "Pacote", correct: false },
            { text: "Dado", correct: false },
            { text: "Bit", correct: false }
        ]
    },
    {
        question: "Qual é a faixa de IP Privado da Classe A?",
        answers: [
            { text: "192.168.0.0/16", correct: false },
            { text: "172.16.0.0/12", correct: false },
            { text: "10.0.0.0 a 10.255.255.255", correct: true },
            { text: "127.0.0.1", correct: false }
        ]
    },
    {
        question: "Qual é a faixa de IP Privado da Classe B?",
        answers: [
            { text: "10.0.0.0/8", correct: false },
            { text: "172.16.0.0 - 172.31.255.255", correct: true },
            { text: "192.168.0.0/16", correct: false },
            { text: "169.254.0.0/16", correct: false }
        ]
    },
    {
        question: "Em um endereço Classe C, quantos bytes identificam a Rede?",
        answers: [
            { text: "1 byte", correct: false },
            { text: "2 bytes", correct: false },
            { text: "3 bytes", correct: true },
            { text: "4 bytes", correct: false }
        ]
    },
    {
        question: "O que é o endereço de Broadcast?",
        answers: [
            { text: "O primeiro endereço da rede", correct: false },
            { text: "O último endereço da rede (fala com todos)", correct: true },
            { text: "O IP do Gateway", correct: false },
            { text: "Um IP de teste", correct: false }
        ]
    },
    {
        question: "Qual comando Cisco define o nome de uma VLAN?",
        answers: [
            { text: "description Vendas", correct: false },
            { text: "name Vendas", correct: true },
            { text: "title Vendas", correct: false },
            { text: "set name Vendas", correct: false }
        ]
    },
    {
        question: "Para ativar uma interface desligada, usa-se:",
        answers: [
            { text: "start", correct: false },
            { text: "up", correct: false },
            { text: "enable", correct: false },
            { text: "no shutdown", correct: true }
        ]
    },
    {
        question: "Qual protocolo é usado para envio de e-mails?",
        answers: [
            { text: "POP3", correct: false },
            { text: "IMAP", correct: false },
            { text: "SMTP", correct: true },
            { text: "SNMP", correct: false }
        ]
    },
    {
        question: "O que caracteriza o Roteamento Dinâmico?",
        answers: [
            { text: "Tabelas manuais", correct: false },
            { text: "Aprendizado automático de rotas via protocolos", correct: true },
            { text: "Não uso de IPs", correct: false },
            { text: "Rotas imutáveis", correct: false }
        ]
    },
    {
        question: "Qual destes é um protocolo de roteamento?",
        answers: [
            { text: "HTTP", correct: false },
            { text: "OSPF", correct: true },
            { text: "FTP", correct: false },
            { text: "DHCP", correct: false }
        ]
    },
    {
        question: "O prompt 'Switch(config)#' indica:",
        answers: [
            { text: "Modo Usuário", correct: false },
            { text: "Modo Privilegiado", correct: false },
            { text: "Modo de Configuração Global", correct: true },
            { text: "Modo de Interface", correct: false }
        ]
    },
    {
        question: "Qual a função do protocolo DHCP?",
        answers: [
            { text: "Roteamento", correct: false },
            { text: "Configuração automática de IPs nos hosts", correct: true },
            { text: "Tradução de nomes", correct: false },
            { text: "Segurança", correct: false }
        ]
    },
    {
        question: "O que são 'Domínios de Colisão'?",
        answers: [
            { text: "Redes inteiras", correct: false },
            { text: "Segmentos onde pacotes podem colidir (Switches separam isso)", correct: true },
            { text: "Áreas sem sinal", correct: false },
            { text: "Erros de cabo", correct: false }
        ]
    },
    {
        question: "Diferença visual do IPv6 para IPv4:",
        answers: [
            { text: "IPv6 usa pontos", correct: false },
            { text: "IPv6 usa hexadecimal e dois pontos (:)", correct: true },
            { text: "IPv6 é menor", correct: false },
            { text: "Não há diferença", correct: false }
        ]
    }
];

// --- VARIÁVEIS DE CONTROLE ---
let currentQuestionIndex = 0;
let score = 0;
let selectedButton = null; // Armazena qual botão o usuário clicou
let isConfirmed = false;   // Estado atual: Confirmado ou não

// --- ELEMENTOS DOM ---
const startScreen = document.getElementById('start-screen');
const gameScreen = document.getElementById('game-screen');
const resultScreen = document.getElementById('result-screen');
const questionElement = document.getElementById('question-text');
const answerButtonsElement = document.getElementById('answer-buttons');
const controlButton = document.getElementById('control-btn');
const progressBar = document.getElementById('progress-bar');
const currentQDisplay = document.getElementById('current-q');
const totalQDisplay = document.getElementById('total-q');
const scoreDisplay = document.getElementById('score');

// Se você não copiou as 40 questões, o script vai quebrar. 
// Certifique-se de preencher a array 'questions' acima!

function startGame() {
    startScreen.classList.add('hide');
    resultScreen.classList.add('hide');
    gameScreen.classList.remove('hide');
    
    // Se a lista de questões estiver vazia (caso você tenha esquecido de colar), evite erro
    if(questions.length <= 1) {
        alert("Atenção: Você precisa colar a lista de 40 questões no script.js!");
    }

    currentQuestionIndex = 0;
    score = 0;
    scoreDisplay.innerText = score;
    totalQDisplay.innerText = questions.length;
    
    setNextQuestion();
}

function setNextQuestion() {
    resetState();
    showQuestion(questions[currentQuestionIndex]);
    updateProgressBar();
    currentQDisplay.innerText = currentQuestionIndex + 1;
}

function showQuestion(question) {
    questionElement.innerText = question.question;

    question.answers.forEach(answer => {
        const button = document.createElement('button');
        button.innerText = answer.text;
        button.classList.add('btn-answer');
        
        // Salva se é correto no dataset, mas não mostra ainda
        if (answer.correct) {
            button.dataset.correct = "true";
        }
        
        button.addEventListener('click', selectAnswer);
        answerButtonsElement.appendChild(button);
    });
}

function resetState() {
    isConfirmed = false;
    selectedButton = null;
    
    // Reseta o botão de controle
    controlButton.innerText = "Confirmar Resposta";
    controlButton.classList.add('disabled');
    controlButton.disabled = true;
    controlButton.classList.remove('btn-next-mode'); // Remove estilo de próxima se tiver

    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

// 1. USUÁRIO CLICA EM UMA OPÇÃO (Apenas visual)
function selectAnswer(e) {
    if (isConfirmed) return; // Se já confirmou, não deixa trocar

    const clickedBtn = e.target;

    // Remove seleção visual de todos os outros botões
    Array.from(answerButtonsElement.children).forEach(btn => {
        btn.classList.remove('selected');
    });

    // Adiciona seleção ao clicado
    clickedBtn.classList.add('selected');
    selectedButton = clickedBtn;

    // Habilita o botão de confirmar
    controlButton.classList.remove('disabled');
    controlButton.disabled = false;
}

// 2. FUNÇÃO CENTRAL DO BOTÃO DE CONTROLE
function handleControlClick() {
    if (!isConfirmed) {
        // Se ainda não confirmou -> CONFIRMAR
        confirmAnswer();
    } else {
        // Se já confirmou -> PRÓXIMA
        nextQuestion();
    }
}

// 3. LÓGICA DE CONFIRMAÇÃO (Pinta verde/vermelho)
function confirmAnswer() {
    isConfirmed = true;
    
    const isCorrect = selectedButton.dataset.correct === "true";

    if (isCorrect) {
        score++;
        scoreDisplay.innerText = score;
    }

    // Aplica cores finais
    Array.from(answerButtonsElement.children).forEach(button => {
        button.disabled = true; // Bloqueia tudo
        
        // Sempre mostra qual era a correta
        if (button.dataset.correct === "true") {
            button.classList.add('correct');
        }
        
        // Se errou, pinta a selecionada de vermelho
        if (button === selectedButton && !isCorrect) {
            button.classList.add('wrong');
            button.classList.remove('selected'); // Remove o azul pra ficar vermelho
        }
    });

    // Muda o botão para "Próxima"
    if (questions.length > currentQuestionIndex + 1) {
        controlButton.innerText = "Próxima Questão ➜";
    } else {
        controlButton.innerText = "Ver Resultado Final 🏆";
    }
}

function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        setNextQuestion();
    } else {
        showResults();
    }
}

function updateProgressBar() {
    const progress = ((currentQuestionIndex) / questions.length) * 100;
    progressBar.style.width = `${progress}%`;
}

function showResults() {
    gameScreen.classList.add('hide');
    resultScreen.classList.remove('hide');

    document.getElementById('final-score').innerText = score;
    document.getElementById('final-total').innerText = questions.length;

    const percentage = (score / questions.length) * 100;
    const msg = document.getElementById('result-message');

    if (percentage === 100) msg.innerText = "Lendário! Você destruiu esse quiz!";
    else if (percentage >= 70) msg.innerText = "Mandou muito bem! Conhecimento sólido.";
    else msg.innerText = "Bora estudar mais os slides e tentar de novo!";
}

function restartGame() {
    startGame();
}