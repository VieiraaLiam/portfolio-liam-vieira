// ============================================
// ESPERA O HTML CARREGAR COMPLETAMENTE
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    console.log("✅ JavaScript carregado com sucesso!");
    
    let contadorGlobal = 0;
    const contadorElemento = document.getElementById('contadorCliques');
    
    // ========================================
    // FUNCIONALIDADE 1: MENSAGEM SURPRESA
    // ========================================
    const btnMensagem = document.getElementById('btn-mensagem');
    if (btnMensagem) {
        btnMensagem.addEventListener('click', function() {
            const mensagemDiv = document.getElementById('mensagemSurpresa');
            if (mensagemDiv) {
                mensagemDiv.textContent = '🎉 Parabéns! Você descobriu a mensagem secreta!';
                mensagemDiv.style.display = 'block';
                
                setTimeout(() => {
                    mensagemDiv.style.display = 'none';
                }, 3000);
            }
            
            contadorGlobal++;
            if (contadorElemento) contadorElemento.textContent = contadorGlobal;
        });
    }
    
    // ========================================
    // FUNCIONALIDADE 2: DETALHES DOS PROJETOS
    // ========================================
    window.mostrarDetalhe = function(projeto) {
        const detalheDiv = document.getElementById('detalheProjeto');
        if (detalheDiv) {
            let mensagem = '';
            
            switch(projeto) {
                case 'minha-th':
                    mensagem = '💜 Minha TH: auxilia os usuários a ter mais controle das aplicações da transição hormonal, com calendário, lembretes e integração com Google Agenda.';
                    break;
                case 'todo':
                    mensagem = '✅ To-Do List: Adicione e remova tarefas do seu dia a dia.';
                    break;
                case 'responsivo':
                    mensagem = '📱 Design Responsivo: Adapta-se a diferentes tamanhos de tela para uma experiência perfeita.';
                    break;
                default:
                    mensagem = '📌 Projeto em desenvolvimento!';
            }
            
            detalheDiv.textContent = mensagem;
            detalheDiv.style.display = 'block';
            
            contadorGlobal++;
            if (contadorElemento) contadorElemento.textContent = contadorGlobal;
            
            setTimeout(() => {
                detalheDiv.style.display = 'none';
            }, 4000);
        }
    };
    
    // ========================================
    // FUNCIONALIDADE 3: VALIDAÇÃO DE FORMULÁRIO
    // ========================================
    const form = document.getElementById('formContato');  // ← CORRIGIDO!
    if (form) {
        form.addEventListener('submit', function(event) {
            event.preventDefault();
            
            let isValid = true;
            
            // Valida Nome
            const nome = document.getElementById('nome');
            const erroNome = document.getElementById('erroNome');
            if (nome) {
                if (nome.value.trim() === '') {
                    erroNome.textContent = 'Por favor, insira seu nome.';
                    isValid = false;
                } else if (nome.value.trim().length < 3) {
                    erroNome.textContent = 'O nome deve conter pelo menos 3 caracteres.';
                    isValid = false;
                } else {
                    erroNome.textContent = '';
                }
            }
            
            // Valida Email
            const email = document.getElementById('email');
            const erroEmail = document.getElementById('erroEmail');
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (email) {
                if (email.value.trim() === '') {
                    erroEmail.textContent = 'Por favor, insira seu email.';
                    isValid = false;
                } else if (!emailRegex.test(email.value)) {
                    erroEmail.textContent = 'Por favor, insira um email válido (exemplo@dominio.com).';
                    isValid = false;
                } else {
                    erroEmail.textContent = '';
                }
            }
            
            // Valida Mensagem
            const mensagem = document.getElementById('mensagem');
            const erroMensagem = document.getElementById('erroMensagem');
            if (mensagem) {
                if (mensagem.value.trim() === '') {
                    erroMensagem.textContent = 'Por favor, insira uma mensagem.';
                    isValid = false;
                } else if (mensagem.value.trim().length < 10) {
                    erroMensagem.textContent = 'A mensagem deve conter pelo menos 10 caracteres.';
                    isValid = false;
                } else {
                    erroMensagem.textContent = '';
                }
            }
            
            // Se tudo estiver válido
            if (isValid) {
                const mensagemEnvio = document.getElementById('mensagemEnvio');
                if (mensagemEnvio) {
                    mensagemEnvio.textContent = '✅ Mensagem enviada com sucesso! Obrigado pelo contato!';
                    mensagemEnvio.style.display = 'block';
                }
                
                contadorGlobal++;
                if (contadorElemento) contadorElemento.textContent = contadorGlobal;
                
                form.reset();
                
                setTimeout(() => {
                    if (mensagemEnvio) mensagemEnvio.style.display = 'none';
                }, 5000);
            }
        });
    }
    
    // ========================================
    // FUNCIONALIDADE 4: LIMPAR FORMULÁRIO
    // ========================================
    const btnLimpar = document.getElementById('btnLimpar');
    if (btnLimpar) {
        btnLimpar.addEventListener('click', function() {
            const form = document.getElementById('formContato');
            if (form) form.reset();
            
            document.getElementById('erroNome').textContent = '';
            document.getElementById('erroEmail').textContent = '';
            document.getElementById('erroMensagem').textContent = '';
            
            contadorGlobal++;
            if (contadorElemento) contadorElemento.textContent = contadorGlobal;
        });
    }
    
    // ========================================
    // FUNCIONALIDADE 5: CLICAR NO RODAPÉ
    // ========================================
    const footer = document.querySelector('footer');
    if (footer) {
        footer.addEventListener('click', function() {
            document.body.style.backgroundColor = '#e0e0e0';
            setTimeout(() => {
                document.body.style.backgroundColor = '#f4f4f4';
            }, 1000);
            
            contadorGlobal++;
            if (contadorElemento) contadorElemento.textContent = contadorGlobal;
        });
    }
    
    console.log("✅ Todas as funcionalidades carregadas!");
});