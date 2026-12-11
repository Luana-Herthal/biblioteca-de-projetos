// Garante que o navegador não tente restaurar uma posição de rolagem antiga
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}

// Função que leva a página direto para o final (footer)
function irParaOFinal() {
  window.scrollTo({
    top: document.documentElement.scrollHeight,
    behavior: 'instant' // Vai direto para baixo sem animação visível
  });
}

// Executa assim que o HTML básico estiver pronto e novamente quando imagens/estilos carregarem
window.addEventListener('DOMContentLoaded', irParaOFinal);
window.addEventListener('load', irParaOFinal);

const audio = document.getElementById('musicaFundo');
const btnAudio = document.getElementById('btnAudio');

// Função para alternar entre Play e Pause ao clicar no botão
btnAudio.addEventListener('click', function(event) {
  event.stopPropagation(); // Evita conflito com o clique geral na página

  if (audio.paused) {
    audio.play();
    btnAudio.textContent = '⏸️'; // Muda o ícone para Pause
  } else {
    audio.pause();
    btnAudio.textContent = '▶️'; // Muda o ícone para Play
  }
});

// (Opcional) Tenta iniciar o áudio automaticamente no primeiro clique do usuário na página
window.addEventListener('click', function iniciarNoPrimeiroClique() {
  if (audio.paused) {
    audio.play().then(() => {
      btnAudio.textContent = '⏸️';
    }).catch(() => {
      // Se o navegador bloquear, o usuário ainda pode clicar direto no botão
    });
  }
  // Remove esse evento depois do primeiro clique para não religar se o usuário pausar
  window.removeEventListener('click', iniciarNoPrimeiroClique);
});
