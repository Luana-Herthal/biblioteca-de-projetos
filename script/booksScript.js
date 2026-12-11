const temasLivros = {
  padrao: {
    icone: './img/icon.jpeg'
  },
  verde: {
    mesa: '#133014',
    papel: '#defad0',
    texto: '#333333',
    titulo: '#22d72e',
    dobra: 'rgba(0, 0, 0, 0.12)',
    capa: "url('../img/capaVerde.jpg')",
    contracapa: "url('../img/capaVerde.jpg')",
    textoCapa: '#f8e7c1',
    icone: '../img/capaVerde.jpg'
  },
  azul: {
    mesa: '#030d32',
    papel: '#9295f3',
    texto: '#2c2f35',
    titulo: '#0d5063',
    dobra: 'rgba(255, 255, 255, 0.15)',
    capa: "url('../img/capaAzul.jpg')",
    contracapa: "url('../img/capaAzul.jpg')",
    textoCapa: '#f8e7c1',
    icone: '../img/capaAzul.jpg'
  },
  vermelho: {
    mesa: '#7d0303',
    papel: '#f7a9a9',
    texto: '#1d1212',
    titulo: '#f61313',
    dobra: 'rgba(20, 82, 36, 0.18)',
    capa: "url('../img/capaVermelha.jpg')",
    contracapa: "url('../img/capaVermelha.jpg')",
    textoCapa: '#f8e7c1',
    icone: '../img/capaVermelha.jpg'
  },
  marrom: {
    mesa: '#261e10',
    papel: '#a8a396',
    texto: '#2a260f',
    titulo: '#7c5009',
    dobra: 'rgba(106, 27, 154, 0.18)',
    capa: "url('../img/capaMarrom.jpg')",
    contracapa: "url('../img/capaMarrom.jpg')",
    textoCapa: '#f8e7c1',
    icone: '../img/capaMarrom.jpg'
  },
  roxo: {
    mesa: '#260a44',
    papel: '#ccb5e6',
    texto: '#1e143b',
    titulo: '#59127a',
    dobra: 'rgba(59, 38, 20, 0.2)',
    capa: "url('../img/capaRoxa.jpg')",
    contracapa: "url('../img/capaRoxa.jpg')",
    textoCapa: '#f8e7c1',
    icone: '../img/capaRoxa.jpg'
  }
};

function aplicarIconeDaPagina(caminhoIcone) {
  if (!caminhoIcone) return;

  let linkIcone = document.querySelector("link[rel~='icon']");
  if (!linkIcone) {
    linkIcone = document.createElement('link');
    linkIcone.rel = 'icon';
    document.head.appendChild(linkIcone);
  }

  linkIcone.href = caminhoIcone;
}

function aplicarTemaDoLivro() {
  const temaEscolhido = document.body.getAttribute('data-tema') || 'padrao';
  const paleta = temasLivros[temaEscolhido];

  if (paleta) {
    const root = document.documentElement;
    if (paleta.mesa) root.style.setProperty('--cor-mesa', paleta.mesa);
    if (paleta.papel) root.style.setProperty('--cor-papel', paleta.papel);
    if (paleta.texto) root.style.setProperty('--cor-texto', paleta.texto);
    if (paleta.titulo) root.style.setProperty('--cor-titulo', paleta.titulo);
    if (paleta.dobra) root.style.setProperty('--cor-dobra', paleta.dobra);
    if (paleta.capa) root.style.setProperty('--img-capa', paleta.capa);
    if (paleta.contracapa) root.style.setProperty('--img-contracapa', paleta.contracapa);
    if (paleta.textoCapa) root.style.setProperty('--cor-texto-capa', paleta.textoCapa);

    aplicarIconeDaPagina(paleta.icone);
  }
}

aplicarTemaDoLivro();

const folhas = document.querySelectorAll('.folha');
const totalFolhas = folhas.length;

folhas.forEach((folha, index) => {
  // Ordem inicial: Folha 1 no topo da pilha direita
  folha.style.zIndex = totalFolhas - index;

  const cantoDireito = folha.querySelector('.canto-direito');
  const cantoEsquerdo = folha.querySelector('.canto-esquerdo');

  // Clicar no canto direito -> Avança
  if (cantoDireito) {
    cantoDireito.addEventListener('click', (e) => {
      e.stopPropagation();
      folha.classList.add('virada');
      
      // Atualiza o z-index na metade da animação (450ms) para ficar por cima na esquerda
      setTimeout(() => {
        folha.style.zIndex = index + 1;
      }, 450);
    });
  }

  // Clicar no canto esquerdo -> Volta
  if (cantoEsquerdo) {
    cantoEsquerdo.addEventListener('click', (e) => {
      e.stopPropagation();
      folha.classList.remove('virada');
      
      // Atualiza o z-index na metade da animação (450ms) para voltar ao topo na direita
      setTimeout(() => {
        folha.style.zIndex = totalFolhas - index;
      }, 450);
    });
  }
});

document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (evento) => {
      evento.preventDefault(); // Impede a rolagem padrão da tela
      
      const idDestino = link.getAttribute('href').substring(1);
      const paginaDestino = document.getElementById(idDestino);
      
      if (paginaDestino) {
        const todasFolhas = Array.from(document.querySelectorAll('.folha'));
        const folhaAlvo = paginaDestino.closest('.folha');
        const indiceAlvo = todasFolhas.indexOf(folhaAlvo);

        // Simula o clique para virar todas as folhas anteriores até chegar no projeto
        todasFolhas.forEach((folha, index) => {
          if (index < indiceAlvo) {
            const cantoVirar = folha.querySelector('.canto-direito');
            if (cantoVirar) cantoVirar.click();
          }
        });
      }
    });
  });
