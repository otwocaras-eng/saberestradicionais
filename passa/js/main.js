/* ==========================================================================
   SABERES TRADICIONAIS E SUSTENTABILIDADE — MAIN JAVASCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Inicializacao de todos os modulos
  initNavigation();
  initAccessibility();
  initFlowchart();
  initEcosystemTabs();
  initCharts();
  initInteractiveMap();
  initMythCards();
  initGlossarySearch();
  initScrollEffects();
});

/* --------------------------------------------------------------------------
   1. NAVEGAÇÃO & MENU MOBILE
   -------------------------------------------------------------------------- */
function initNavigation() {
  const navToggle = document.getElementById('mobile-nav-toggle');
  const mainNav = document.getElementById('main-nav');
  const navLinks = document.querySelectorAll('.nav-link');

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen);
      navToggle.querySelector('i').className = isOpen ? 'fas fa-times' : 'fas fa-bars';
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('open');
        if (navToggle) {
          navToggle.setAttribute('aria-expanded', 'false');
          navToggle.querySelector('i').className = 'fas fa-bars';
        }
      });
    });
  }
}

/* --------------------------------------------------------------------------
   2. RECURSOS DE ACESSIBILIDADE (FONTE, CONTRASTE & TEMA)
   -------------------------------------------------------------------------- */
function initAccessibility() {
  let fontScale = 1.0;
  const root = document.documentElement;

  const btnIncrease = document.getElementById('btn-font-increase');
  const btnDecrease = document.getElementById('btn-font-decrease');
  const btnReset = document.getElementById('btn-font-reset');
  const btnTheme = document.getElementById('btn-theme-toggle');
  const btnContrast = document.getElementById('btn-contrast-toggle');

  if (btnIncrease) {
    btnIncrease.addEventListener('click', () => {
      if (fontScale < 1.35) {
        fontScale += 0.05;
        root.style.setProperty('--font-scale', fontScale);
      }
    });
  }

  if (btnDecrease) {
    btnDecrease.addEventListener('click', () => {
      if (fontScale > 0.85) {
        fontScale -= 0.05;
        root.style.setProperty('--font-scale', fontScale);
      }
    });
  }

  if (btnReset) {
    btnReset.addEventListener('click', () => {
      fontScale = 1.0;
      root.style.setProperty('--font-scale', fontScale);
    });
  }

  if (btnTheme) {
    btnTheme.addEventListener('click', () => {
      document.body.classList.toggle('dark-theme');
      const isDark = document.body.classList.contains('dark-theme');
      btnTheme.querySelector('i').className = isDark ? 'fas fa-sun' : 'fas fa-moon';
      btnTheme.setAttribute('aria-label', isDark ? 'Mudar para tema claro' : 'Mudar para tema escuro');
    });
  }

  if (btnContrast) {
    btnContrast.addEventListener('click', () => {
      document.body.classList.toggle('high-contrast');
    });
  }
}

/* --------------------------------------------------------------------------
   3. DIAGRAMA INTERATIVO DE FLUXO (SABERES E SUSTENTABILIDADE)
   -------------------------------------------------------------------------- */
function initFlowchart() {
  const steps = document.querySelectorAll('.flow-step');
  const titleEl = document.getElementById('flow-detail-title');
  const textEl = document.getElementById('flow-detail-text');

  const detailsData = {
    step1: {
      title: "1. Conhecimento Profundo do Território",
      text: "Compreensão detalhada transmitida ao longo de gerações sobre ciclos fenológicos, plantas medicinais, migração de fauna e bacias hidrográficas locais."
    },
    step2: {
      title: "2. Práticas de Manejo Respeitoso e Sustentável",
      text: "Utilização consciente dos recursos naturais através da rotação de áreas de cultivo (roças tradicionais), catação seletiva e proteção de nascentes."
    },
    step3: {
      title: "3. Preservação Efetiva da Biodiversidade",
      text: "Mantém a estrutura das florestas vivas. Dados do MapBiomas indicam que Terras Indígenas possuem taxas de desmatamento drasticamente menores (<1%)."
    },
    step4: {
      title: "4. Fortalecimento Comunitário e Autonomia",
      text: "A soberania alimentar, a segurança territorial e a valorização cultural fortalecem as redes comunitárias e protegem os modos de vida ancestrais."
    },
    step5: {
      title: "5. Sustentabilidade e Futuro Global",
      text: "Contribuição direta para a regulação climática, manutenção do ciclo das águas no continente e conservação do patrimônio genético florestal."
    }
  };

  steps.forEach(step => {
    step.addEventListener('click', () => {
      steps.forEach(s => s.classList.remove('active'));
      step.classList.add('active');
      const stepId = step.dataset.step;
      if (detailsData[stepId] && titleEl && textEl) {
        titleEl.textContent = detailsData[stepId].title;
        textEl.textContent = detailsData[stepId].text;
      }
    });
  });
}

