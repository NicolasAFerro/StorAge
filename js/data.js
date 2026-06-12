// Dados mockados — StorAge

const PRODUTOS = [
  {
    id: 'MTL-001',
    nome: 'Barra de Aço Carbono 1045',
    categoria: 'Barras',
    unidade: 'kg',
    estoque: 2450,
    minimo: 500,
    local: 'Galpão A — Prateleira 12',
    imagem: null,
    descricao: 'Barra redonda laminada, Ø 25mm'
  },
  {
    id: 'MTL-002',
    nome: 'Chapa de Aço Inox 304',
    categoria: 'Chapas',
    unidade: 'm²',
    estoque: 180,
    minimo: 200,
    local: 'Galpão B — Área 3',
    imagem: null,
    descricao: 'Chapa 2mm, acabamento 2B'
  },
  {
    id: 'MTL-003',
    nome: 'Parafuso Sextavado M12x50',
    categoria: 'Fixadores',
    unidade: 'un',
    estoque: 8500,
    minimo: 2000,
    local: 'Almoxarifado Central',
    imagem: null,
    descricao: 'Aço zincado classe 8.8'
  },
  {
    id: 'MTL-004',
    nome: 'Tubo Quadrado 50x50x3mm',
    categoria: 'Tubos',
    unidade: 'm',
    estoque: 320,
    minimo: 150,
    local: 'Galpão A — Corredor 5',
    imagem: null,
    descricao: 'Tubo estrutural ASTM A500'
  },
  {
    id: 'MTL-005',
    nome: 'Eletrodo E7018 3,25mm',
    categoria: 'Consumíveis',
    unidade: 'kg',
    estoque: 45,
    minimo: 80,
    local: 'Almoxarifado Solda',
    imagem: null,
    descricao: 'Eletrodo revestido baixo hidrogênio'
  },
  {
    id: 'MTL-006',
    nome: 'Perfil U 100x50x6mm',
    categoria: 'Perfis',
    unidade: 'm',
    estoque: 890,
    minimo: 300,
    local: 'Galpão C — Pátio',
    imagem: null,
    descricao: 'Perfil laminado a quente'
  },
  {
    id: 'MTL-007',
    nome: 'Porca Sextavada M12',
    categoria: 'Fixadores',
    unidade: 'un',
    estoque: 12000,
    minimo: 3000,
    local: 'Almoxarifado Central',
    imagem: null,
    descricao: 'Aço zincado classe 8'
  },
  {
    id: 'MTL-008',
    nome: 'Chapa Galvanizada 1,5mm',
    categoria: 'Chapas',
    unidade: 'm²',
    estoque: 95,
    minimo: 100,
    local: 'Galpão B — Área 1',
    imagem: null,
    descricao: 'Chapa ZAR 150 galvanizada'
  }
];

const MOVIMENTACOES = [
  { hora: '08:42', tipo: 'entrada', produto: 'MTL-001', qtd: 500, responsavel: 'João Silva' },
  { hora: '09:15', tipo: 'saida', produto: 'MTL-003', qtd: 200, responsavel: 'Maria Costa' },
  { hora: '10:30', tipo: 'saida', produto: 'MTL-005', qtd: 15, responsavel: 'Carlos Mendes' },
  { hora: '11:05', tipo: 'entrada', produto: 'MTL-006', qtd: 120, responsavel: 'João Silva' },
  { hora: '13:20', tipo: 'saida', produto: 'MTL-002', qtd: 25, responsavel: 'Ana Pereira' },
  { hora: '14:45', tipo: 'entrada', produto: 'MTL-007', qtd: 3000, responsavel: 'João Silva' },
  { hora: '15:10', tipo: 'saida', produto: 'MTL-004', qtd: 40, responsavel: 'Carlos Mendes' },
  { hora: '16:00', tipo: 'saida', produto: 'MTL-008', qtd: 10, responsavel: 'Maria Costa' }
];

