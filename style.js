/* =====================================================
   GIGANTES DA TECNOLOGIA — JAVA
   script.js — Interatividade, gráficos e navegação
   ===================================================== */

// ── Inicializar Highlight.js para syntax highlighting ──
document.addEventListener('DOMContentLoaded', () => {
  hljs.highlightAll();
  initNavigation();
  initTabs();
  initCharts();
  initScrollAnimations();
});

/* =====================================================
   NAVEGAÇÃO — Menu mobile e link ativo
   ===================================================== */
function initNavigation() {
  const toggle = document.getElementById('navToggle');
  const menu   = document.getElementById('navMenu');
  const links  = document.querySelectorAll('.nav-link');

  // Botão hambúrguer para mobile
  toggle.addEventListener('click', () => {
    menu.classList.toggle('open');
  });

  // Fechar menu ao clicar em um link
  links.forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
    });
  });

  // Destacar link ativo conforme scroll (Intersection Observer)
  const sections = document.querySelectorAll('section[id]');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(link => link.classList.remove('active'));
        const activeLink = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
        if (activeLink) activeLink.classList.add('active');
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(section => observer.observe(section));

  // Navbar com fundo sólido ao rolar
  window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 60) {
      navbar.style.background = 'rgba(9, 12, 16, 0.98)';
    } else {
      navbar.style.background = 'rgba(13, 17, 23, 0.92)';
    }
  });
}

/* =====================================================
   TABS — Seção de Fundamentos (código)
   ===================================================== */
function initTabs() {
  const tabBtns    = document.querySelectorAll('.tab-btn');
  const tabContent = document.querySelectorAll('.tab-content');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;

      // Remove active de todos
      tabBtns.forEach(b => b.classList.remove('active'));
      tabContent.forEach(c => c.classList.remove('active'));

      // Ativa o clicado
      btn.classList.add('active');
      const targetContent = document.getElementById(`tab-${target}`);
      if (targetContent) {
        targetContent.classList.add('active');
        // Re-aplica highlight.js nos blocos recém-exibidos
        targetContent.querySelectorAll('pre code').forEach(block => {
          hljs.highlightElement(block);
        });
      }
    });
  });
}

/* =====================================================
   GRÁFICOS INTERATIVOS — Chart.js
   ===================================================== */
