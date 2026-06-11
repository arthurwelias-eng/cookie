// Banco de dados criptográfico simulado da agência espacial (usuário e senha válidos)
const ASTRONAUTA_VALIDO = "admin";
// Código válido de acesso para simulação
const CODIGO_VALIDO = "123";

// Comentário: Função responsável por criar/injetar um cookie no navegador
/**
 * 🛰️ FUNÇÃO PARA GERAR UM COOKIE NATIVO
 * Grava uma string padronizada estruturada como: nome=valor; expires=data; path=/
 */
function injetarCriptochip(nome, valor, segundos) {
    // Inicializa a string de validade vazia
    let validade = "";
    // Se foi passado um tempo em segundos, calcula a data de expiração
    if (segundos) {
        const data = new Date();
        // Adiciona os segundos ao horário atual convertendo para milissegundos
        data.setTime(data.getTime() + (segundos * 1000));
        // Converte para formato UTC adequado para o atributo expires
        validade = "; expires=" + data.toUTCString();
    }
    // Aplica o cookie com parâmetros básicos de segurança moderna (SameSite)
    document.cookie = nome + "=" + (valor || "") + validade + "; path=/; SameSite=Lax";
}

// Comentário: Função que lê um cookie específico pelo nome
/**
 * 🛰️ FUNÇÃO PARA EXTRAIR O COOKIE SALVO
 * Varre o repositório de texto bruto do navegador em busca do cookie específico
 */
function lerCriptochip(nome) {
    // Prefixo que buscamos dentro da string document.cookie
    const alvo = nome + "=";
    // Separa todos os cookies em um array
    const todosCookies = document.cookie.split(';');
    
    // Percorre cada cookie em busca do nome desejado
    for (let i = 0; i < todosCookies.length; i++) {
        let c = todosCookies[i];
        // Remove espaço inicial, se houver
        while (c.charAt(0) === ' ') {
            c = c.substring(1, c.length);
        }
        // Verifica se o cookie atual começa com o nome alvo
        if (c.indexOf(alvo) === 0) {
            // Retorna apenas o valor do cookie
            return c.substring(alvo.length, c.length);
        }
    }
    // Retorna null se não encontrou o cookie
    return null;
}

// Comentário: Função que deleta um cookie forçando expiração imediata
/**
 * 🛰️ FUNÇÃO PARA DELETAR O COOKIE
 * Força a expiração do cookie aplicando uma contagem negativa
 */
function destruirCriptochip(nome) {
    // Define Max-Age negativo para remover o cookie
    document.cookie = nome + '=; Max-Age=-99999999; path=/; SameSite=Lax';
}

// Mecanismos de Manipulação de Telas (Interface): captura referências dos elementos DOM que existem na página de login
const loginForm = document.getElementById('login-form');
const errorMessage = document.getElementById('error-message');
const showRegister = document.getElementById('show-register');
const registerForm = document.getElementById('register-form');
const registerMessage = document.getElementById('register-message');

// Funções de gerenciamento de usuários salvos localmente
function getUsuariosRegistrados() {
    const raw = localStorage.getItem('usuarios');
    try {
        return raw ? JSON.parse(raw) : {};
    } catch (e) {
        return {};
    }
}

function salvarUsuario(usuario, senha) {
    const usuarios = getUsuariosRegistrados();
    usuarios[usuario] = senha;
    localStorage.setItem('usuarios', JSON.stringify(usuarios));
}

function usuarioExiste(usuario) {
    const usuarios = getUsuariosRegistrados();
    return Object.prototype.hasOwnProperty.call(usuarios, usuario);
}

function validarCredenciaisRegistradas(usuario, senha) {
    const usuarios = getUsuariosRegistrados();
    return usuarios[usuario] && usuarios[usuario] === senha;
}

// Varredura de Segurança: se houver cookie de sessão, redireciona para o menu
function diagnosticoDeSeguranca() {
    // Tenta ler o cookie de sessão chamado token_estelar
    const sessaoAstronauta = lerCriptochip("token_estelar");
    // Se estivermos na página de login (o formulário existe) e houver sessão,
    // redireciona automaticamente para o menu. Em outras páginas não redireciona.
    if (sessaoAstronauta && loginForm) {
        window.location.href = 'menu.html';
    }
    // Caso não haja cookie, permanece na página de login
}

