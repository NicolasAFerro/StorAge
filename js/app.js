// Utilitários compartilhados

function marcarNavAtiva() {
  const pagina = document.body.dataset.page;
  document.querySelectorAll('.nav a').forEach(link => {
    if (link.dataset.page === pagina) {
      link.classList.add('active');
    }
  });
}

function filtrarTabela(inputId, tabelaId) {
  const input = document.getElementById(inputId);
  const tabela = document.getElementById(tabelaId);
  if (!input || !tabela) return;

  input.addEventListener('input', () => {
    const termo = input.value.toLowerCase();
    tabela.querySelectorAll('tbody tr').forEach(row => {
      const texto = row.textContent.toLowerCase();
      row.style.display = texto.includes(termo) ? '' : 'none';
    });
  });
}

document.addEventListener('DOMContentLoaded', marcarNavAtiva);