function initCharts() {
  // Paleta de cores consistente com o tema Java
  const colors = {
    red:    'rgba(231, 111, 81, 0.85)',
    orange: 'rgba(244, 162, 97, 0.85)',
    blue:   'rgba(88, 166, 255, 0.85)',
    green:  'rgba(63, 185, 80, 0.85)',
    purple: 'rgba(188, 140, 255, 0.85)',
    gray:   'rgba(139, 148, 158, 0.85)',
    teal:   'rgba(56, 189, 248, 0.85)',
    yellow: 'rgba(250, 204, 21, 0.85)',
  };

  const borderColors = {
    red:    'rgba(231, 111, 81, 1)',
    orange: 'rgba(244, 162, 97, 1)',
    blue:   'rgba(88, 166, 255, 1)',
    green:  'rgba(63, 185, 80, 1)',
    purple: 'rgba(188, 140, 255, 1)',
    gray:   'rgba(139, 148, 158, 1)',
    teal:   'rgba(56, 189, 248, 1)',
    yellow: 'rgba(250, 204, 21, 1)',
  };

  // Configuração padrão de fonte para todos os gráficos
  Chart.defaults.color = '#8B949E';
  Chart.defaults.font.family = "'Inter', sans-serif";

  // ── GRÁFICO 1: Popularidade dos Frameworks ──
  const frameworkCtx = document.getElementById('frameworkChart');
  if (frameworkCtx) {
    new Chart(frameworkCtx, {
      type: 'bar',
      data: {
        labels: ['Spring Boot', 'Hibernate/JPA', 'Jakarta EE', 'Quarkus', 'Micronaut', 'Maven', 'Gradle'],
        datasets: [{
          label: 'Uso em projetos Java (%)',
          data: [68, 52, 38, 22, 18, 75, 45],
          backgroundColor: [
            colors.green, colors.blue, colors.orange,
            colors.red, colors.purple, colors.teal, colors.yellow
          ],
          borderColor: [
            borderColors.green, borderColors.blue, borderColors.orange,
            borderColors.red, borderColors.purple, borderColors.teal, borderColors.yellow
          ],
          borderWidth: 2,
          borderRadius: 8,
          borderSkipped: false,
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: ctx => ` ${ctx.parsed.y}% dos projetos Java`
            }
          }
        },
        scales: {
          x: {
            grid: { color: 'rgba(48,54,61,0.5)' },
            ticks: { color: '#8B949E' }
          },
          y: {
            grid: { color: 'rgba(48,54,61,0.5)' },
            ticks: {
              color: '#8B949E',
              callback: val => val + '%'
            },
            max: 100,
            beginAtZero: true
          }
        }
      }
    });
  }

  // ── GRÁFICO 2: Uso por Setor (Doughnut) ──
  const usageCtx = document.getElementById('usageChart');
  if (usageCtx) {
    new Chart(usageCtx, {
      type: 'doughnut',
      data: {
        labels: ['Backend/Web', 'Android', 'Financeiro', 'Big Data', 'IoT', 'Jogos', 'Outros'],
        datasets: [{
          data: [35, 22, 18, 12, 6, 4, 3],
          backgroundColor: [
            colors.green, colors.blue, colors.orange,
            colors.purple, colors.teal, colors.red, colors.gray
          ],
          borderColor: '#161B22',
          borderWidth: 3,
          hoverOffset: 10
        }]
      },
      options: {
        responsive: true,
        aspectRatio: 2,
        plugins: {
          legend: {
            position: 'right',
            labels: {
              color: '#8B949E',
              padding: 14,
              font: { size: 12 }
            }
          },
          tooltip: {
            callbacks: {
              label: ctx => ` ${ctx.label}: ${ctx.parsed}%`
            }
          },
          title: {
            display: true,
            text: 'Distribuição por Setor',
            color: '#F6F8FA',
            font: { size: 14, weight: '600' },
            padding: { bottom: 16 }
          }
        },
        cutout: '65%'
      }
    });
  }


  // ── GRÁFICO 4: Adoção das Versões em Produção ──
  const versionCtx = document.getElementById('versionChart');
  if (versionCtx) {
    new Chart(versionCtx, {
      type: 'bar',
      data: {
        labels: ['Java 8', 'Java 11', 'Java 17', 'Java 21', 'Java 16 ou anterior', 'Outras'],
        datasets: [{
          label: 'Projetos em produção (%)',
          data: [37, 29, 21, 8, 3, 2],
          backgroundColor: [
            colors.gray, colors.blue, colors.orange, colors.green, colors.purple, colors.red
          ],
          borderColor: [
            borderColors.gray, borderColors.blue, borderColors.orange,
            borderColors.green, borderColors.purple, borderColors.red
          ],
          borderWidth: 2,
          borderRadius: 8,
          borderSkipped: false,
        }]
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: ctx => ` ${ctx.parsed.x}% dos projetos em produção`
            }
          }
        },
        scales: {
          x: {
            grid: { color: 'rgba(48,54,61,0.5)' },
            ticks: {
              color: '#8B949E',
              callback: val => val + '%'
            },
            max: 50,
            beginAtZero: true
          },
          y: {
            grid: { display: false },
            ticks: { color: '#F6F8FA', font: { weight: '600' } }
          }
        }
      }
    });
  }

  // ── GRÁFICO 5: Salário por Nível (Brasil) ──
  const salaryCtx = document.getElementById('salaryChart');
  if (salaryCtx) {
    new Chart(salaryCtx, {
      type: 'bar',
      data: {
        labels: ['Júnior', 'Pleno', 'Sênior', 'Tech Lead', 'Arquiteto'],
        datasets: [
          {
            label: 'Salário Mínimo (R$)',
            data: [3500, 6000, 12000, 15000, 18000],
            backgroundColor: 'rgba(88, 166, 255, 0.6)',
            borderColor: 'rgba(88, 166, 255, 1)',
            borderWidth: 2,
            borderRadius: 6,
          },
          {
            label: 'Salário Máximo (R$)',
            data: [6000, 10000, 22000, 28000, 35000],
            backgroundColor: 'rgba(231, 111, 81, 0.6)',
            borderColor: 'rgba(231, 111, 81, 1)',
            borderWidth: 2,
            borderRadius: 6,
          }
        ]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            position: 'top',
            labels: { color: '#8B949E', padding: 16 }
          },
          tooltip: {
            callbacks: {
              label: ctx => ` R$ ${ctx.parsed.y.toLocaleString('pt-BR')}/mês`
            }
          }
        },
        scales: {
          x: {
            grid: { color: 'rgba(48,54,61,0.5)' },
            ticks: { color: '#8B949E' }
          },
          y: {
            grid: { color: 'rgba(48,54,61,0.5)' },
            ticks: {
              color: '#8B949E',
              callback: val => 'R$ ' + (val / 1000).toFixed(0) + 'k'
            },
            beginAtZero: true
          }
        }
      }
    });
  }
}

/* =====================================================
   ANIMAÇÕES DE SCROLL — Fade-in ao entrar na tela
   ===================================================== */
function initScrollAnimations() {
  // Adiciona classe de animação em elementos ao entrar no viewport
  const animatables = document.querySelectorAll(
    '.creator-card, .feature-card, .framework-card, .app-card, .version-card, .market-card, .timeline-content, .jvm-component'
  );

  animatables.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Delay escalonado para efeito cascata
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, 80 * (i % 6));
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  animatables.forEach(el => observer.observe(el));
}
//javascript