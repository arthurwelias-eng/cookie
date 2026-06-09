// Banco de dados criptográfico simulado da agência espacial
const ASTRONAUTA_VALIDO = "admin";
const CODIGO_VALIDO = "123";

/**
 * 🛰️ FUNÇÃO PARA GERAR UM COOKIE NATIVO
 * Grava uma string padronizada estruturada como: nome=valor; expires=data; path=/
 */
function injetarCriptochip(nome, valor, segundos) {
    let validade = "";
    if (segundos) {
        const data = new Date();
        // Adiciona os segundos ao horário atual convertendo para milissegundos
        data.setTime(data.getTime() + (segundos * 1000));
        validade = "; expires=" + data.toUTCString();
    }
    // Aplica o cookie com parâmetros básicos de segurança moderna (SameSite)
    document.cookie = nome + "=" + (valor || "") + validade + "; path=/; SameSite=Lax";
}

/**
 * 🛰️ FUNÇÃO PARA EXTRAIR O COOKIE SALVO
 * Varre o repositório de texto bruto do navegador em busca do cookie específico
 */
function lerCriptochip(nome) {
    const alvo = nome + "=";
    const todosCookies = document.cookie.split(';');
    
    for (let i = 0; i < todosCookies.length; i++) {
        let c = todosCookies[i];
        while (c.charAt(0) === ' ') {
            c = c.substring(1, c.length);
        }
        if (c.indexOf(alvo) === 0) {
            return c.substring(alvo.length, c.length);
        }
    }
    return null;
}

/**
 * 🛰️ FUNÇÃO PARA DELETAR O COOKIE
 * Força a expiração do cookie aplicando uma contagem negativa
 */
function destruirCriptochip(nome) {
    document.cookie = nome + '=; Max-Age=-99999999; path=/; SameSite=Lax';
}

// Mecanismos de Manipulação de Telas (Interface)
const loginSection = document.getElementById('login-section');
const dashboardSection = document.getElementById('dashboard-section');
const loginForm = document.getElementById('login-form');
const errorMessage = document.getElementById('error-message');
const userDisplay = document.getElementById('user-display');
const logoutBtn = document.getElementById('logout-btn');

// Varredura de Segurança: Lê os cookies do navegador para saber onde posicionar o usuário
function diagnosticoDeSeguranca() {
    const sessaoAstronauta = lerCriptochip("token_estelar");

    if (sessaoAstronauta) {
        // Cookie detectado -> Garante acesso à cabine de comando
        userDisplay.textContent = sessaoAstronauta.toUpperCase();
        loginSection.classList.add('hidden');
        dashboardSection.classList.remove('hidden');
    } else {
        // Cookie ausente ou expirado -> Bloqueia na tela de login
        dashboardSection.classList.add('hidden');
        loginSection.classList.remove('hidden');
    }
}

// Ouvinte de envio do formulário (Tentativa de decolagem)
loginForm.addEventListener('submit', (evento) => {
    evento.preventDefault();
    errorMessage.classList.add('hidden');

    const usuarioPreenchido = document.getElementById('username').value;
    const senhaPreenchida = document.getElementById('password').value;

    if (usuarioPreenchido === ASTRONAUTA_VALIDO && senhaPreenchida === CODIGO_VALIDO) {
        // Sucesso: Injeta o cookie "token_estelar" configurado para durar 60 segundos
        injetarCriptochip("token_estelar", usuarioPreenchido, 60);
        diagnosticoDeSeguranca();
    } else {
        // Falha nas credenciais
        errorMessage.textContent = "❌ ACESSO NEGADO: Credenciais não registradas na base estelar.";
        errorMessage.classList.remove('hidden');
    }
});

// Ouvinte do botão de ejeção (Logout)
logoutBtn.addEventListener('click', () => {
    destruirCriptochip("token_estelar");
    loginForm.reset(); // Limpa as caixas de texto
    diagnosticoDeSeguranca();
});

// Executa a checagem no exato milissegundo em que a página carrega
diagnosticoDeSeguranca();