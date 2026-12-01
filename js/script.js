document.addEventListener('DOMContentLoaded', function () {

  // menu do celular
  const botaoMenu = document.getElementById('menuToggle');
  const menu = document.getElementById('menu');
  const linksMenu = document.querySelectorAll('.menu__link');

  function alternarMenu(abrir) {
    menu.classList.toggle('aberto', abrir);
    botaoMenu.classList.toggle('aberto', abrir);
    botaoMenu.setAttribute('aria-expanded', abrir);
    botaoMenu.setAttribute('aria-label', abrir ? 'Fechar menu' : 'Abrir menu');
  }

  botaoMenu.addEventListener('click', function () {
    alternarMenu(!menu.classList.contains('aberto'));
  });

  // fecha o menu quando clica num link
  linksMenu.forEach(function (link) {
    link.addEventListener('click', function () {
      alternarMenu(false);
    });
  });

  // marca no menu a secao que ta aparecendo
  const secoes = document.querySelectorAll('main section[id]');

  const observadorSecoes = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
      if (entrada.isIntersecting) {
        const id = entrada.target.id;
        linksMenu.forEach(function (link) {
          link.classList.toggle('ativo', link.getAttribute('href') === '#' + id);
        });
      }
    });
  }, {
    rootMargin: '-45% 0px -50% 0px'
  });

  secoes.forEach(function (secao) {
    observadorSecoes.observe(secao);
  });

  // idade e ano
  function calcularIdade(dataNascimento) {
    const hoje = new Date();
    let idade = hoje.getFullYear() - dataNascimento.getFullYear();
    const mes = hoje.getMonth() - dataNascimento.getMonth();
    // se ainda nao fez aniversario esse ano tira 1
    if (mes < 0 || (mes === 0 && hoje.getDate() < dataNascimento.getDate())) {
      idade--;
    }
    return idade;
  }

  // mes no js comeca no 0, entao abril eh 3
  document.getElementById('idade').textContent = '(' + calcularIdade(new Date(2006, 3, 26)) + ' anos)';
  document.getElementById('anoAtual').textContent = new Date().getFullYear();

  // formulario
  const formulario = document.getElementById('formContato');
  const campoNome = document.getElementById('nome');
  const campoEmail = document.getElementById('email');
  const campoMensagem = document.getElementById('mensagem');

  const modal = document.getElementById('modal');
  const botaoFecharModal = document.getElementById('modalFechar');

  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function definirErro(campo, idErro, mensagem) {
    document.getElementById(idErro).textContent = mensagem;
    campo.parentElement.classList.toggle('invalido', mensagem !== '');
  }

  function validarFormulario() {
    let valido = true;
    const nome = campoNome.value.trim();       // trim() remove espaços extras
    const email = campoEmail.value.trim();
    const mensagem = campoMensagem.value.trim();

    if (nome === '') {
      definirErro(campoNome, 'erroNome', 'Por favor, informe seu nome.');
      valido = false;
    } else if (nome.length < 3) {
      definirErro(campoNome, 'erroNome', 'O nome deve ter pelo menos 3 caracteres.');
      valido = false;
    } else {
      definirErro(campoNome, 'erroNome', '');
    }

    if (email === '') {
      definirErro(campoEmail, 'erroEmail', 'Por favor, informe seu e-mail.');
      valido = false;
    } else if (!regexEmail.test(email)) {
      definirErro(campoEmail, 'erroEmail', 'Informe um e-mail válido (ex.: usuario@dominio.com).');
      valido = false;
    } else {
      definirErro(campoEmail, 'erroEmail', '');
    }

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

  formulario.addEventListener('submit', function (evento) {
    // nao deixa recarregar a pagina
    evento.preventDefault();

    if (!validarFormulario()) {
      const primeiroErro = formulario.querySelector('.invalido input, .invalido textarea');
      if (primeiroErro) primeiroErro.focus();
      return;
    }

    const primeiroNome = campoNome.value.trim().split(' ')[0];
    document.getElementById('modalTexto').textContent =
      'Obrigado pelo contato, ' + primeiroNome + '! Responderei o mais breve possível.';

    // "envia" (eh so simulacao) e mostra o modal
    formulario.reset();
    abrirModal();
  });

  [campoNome, campoEmail, campoMensagem].forEach(function (campo) {
    campo.addEventListener('input', function () {
      if (campo.parentElement.classList.contains('invalido')) {
        validarFormulario();
      }
    });
  });

  // modal
  function abrirModal() {
    modal.hidden = false;
    botaoFecharModal.focus();
  }

  function fecharModal() {
    modal.hidden = true;
  }

  botaoFecharModal.addEventListener('click', fecharModal);

  modal.addEventListener('click', function (evento) {
    if (evento.target === modal) fecharModal();
  });

  // fecha com esc
  document.addEventListener('keydown', function (evento) {
    if (evento.key === 'Escape') {
      fecharModal();
      alternarMenu(false);
    }
  });
});