/* --------------------------------------------------------------------------
   4. EXPLORADOR DE ECOSSISTEMAS / ECOSYSTEM TABS
   -------------------------------------------------------------------------- */
function initEcosystemTabs() {
  const tabBtns = document.querySelectorAll('.eco-tab-btn');
  const tabContents = document.querySelectorAll('.eco-tab-content');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.tab;
      
      tabBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));

      btn.classList.add('active');
      const targetContent = document.getElementById(targetId);
      if (targetContent) {
        targetContent.classList.add('active');
      }
    });
  });
}

/* --------------------------------------------------------------------------
   5. VISUALIZAÇÃO DE DADOS & GRÁFICOS (CHART.JS)
   -------------------------------------------------------------------------- */
let chartPopulation, chartDiversity, chartTerritories, chartDeforestation, chartForestCover, chartTimeline;

function initCharts() {
  if (typeof Chart === 'undefined') {
    console.warn("Chart.js não carregado no ambiente.");
    return;
  }

  // Estilo global do Chart.js
  Chart.defaults.font.family = "'Inter', sans-serif";
  Chart.defaults.color = "#526058";

  // Gráfico 1: População Indígena por Região (IBGE Censo 2022)
  const ctxPop = document.getElementById('chart-population');
  if (ctxPop) {
    chartPopulation = new Chart(ctxPop, {
      type: 'bar',
      data: {
        labels: ['Norte', 'Nordeste', 'Centro-Oeste', 'Sudeste', 'Sul'],
        datasets: [{
          label: 'População Indígena (Pessoas)',
          data: [753357, 528800, 199912, 123569, 87897],
          backgroundColor: ['#2d6a4f', '#52b788', '#8b5a2b', '#c67d34', '#d97706'],
          borderRadius: 8
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (item) => `População: ${item.raw.toLocaleString('pt-BR')} pessoas (IBGE 2022)`
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              callback: (value) => value >= 1000 ? `${value / 1000}k` : value
            }
          }
        }
      }
    });
  }

  // Gráfico 2: Diversidade Linguística por Troncos/Famílias (IBGE/IPHAN)
  const ctxDiv = document.getElementById('chart-diversity');
  if (ctxDiv) {
    chartDiversity = new Chart(ctxDiv, {
      type: 'doughnut',
      data: {
        labels: ['Tronco Tupi (~80 línguas)', 'Tronco Macro-Jê (~50 línguas)', 'Outras Famílias Linguísticas (~114)', 'Línguas Isoladas (~30)'],
        datasets: [{
          data: [80, 50, 114, 30],
          backgroundColor: ['#1b3b2b', '#2d6a4f', '#52b788', '#c67d34'],
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'bottom' }
        }
      }
    });
  }

  // Gráfico 3: Distribuição Territorial (% Extensão TIs na Amazônia Legal vs Demais)
  const ctxTer = document.getElementById('chart-territories');
  if (ctxTer) {
    chartTerritories = new Chart(ctxTer, {
      type: 'pie',
      data: {
        labels: ['Amazônia Legal (98% da área)', 'Demais Regiões do Brasil (2% da área)'],
        datasets: [{
          data: [98, 2],
          backgroundColor: ['#2d6a4f', '#d97706'],
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'bottom' }
        }
      }
    });
  }

  // Gráfico 4: Perda de Vegetação Nativa 1985-2020 (MapBiomas Coleção 8)
  const ctxDef = document.getElementById('chart-deforestation');
  if (ctxDef) {
    chartDeforestation = new Chart(ctxDef, {
      type: 'bar',
      data: {
        labels: ['Terras Indígenas (<1%)', 'Unidades de Conservação (2%)', 'Áreas Privadas / Outras (20.6%)'],
        datasets: [{
          label: '% Perda de Vegetação Nativa (1985-2020)',
          data: [1.0, 2.0, 20.6],
          backgroundColor: ['#2d6a4f', '#52b788', '#dc2626'],
          borderRadius: 8
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (item) => `Perda de vegetação: ${item.raw}% (Fonte: MapBiomas)`
            }
          }
        },
        scales: {
          y: { beginAtZero: true, max: 25 }
        }
      }
    });
  }

  // Gráfico 5: Cobertura de Vegetação Nativa por Categoria
  const ctxCov = document.getElementById('chart-forest-cover');
  if (ctxCov) {
    chartForestCover = new Chart(ctxCov, {
      type: 'bar',
      data: {
        labels: ['Terras Indígenas (80%+)', 'Áreas Não Protegidas (45%)'],
        datasets: [{
          label: '% de Cobertura por Vegetação Preservada',
          data: [80, 45],
          backgroundColor: ['#2d6a4f', '#8b5a2b'],
          borderRadius: 8
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: { y: { beginAtZero: true, max: 100 } }
      }
    });
  }

  // Gráfico 6: Evolução Temporal do Desmatamento na Amazônia Legal (INPE PRODES 2015-2023)
  const ctxTime = document.getElementById('chart-timeline');
  if (ctxTime) {
    chartTimeline = new Chart(ctxTime, {
      type: 'line',
      data: {
        labels: ['2015', '2017', '2019', '2021', '2022', '2023'],
        datasets: [{
          label: 'Desmatamento na Amazônia Legal (km² / ano)',
          data: [6207, 6947, 10129, 13038, 11594, 9001],
          borderColor: '#c67d34',
          backgroundColor: 'rgba(198, 125, 52, 0.15)',
          fill: true,
          tension: 0.3,
          pointRadius: 6,
          pointHoverRadius: 8
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'top' },
          tooltip: {
            callbacks: {
              label: (item) => `Área desmatada: ${item.raw.toLocaleString('pt-BR')} km² (Fonte: INPE/PRODES)`
            }
          }
        },
        scales: {
          y: { beginAtZero: false }
        }
      }
    });
  }

  // Handler para os botões de Filtro de Período
  const filterBtns = document.querySelectorAll('.btn-filter-period');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const period = btn.dataset.period;
      updateTimelineChartByPeriod(period);
    });
  });
}