const EXPEDICOES = [
  {
    id: 'EXP-2024-0891',
    cliente: 'Construtora Horizonte S.A.',
    destino: 'São Paulo — SP',
    status: 'pendente',
    data: '12/06/2026',
    itens: [
      { produto: 'MTL-004', qtd: 80, unidade: 'm' },
      { produto: 'MTL-006', qtd: 45, unidade: 'm' }
    ]
  },
  {
    id: 'EXP-2024-0890',
    cliente: 'Indústria Mecânica Delta',
    destino: 'Campinas — SP',
    status: 'separacao',
    data: '12/06/2026',
    itens: [
      { produto: 'MTL-001', qtd: 200, unidade: 'kg' },
      { produto: 'MTL-003', qtd: 500, unidade: 'un' }
    ]
  },
  {
    id: 'EXP-2024-0889',
    cliente: 'Metalúrgica União Ltda.',
    destino: 'Ribeirão Preto — SP',
    status: 'enviado',
    data: '11/06/2026',
    itens: [
      { produto: 'MTL-002', qtd: 50, unidade: 'm²' }
    ]
  },
  {
    id: 'EXP-2024-0888',
    cliente: 'Engenharia & Estruturas BR',
    destino: 'Belo Horizonte — MG',
    status: 'pendente',
    data: '13/06/2026',
    itens: [
      { produto: 'MTL-006', qtd: 120, unidade: 'm' },
      { produto: 'MTL-007', qtd: 1000, unidade: 'un' },
      { produto: 'MTL-008', qtd: 30, unidade: 'm²' }
    ]
  }
];

function getProdutoById(id) {
  return PRODUTOS.find(p => p.id === id);
}

function getEstoqueStatus(estoque, minimo) {
  const ratio = estoque / minimo;
  if (ratio < 0.5) return 'critical';
  if (ratio < 1) return 'low';
  return 'ok';
}

function getEstoqueLabel(status) {
  const labels = { ok: 'Normal', low: 'Baixo', critical: 'Crítico' };
  return labels[status] || 'Normal';
}

function getBadgeClass(status) {
  const classes = { ok: 'badge-success', low: 'badge-warning', critical: 'badge-danger' };
  return classes[status] || 'badge-info';
}

function getExpedicaoBadge(status) {
  const map = {
    pendente: { label: 'Pendente', class: 'badge-warning' },
    separacao: { label: 'Em separação', class: 'badge-info' },
    enviado: { label: 'Enviado', class: 'badge-success' }
  };
  return map[status] || { label: status, class: 'badge-info' };
}

function gerarPlaceholderSVG(nome, cor = '#4a5568') {
  const inicial = nome.charAt(0).toUpperCase();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96">
    <rect width="96" height="96" fill="#1a2332"/>
    <rect x="8" y="8" width="80" height="80" rx="4" fill="${cor}" opacity="0.3"/>
    <text x="48" y="58" text-anchor="middle" fill="#e8edf4" font-family="sans-serif" font-size="32" font-weight="bold">${inicial}</text>
  </svg>`;
  return 'data:image/svg+xml,' + encodeURIComponent(svg);
}

function gerarImagemIA(descricao, categoria) {
  const cores = {
    Barras: '#c0392b',
    Chapas: '#2980b9',
    Fixadores: '#7f8c8d',
    Tubos: '#16a085',
    Consumíveis: '#f39c12',
    Perfis: '#8e44ad'
  };
  const cor = cores[categoria] || '#e67e22';
  const palavras = descricao.split(' ').slice(0, 3).join(' ');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
    <defs>
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:#0f1419"/>
        <stop offset="100%" style="stop-color:#1a2332"/>
      </linearGradient>
      <linearGradient id="metal" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" style="stop-color:${cor};stop-opacity:0.9"/>
        <stop offset="50%" style="stop-color:#bdc3c7"/>
        <stop offset="100%" style="stop-color:${cor};stop-opacity:0.6"/>
      </linearGradient>
    </defs>
    <rect width="512" height="512" fill="url(#bg)"/>
    <rect x="80" y="160" width="352" height="192" rx="8" fill="url(#metal)" stroke="#718096" stroke-width="2"/>
    <rect x="100" y="180" width="312" height="20" rx="2" fill="rgba(255,255,255,0.15)"/>
    <rect x="100" y="220" width="200" height="12" rx="2" fill="rgba(255,255,255,0.1)"/>
    <rect x="100" y="250" width="280" height="12" rx="2" fill="rgba(255,255,255,0.1)"/>
    <text x="256" y="400" text-anchor="middle" fill="#94a3b8" font-family="sans-serif" font-size="14">IA Generated • ${categoria}</text>
    <text x="256" y="430" text-anchor="middle" fill="#e8edf4" font-family="sans-serif" font-size="18" font-weight="bold">${palavras}</text>
    <text x="256" y="460" text-anchor="middle" fill="#667eea" font-family="sans-serif" font-size="11">✦ Gerado automaticamente</text>
  </svg>`;

  return 'data:image/svg+xml,' + encodeURIComponent(svg);
}