// Ouvinte de envio do formulário (Tentativa de decolagem): injeta cookie e redireciona
if (loginForm) {
    loginForm.addEventListener('submit', (evento) => {
        // Evita que o formulário faça o submit padrão (recarregar a página)
        evento.preventDefault();
        // Esconde qualquer mensagem de erro anterior
        errorMessage.classList.add('hidden');

        // Captura valores atualizados dos campos de entrada
        const usuarioPreenchido = document.getElementById('username').value;
        const senhaPreenchida = document.getElementById('password').value;

        // Verifica credenciais: primeiro contra os valores simulados, depois contra usuários registrados
        if (usuarioPreenchido === ASTRONAUTA_VALIDO && senhaPreenchida === CODIGO_VALIDO
            || validarCredenciaisRegistradas(usuarioPreenchido, senhaPreenchida)) {
            // Sucesso: Injeta o cookie "token_estelar" configurado para durar 60 segundos
            injetarCriptochip("token_estelar", usuarioPreenchido, 60);
            // Redireciona para o menu principal
            window.location.href = 'menu.html';
        } else {
            // Falha nas credenciais: exibe mensagem de erro ao usuário
            errorMessage.textContent = "❌ ACESSO NEGADO: Credenciais não registradas na base estelar.";
            errorMessage.classList.remove('hidden');
        }
    });
}

// Executa a checagem no carregamento da página
diagnosticoDeSeguranca();

// Lógica do formulário de registro (se presente na página de login)
if (showRegister) {
    showRegister.addEventListener('click', (e) => {
        e.preventDefault();
        if (registerForm) registerForm.classList.toggle('hidden');
        if (registerMessage) { registerMessage.classList.add('hidden'); registerMessage.textContent = ''; }
    });
}

if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const novoUsuario = document.getElementById('reg-username').value.trim();
        const novaSenha = document.getElementById('reg-password').value.trim();

        // Validações simples de cliente
        if (novoUsuario.length < 3 || novaSenha.length < 3) {
            registerMessage.textContent = 'Usuário e senha devem ter ao menos 3 caracteres.';
            registerMessage.classList.remove('hidden');
            return;
        }
        if (usuarioExiste(novoUsuario) || novoUsuario === ASTRONAUTA_VALIDO) {
            registerMessage.textContent = 'Este nome de astronauta já existe. Escolha outro.';
            registerMessage.classList.remove('hidden');
            return;
        }

        // Salva usuário e faz login automático
        salvarUsuario(novoUsuario, novaSenha);
        injetarCriptochip('token_estelar', novoUsuario, 60);
        // Redireciona para o menu principal após registro
        window.location.href = 'menu.html';
    });
}

// ✨ FUNÇÃO PARA APLICAR TEMA CLARO/ESCURO EM QUALQUER PÁGINA
function aplicarTema(tema) {
    const body = document.body;
    const cards = document.querySelectorAll('.space-card');
    const inputs = document.querySelectorAll('input, select, textarea');
    const preElements = document.querySelectorAll('pre');
    
    if (tema === 'light') {
        // Tema claro
        body.style.backgroundColor = '#f8fafc';
        body.style.color = '#0f1724';
        
        // Ajusta cards para tema claro
        cards.forEach(card => {
            card.style.backgroundColor = '#ffffff';
            card.style.borderColor = '#cbd5e1';
            card.style.color = '#0f1724';
        });
        
        // Ajusta inputs para tema claro
        inputs.forEach(input => {
            input.style.backgroundColor = '#ffffff';
            input.style.color = '#0f1724';
            input.style.borderColor = '#cbd5e1';
        });
        
        // Ajusta <pre> para tema claro
        preElements.forEach(pre => {
            pre.style.color = '#0f1724';
            pre.style.backgroundColor = '#f1f5f9';
        });
    } else {
        // Tema escuro (padrão)
        body.style.backgroundColor = '#030712';
        body.style.color = '#e2e8f0';
        
        // Ajusta cards para tema escuro
        cards.forEach(card => {
            card.style.backgroundColor = '#0f172a';
            card.style.borderColor = '#1e293b';
            card.style.color = '#e2e8f0';
        });
        
        // Ajusta inputs para tema escuro
        inputs.forEach(input => {
            input.style.backgroundColor = '#020617';
            input.style.color = '#e2e8f0';
            input.style.borderColor = '#1e293b';
        });
        
        // Ajusta <pre> para tema escuro
        preElements.forEach(pre => {
            pre.style.color = '#cbd5e1';
            pre.style.backgroundColor = '#0f172a';
        });
    }
    
    // Salva preferência em localStorage
    localStorage.setItem('tema_preferido', tema);
}