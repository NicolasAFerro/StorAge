# StorAge — Sistema de Almoxarifado

Protótipo front-end de um sistema de almoxarifado para a StorAge. Os dados são mockados em JavaScript e não há backend nem banco de dados.

## Pré-requisitos

- Navegador moderno (Chrome, Firefox, Safari ou Edge)
- Opcional: Python 3 ou Node.js, se preferir servir os arquivos por HTTP local

Não é necessário instalar dependências (`npm install`, etc.).

## Como executar

### Opção 1 — Abrir direto no navegador

1. Abra a pasta do projeto no explorador de arquivos.
2. Dê duplo clique em `index.html`.

Ou arraste o arquivo `index.html` para uma janela do navegador.

### Opção 2 — Servidor local com Python (recomendado)

Na raiz do projeto:

```bash
cd metalurgia-almoxarifado
python3 -m http.server 8080
```

Depois acesse no navegador:

```
http://localhost:8080
```

Para encerrar o servidor, pressione `Ctrl + C` no terminal.

### Opção 3 — Servidor local com Node.js

Se tiver Node.js instalado:

```bash
cd metalurgia-almoxarifado
npx serve .
```

O terminal mostrará a URL (geralmente `http://localhost:3000`).

### Opção 4 — Extensão Live Server (VS Code / Cursor)

1. Instale a extensão **Live Server**.
2. Abra a pasta do projeto no editor.
3. Clique com o botão direito em `index.html` e escolha **Open with Live Server**.

## Páginas do sistema

| Arquivo            | Descrição                                      |
|--------------------|------------------------------------------------|
| `index.html`       | Dashboard com KPIs, alertas e movimentações    |
| `produtos.html`    | Catálogo de produtos                           |
| `estoque.html`     | Controle e movimentação de estoque             |
| `expedicao.html`   | Expedições e separação de pedidos              |
| `gerador-ia.html`  | Simulação de geração de imagens por IA (mock)  |

## Estrutura do projeto

```
metalurgia-almoxarifado/
├── index.html
├── produtos.html
├── estoque.html
├── expedicao.html
├── gerador-ia.html
├── css/
│   └── styles.css      # Estilos globais
└── js/
    ├── data.js         # Dados mockados (produtos, estoque, expedições)
    └── app.js          # Funções compartilhadas (navegação, filtros)
```

## Observações

- Os dados ficam em memória no navegador e **não são persistidos** ao recarregar a página.
- O **Gerador IA** simula uma API de imagens com delay de ~2s; a imagem é gerada localmente via SVG, sem chamada externa.
- Não há etapa de build: edite os arquivos HTML, CSS ou JS e recarregue o navegador para ver as mudanças.