function updateTimelineChartByPeriod(period) {
  if (!chartTimeline) return;

  if (period === '2010') {
    chartTimeline.data.labels = ['2010', '2012', '2014'];
    chartTimeline.data.datasets[0].data = [7000, 4571, 5012];
  } else if (period === '2015') {
    chartTimeline.data.labels = ['2015', '2016', '2017', '2018'];
    chartTimeline.data.datasets[0].data = [6207, 7893, 6947, 7536];
  } else if (period === '2020') {
    chartTimeline.data.labels = ['2019', '2020', '2021', '2022'];
    chartTimeline.data.datasets[0].data = [10129, 10851, 13038, 11594];
  } else {
    // 2025 / Atual (Consolidado PRODES 2023/2024)
    chartTimeline.data.labels = ['2021', '2022', '2023', '2024 (Estimado)'];
    chartTimeline.data.datasets[0].data = [13038, 11594, 9001, 6500];
  }
  chartTimeline.update();
}

/* --------------------------------------------------------------------------
   6. MAPA INTERATIVO DO BRASIL (LEAFLET.JS)
   -------------------------------------------------------------------------- */
function initInteractiveMap() {
  const mapContainer = document.getElementById('brazil-map');
  if (!mapContainer || typeof L === 'undefined') return;

  // Centro do Brasil
  const map = L.map('brazil-map', {
    center: [-14.235, -51.925],
    zoom: 4,
    scrollWheelZoom: false
  });

  // Layer OpenStreetMap
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors | Dados: FUNAI/IBGE',
    maxZoom: 10
  }).addTo(map);

  // Marcadores de Terras Indígenas públicas representativas e Biomas
  const territoriesData = [
    {
      name: "Terra Indígena Yanomami",
      state: "Roraima / Amazonas",
      biome: "Amazônia",
      peoples: "Yanomami e Ye'kwana",
      area: "9,6 milhões de hectares",
      status: "Homologada",
      coords: [2.5, -63.5],
      info: "Maior Terra Indígena do Brasil em extensão contínua. Abriga biodiversidade única e é vital para a proteção da bacia do Rio Branco."
    },
    {
      name: "Parque Indígena do Xingu",
      state: "Mato Grosso",
      biome: "Transição Amazônia / Cerrado",
      peoples: "16 povos (ex: Kamaiurá, Ikpeng, Kuikuro, Yudjá, Aweti)",
      area: "2,6 milhões de hectares",
      status: "Homologada",
      coords: [-11.8, -53.2],
      info: "Primeiro território indígena demarcado no Brasil (1961). Exemplo histórico de convivência sustentável entre múltiplos povos na bacia do Rio Xingu."
    },
    {
      name: "Terra Indígena Raposa Serra do Sol",
      state: "Roraima",
      biome: "Amazônia (Lavrado)",
      peoples: "Macuxi, Wapichana, Ingarikó, Taurepang e Patamona",
      area: "1,7 milhão de hectares",
      status: "Homologada",
      coords: [4.3, -60.3],
      info: "Região com importante diversidade biológica e campos naturais, onde comunidades praticam agricultura tradicional e manejo responsável."
    },
    {
      name: "Terra Indígena Tenharim Marmelos",
      state: "Amazonas",
      biome: "Amazônia",
      peoples: "Tenharim",
      area: "497 mil hectares",
      status: "Homologada",
      coords: [-7.8, -62.1],
      info: "Localizada na bacia do Rio Madeira, a comunidade Tenharim atua na fiscalização territorial e conservação de casts de castanha-do-pará."
    },
    {
      name: "Terra Indígena Guarani Kaiowá (Panambizinho)",
      state: "Mato Grosso do Sul",
      biome: "Mata Atlântica / Cerrado",
      peoples: "Guarani Kaiowá",
      area: "12 mil hectares",
      status: "Declarada",
      coords: [-22.2, -54.8],
      info: "Região com rica tradição espiritual e fortalecimento da agricultura familiar sustentável entre as famílias Kaiowá."
    },
    {
      name: "Terra Indígena Arariboia",
      state: "Maranhão",
      biome: "Amazônia / Transição Cerrado",
      peoples: "Guajajara e Awá (em isolamento voluntário)",
      area: "413 mil hectares",
      status: "Homologada",
      coords: [-4.8, -46.2],
      info: "Área fundamental de preservação florestal no Maranhão, protegida pelos 'Guardiões da Floresta' do povo Guajajara."
    }
  ];

  // Ícone personalizado verde floresta para o mapa
  const customIcon = L.divIcon({
    className: 'custom-map-pin',
    html: `<div style="background-color:#2d6a4f; width:16px; height:16px; border-radius:50%; border:3px solid #ffffff; box-shadow:0 0 8px rgba(0,0,0,0.4);"></div>`,
    iconSize: [16, 16],
    iconAnchor: [8, 8]
  });

  const sidebarEl = document.getElementById('map-info-panel');

  territoriesData.forEach(item => {
    const marker = L.marker(item.coords, { icon: customIcon }).addTo(map);

    marker.bindTooltip(`<b>${item.name}</b><br><small>${item.state}</small>`, { direction: 'top' });

    marker.on('click', () => {
      if (sidebarEl) {
        sidebarEl.innerHTML = `
          <div class="territory-detail-card">
            <h4>${item.name}</h4>
            <p><strong>Estado:</strong> ${item.state}</p>
            <p><strong>Bioma:</strong> ${item.biome}</p>
            <p><strong>Povos:</strong> ${item.peoples}</p>
            <p><strong>Área aprox.:</strong> ${item.area}</p>
            <p><strong>Status Oficial:</strong> <span class="source-badge">${item.status}</span></p>
            <hr style="margin: 12px 0; border-color: var(--color-border);">
            <p class="map-info-placeholder">${item.info}</p>
            <p style="margin-top: 12px; font-size: 0.775rem; color: var(--color-text-muted);">Fonte pública: FUNAI / IBGE Demarcado</p>
          </div>
        `;
      }
    });
  });
}

