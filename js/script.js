/* =================================================================
   Portfólio — Murilo Henrique Kolling
   JavaScript puro (sem frameworks/bibliotecas).

   Funcionalidades:
   1. Menu responsivo (hambúrguer) para celulares
   2. Destaque do item do menu conforme a seção visível
   3. Cálculo automático da idade e do ano no rodapé
   4. Validação do formulário de contato + simulação de envio (modal)
   ================================================================= */

// Espera o HTML carregar por completo antes de manipular os elementos
document.addEventListener('DOMContentLoaded', function () {

  /* ---------- 1. MENU RESPONSIVO (HAMBÚRGUER) ---------- */
  const botaoMenu = document.getElementById('menuToggle');
  const menu = document.getElementById('menu');
  const linksMenu = document.querySelectorAll('.menu__link');

  // Abre ou fecha o menu e atualiza os atributos de acessibilidade
  function alternarMenu(abrir) {
    menu.classList.toggle('aberto', abrir);
    botaoMenu.classList.toggle('aberto', abrir);
    botaoMenu.setAttribute('aria-expanded', abrir);
    botaoMenu.setAttribute('aria-label', abrir ? 'Fechar menu' : 'Abrir menu');
  }

  botaoMenu.addEventListener('click', function () {
    alternarMenu(!menu.classList.contains('aberto'));
  });

  // Ao clicar em um link, fecha o menu (útil no celular)
  linksMenu.forEach(function (link) {
    link.addEventListener('click', function () {
      alternarMenu(false);
    });
  });


  /* ---------- 2. DESTAQUE DO LINK ATIVO NO MENU ---------- */
  // IntersectionObserver avisa quando uma seção entra/sai da área visível
  const secoes = document.querySelectorAll('main section[id]');

  const observadorSecoes = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
      if (entrada.isIntersecting) {
        const id = entrada.target.id;
        linksMenu.forEach(function (link) {
          // Marca como ativo apenas o link que aponta para a seção visível
          link.classList.toggle('ativo', link.getAttribute('href') === '#' + id);
        });
      }
    });
  }, {
    // Considera "visível" a seção que ocupa a faixa central da tela
    rootMargin: '-45% 0px -50% 0px'
  });

  secoes.forEach(function (secao) {
    observadorSecoes.observe(secao);
  });


  /* ---------- 3. IDADE E ANO AUTOMÁTICOS ---------- */
  // Calcula a idade a partir da data de nascimento (26/04/2006)
  function calcularIdade(dataNascimento) {
    const hoje = new Date();
    let idade = hoje.getFullYear() - dataNascimento.getFullYear();
    const mes = hoje.getMonth() - dataNascimento.getMonth();
    // Se ainda não fez aniversário este ano, subtrai 1
    if (mes < 0 || (mes === 0 && hoje.getDate() < dataNascimento.getDate())) {
      idade--;
    }
    return idade;
  }

  // Mês em JavaScript começa em 0, por isso abril = 3
  document.getElementById('idade').textContent = '(' + calcularIdade(new Date(2006, 3, 26)) + ' anos)';
  document.getElementById('anoAtual').textContent = new Date().getFullYear();


  /* ---------- 4. FORMULÁRIO DE CONTATO ---------- */
  const formulario = document.getElementById('formContato');
  const campoNome = document.getElementById('nome');
  const campoEmail = document.getElementById('email');
  const campoMensagem = document.getElementById('mensagem');

  const modal = document.getElementById('modal');
  const botaoFecharModal = document.getElementById('modalFechar');

  // Expressão regular para validar o formato usuario@dominio.com
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  // Mostra (ou limpa) a mensagem de erro de um campo
  function definirErro(campo, idErro, mensagem) {
    document.getElementById(idErro).textContent = mensagem;
    campo.parentElement.classList.toggle('invalido', mensagem !== '');
  }

  // Valida todos os campos e retorna true se estiver tudo certo
  function validarFormulario() {
    let valido = true;
    const nome = campoNome.value.trim();       // trim() remove espaços extras
    const email = campoEmail.value.trim();
    const mensagem = campoMensagem.value.trim();

    // Nome: obrigatório, mínimo de 3 caracteres
    if (nome === '') {
      definirErro(campoNome, 'erroNome', 'Por favor, informe seu nome.');
      valido = false;
    } else if (nome.length < 3) {
      definirErro(campoNome, 'erroNome', 'O nome deve ter pelo menos 3 caracteres.');
      valido = false;
    } else {
      definirErro(campoNome, 'erroNome', '');
    }

    // E-mail: obrigatório e com formato válido
    if (email === '') {
      definirErro(campoEmail, 'erroEmail', 'Por favor, informe seu e-mail.');
      valido = false;
    } else if (!regexEmail.test(email)) {
      definirErro(campoEmail, 'erroEmail', 'Informe um e-mail válido (ex.: usuario@dominio.com).');
      valido = false;
    } else {
      definirErro(campoEmail, 'erroEmail', '');
    }

    // Mensagem: obrigatória, mínimo de 10 caracteres
    if (mensagem === '') {
      definirErro(campoMensagem, 'erroMensagem', 'Por favor, escreva uma mensagem.');
      valido = false;
    } else if (mensagem.length < 10) {
      definirErro(campoMensagem, 'erroMensagem', 'A mensagem deve ter pelo menos 10 caracteres.');
      valido = false;
    } else {
      definirErro(campoMensagem, 'erroMensagem', '');
    }

    return valido;
  }

  // Envio do formulário
  formulario.addEventListener('submit', function (evento) {
    // Impede o envio real (recarregaria a página); o envio é apenas simulado
    evento.preventDefault();

    if (!validarFormulario()) {
      // Coloca o foco no primeiro campo com erro para facilitar a correção
      const primeiroErro = formulario.querySelector('.invalido input, .invalido textarea');
      if (primeiroErro) primeiroErro.focus();
      return;
    }

    // Personaliza a mensagem do modal com o primeiro nome digitado
    const primeiroNome = campoNome.value.trim().split(' ')[0];
    document.getElementById('modalTexto').textContent =
      'Obrigado pelo contato, ' + primeiroNome + '! Responderei o mais breve possível.';

    // Simulação do envio: limpa os campos e mostra o modal de confirmação
    formulario.reset();
    abrirModal();
  });

  // Remove o erro de um campo assim que o usuário começa a corrigi-lo
  [campoNome, campoEmail, campoMensagem].forEach(function (campo) {
    campo.addEventListener('input', function () {
      if (campo.parentElement.classList.contains('invalido')) {
        validarFormulario();
      }
    });
  });

  /* Funções do modal */
  function abrirModal() {
    modal.hidden = false;
    botaoFecharModal.focus();
  }

  function fecharModal() {
    modal.hidden = true;
  }

  botaoFecharModal.addEventListener('click', fecharModal);

  // Fecha o modal ao clicar fora da caixa
  modal.addEventListener('click', function (evento) {
    if (evento.target === modal) fecharModal();
  });

  // Fecha o modal (e o menu) com a tecla Esc
  document.addEventListener('keydown', function (evento) {
    if (evento.key === 'Escape') {
      fecharModal();
      alternarMenu(false);
    }
  });
});
