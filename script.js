document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. ACCORDION INTERATIVO (BENEFÍCIOS DA IA)
       ========================================================================== */
    const headers = document.querySelectorAll('.accordion-header');

    headers.forEach(header => {
        header.addEventListener('click', () => {
            const painel = header.nextElementSibling;
            const estaAtivo = header.getAttribute('aria-expanded') === 'true';

            // Fechar todos os painéis abertos (efeito sanfona único)
            headers.forEach(outroHeader => {
                outroHeader.setAttribute('aria-expanded', 'false');
                const outroPainel = outroHeader.nextElementSibling;
                outroPainel.style.maxHeight = null;
                outroPainel.setAttribute('hidden', 'true');
            });

            // Alternar estado atual
            if (!estaAtivo) {
                header.setAttribute('aria-expanded', 'true');
                painel.removeAttribute('hidden');
                painel.style.maxHeight = painel.scrollHeight + "px";
            }
        });
    });


    /* ==========================================================================
       2. RECURSOS DE ACESSIBILIDADE FLUTUANTE
       ========================================================================== */
    const acessibilidadeToggle = document.querySelector('.acessibilidade-toggle');
    const acessibilidadeContainer = document.querySelector('.acessibilidade-container');
    const btnAumentarFonte = document.getElementById('btn-aumentar-fonte');
    const btnDiminuirFonte = document.getElementById('btn-diminuir-fonte');
    const btnAlternarTema = document.getElementById('btn-alternar-tema');
    const btnOuvirVoz = document.getElementById('btn-ouvir-voz');
    const btnPararVoz = document.getElementById('btn-parar-voz');

    // Menu Toggle
    acessibilidadeToggle.addEventListener('click', () => {
        const expandido = acessibilidadeContainer.classList.toggle('ativo');
        acessibilidadeToggle.setAttribute('aria-expanded', expandido);
    });

    // Controle de Tamanho de Fonte
    let estadoFonte = 0; // 0 = normal, 1 = grande, 2 = gigante
    btnAumentarFonte.addEventListener('click', () => {
        if (estadoFonte === 0) {
            document.body.classList.add('tamanho-grande');
            estadoFonte = 1;
        } else if (estadoFonte === 1) {
            document.body.classList.remove('tamanho-grande');
            document.body.classList.add('tamanho-gigante');
            estadoFonte = 2;
        }
    });

    btnDiminuirFonte.addEventListener('click', () => {
        if (estadoFonte === 2) {
            document.body.classList.remove('tamanho-gigante');
            document.body.classList.add('tamanho-grande');
            estadoFonte = 1;
        } else if (estadoFonte === 1) {
            document.body.classList.remove('tamanho-grande');
            estadoFonte = 0;
        }
    });

    // Alternador de Tema (Dark/Light)
    btnAlternarTema.addEventListener('click', () => {
        document.body.classList.toggle('modo-claro');
    });

    /* ==========================================================================
       3. API DE SÍNTESE DE VOZ (SPEECH SYNTHESIS)
       ========================================================================== */
    let sinteseUtterance = null;
    const conteudoParaLeitura = document.getElementById('leitura-conteudo');

    btnOuvirVoz.addEventListener('click', () => {
        // Evita sobreposição de vozes
        window.speechSynthesis.cancel();

        // Extrai puramente o conteúdo textual dos parágrafos e títulos principais
        // ignorando deliberadamente formulários, botões ou o menu flutuante.
        const elementosTexto = conteudoParaLeitura.querySelectorAll('p, h2, h3, strong, em');
        let textoCompleto = '';
        elementosTexto.forEach(el => {
            textoCompleto += el.innerText + '. ';
        });

        sinteseUtterance = new SpeechSynthesisUtterance(textoCompleto);
        sinteseUtterance.lang = 'pt-BR';
        sinteseUtterance.rate = 1.0;

        sinteseUtterance.onstart = () => {
            btnOuvirVoz.disabled = true;
            btnPararVoz.disabled = false;
        };

        sinteseUtterance.onend = () => {
            btnOuvirVoz.disabled = false;
            btnPararVoz.disabled = true;
        };

        sinteseUtterance.onerror = () => {
            btnOuvirVoz.disabled = false;
            btnPararVoz.disabled = true;
        };

        window.speechSynthesis.speak(sinteseUtterance);
    });

    btnPararVoz.addEventListener('click', () => {
        window.speechSynthesis.cancel();
        btnOuvirVoz.disabled = false;
        btnPararVoz.disabled = true;
    });


    /* ==========================================================================
       4. LOGICA DO FORMULÁRIO DE INSCRIÇÃO DO SEMINÁRIO
       ========================================================================== */
    const formSeminario = document.getElementById('form-seminario');
    const msgSucessoForm = document.getElementById('mensagem-sucesso-form');

    formSeminario.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Simulação de envio seguro de dados
        const dadosForm = {
            nome: document.getElementById('nome').value,
            email: document.getElementById('email').value,
            cidade: document.getElementById('cidade').value,
            estado: document.getElementById('estado').value,
            pais: document.getElementById('pais').value
        };

        console.log('Inscrição no Seminário AgroFuturo realizada:', dadosForm);

        // Feedback visual
        msgSucessoForm.removeAttribute('hidden');
        formSeminario.reset();

        setTimeout(() => {
            msgSucessoForm.setAttribute('hidden', 'true');
        }, 5000);
    });


    /* ==========================================================================
       5. ÁREA DE INTERAÇÃO (COMENTÁRIOS)
       ========================================================================== */
    const formComentario = document.getElementById('form-comentario');
    const txtComentario = document.getElementById('txt-comentario');
    const listaComentarios = document.getElementById('lista-comentarios');

    formComentario.addEventListener('submit', (e) => {
        e.preventDefault();

        const texto = txtComentario.value.trim();
        if (texto === '') return;

        // Criar elemento de comentário dinâmico
        const novoComentario = document.createElement('div');
        novoComentario.classList.add('comentario-item');
        
        const dataAtual = new Date().toLocaleDateString('pt-BR', {
            hour: '2-digit',
            minute: '2-digit'
        });

        novoComentario.innerHTML = `
            <p>${texto}</p>
            <span class="comentario-data">Postado em ${dataAtual}</span>
        `;

        // Inserir no topo da lista
        listaComentarios.insertBefore(novoComentario, listaComentarios.firstChild);
        
        // Resetar campo
        txtComentario.value = '';
    });
});