/* --------------------------------------------------------------------------
   7. CARDS DE MITOS E VERDADES (INTERAÇÃO VIRAR CARD)
   -------------------------------------------------------------------------- */
function initMythCards() {
  const mythCards = document.querySelectorAll('.myth-card');
  mythCards.forEach(card => {
    card.addEventListener('click', () => {
      card.classList.toggle('flipped');
    });
    // Acessibilidade por teclado (Enter / Espaco)
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.classList.toggle('flipped');
      }
    });
  });
}

/* --------------------------------------------------------------------------
   8. BUSCA NO GLOSSÁRIO INTERATIVO
   -------------------------------------------------------------------------- */
function initGlossarySearch() {
  const searchInput = document.getElementById('glossary-search');
  const items = document.querySelectorAll('.glossary-item');

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const term = e.target.value.toLowerCase().trim();
      items.forEach(item => {
        const title = item.querySelector('.glossary-term').textContent.toLowerCase();
        const def = item.querySelector('.glossary-def').textContent.toLowerCase();
        if (title.includes(term) || def.includes(term)) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  }
}

/* --------------------------------------------------------------------------
   9. EFEITOS DE ROLAGEM, BARRA DE PROGRESSO & BOTÃO TOPO
   -------------------------------------------------------------------------- */
function initScrollEffects() {
  const progressBar = document.getElementById('scroll-progress');
  const backToTopBtn = document.getElementById('back-to-top');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    // 1. Barra de progresso
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    if (progressBar) {
      progressBar.style.width = `${scrolled}%`;
    }

    // 2. Botão voltar ao topo
    if (backToTopBtn) {
      if (window.scrollY > 400) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }

    // 3. Highlight de seção ativa no menu
    let currentSectionId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}
