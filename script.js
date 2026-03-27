const sections = document.querySelectorAll('.section');
const navItems = document.querySelectorAll('.nav-item');
const headerTitle = document.getElementById('header-title');

const sectionTitles = {
  inicio: 'Inicio',
  concepto: 'Concepto GC',
  conocimiento: 'Tipos de Conocimiento',
  proceso: 'Proceso GC',
  diagrama: 'Representación Gráfica',
  aplicacion: 'Aplicación Organizacional',
  reportes: 'Reportes',
  captura: 'Captura de Conocimiento',
  conclusiones: 'Conclusiones'
};

function goTo(sectionId) {
  sections.forEach(s => s.classList.remove('active'));
  navItems.forEach(n => n.classList.remove('active'));

  const target = document.getElementById(sectionId);
  const navTarget = document.getElementById('nav-' + sectionId);
  if (target) target.classList.add('active');
  if (navTarget) navTarget.classList.add('active');
  if (headerTitle) headerTitle.textContent = sectionTitles[sectionId] || sectionId;

  if (sectionId === 'conocimiento') animateProgressBars();
  if (sectionId === 'reportes') renderCharts();
  window.scrollTo({ top: 0, behavior: 'smooth' });

  const sidebar = document.getElementById('sidebar');
  if (window.innerWidth < 900) sidebar.classList.remove('open');
}

navItems.forEach(item => {
  item.addEventListener('click', (e) => {
    e.preventDefault();
    const sec = item.getAttribute('data-section');
    if (sec) goTo(sec);
  });
});

const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');
if (menuToggle) {
  menuToggle.addEventListener('click', () => sidebar.classList.toggle('open'));
}

function animateProgressBars() {
  document.querySelectorAll('.progress-fill').forEach(bar => {
    const target = bar.style.width;
    bar.style.width = '0%';
    setTimeout(() => { bar.style.width = target; }, 100);
  });
}


let chartsRendered = false;

function renderCharts() {
  if (chartsRendered) return;
  chartsRendered = true;

  const palette = {
    primary: 'rgba(25, 169, 148, 1)',
    primaryLight: 'rgba(46, 196, 176, 1)',
    accent: 'rgba(76, 175, 130, 1)',
    accent2: 'rgba(168, 230, 207, 1)',
    yellow: 'rgba(255, 193, 7, 0.85)',
    bg: 'rgba(25, 169, 148, 0.12)',
    bgAlt: 'rgba(46, 196, 176, 0.08)',
  };

  const gridColor = 'rgba(13,122,110,0.07)';
  const tickColor = '#5a7a74';
  const fontFamily = "'Inter', sans-serif";

  Chart.defaults.font.family = fontFamily;

  const lineCtx = document.getElementById('lineChart').getContext('2d');
  const gradient = lineCtx.createLinearGradient(0, 0, 0, 200);
  gradient.addColorStop(0, 'rgba(25,169,148,0.30)');
  gradient.addColorStop(1, 'rgba(25,169,148,0.00)');

  new Chart(lineCtx, {
    type: 'line',
    data: {
      labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
      datasets: [{
        label: 'Producciones',
        data: [120, 185, 230, 275, 320, 389, 410, 428, 460, 490, 520, 568],
        borderColor: palette.primary,
        backgroundColor: gradient,
        borderWidth: 2.5,
        tension: 0.45,
        pointBackgroundColor: palette.primaryLight,
        pointRadius: 4,
        pointHoverRadius: 7,
        fill: true
      }]
    },
    options: {
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { color: gridColor }, ticks: { color: tickColor, font: { size: 11 } } },
        y: { grid: { color: gridColor }, ticks: { color: tickColor, font: { size: 11 } }, beginAtZero: false }
      }
    }
  });

  const barCtx = document.getElementById('barChart').getContext('2d');
  const barColors = [
    palette.primary, palette.primaryLight, palette.accent,
    palette.primary, palette.primaryLight, palette.accent,
    palette.yellow, palette.primaryLight, palette.primary,
    palette.accent, palette.primaryLight, palette.yellow
  ];
  new Chart(barCtx, {
    type: 'bar',
    data: {
      labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
      datasets: [{
        label: 'Kg/ha',
        data: [110, 180, 200, 260, 300, 350, 280, 310, 290, 330, 360, 385],
        backgroundColor: barColors,
        borderRadius: 6,
        borderSkipped: false
      }]
    },
    options: {
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false }, ticks: { color: tickColor, font: { size: 11 } } },
        y: { grid: { color: gridColor }, ticks: { color: tickColor, font: { size: 11 } }, beginAtZero: true }
      }
    }
  });

  const dCtx = document.getElementById('doughnutChart').getContext('2d');
  new Chart(dCtx, {
    type: 'doughnut',
    data: {
      labels: ['Maíz', 'Arroz', 'Papa', 'Cebolla', 'Café', 'Otros'],
      datasets: [{
        data: [16328, 15376, 10375, 8825, 4887, 1580],
        backgroundColor: [
          palette.primary, palette.primaryLight, palette.accent,
          palette.accent2, palette.yellow, '#b0bec5'
        ],
        borderWidth: 0,
        hoverOffset: 8
      }]
    },
    options: {
      cutout: '65%',
      plugins: {
        legend: {
          position: 'right',
          labels: {
            color: tickColor,
            font: { size: 12 },
            boxWidth: 14,
            padding: 12,
            usePointStyle: true
          }
        }
      }
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  goTo('inicio');
  document.addEventListener('click', (e) => {
    if (window.innerWidth < 900) {
      if (!sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
        sidebar.classList.remove('open');
      }
    }
  });
});


let articulos = [];

function publicarArticulo() {
  const nombre = document.getElementById('cap-nombre').value.trim();
  const cargo = document.getElementById('cap-cargo').value.trim();
  const area = document.getElementById('cap-area').value;
  const tipo = document.getElementById('cap-tipo').value;
  const titulo = document.getElementById('cap-titulo').value.trim();
  const descripcion = document.getElementById('cap-descripcion').value.trim();
  const problema = document.getElementById('cap-problema').value.trim();
  const resultado = document.getElementById('cap-resultado').value.trim();
  const recomendacion = document.getElementById('cap-recomendacion').value.trim();

  if (!nombre || !titulo || !descripcion || !area || !tipo) {
    mostrarToast('⚠️ Por favor completa los campos obligatorios: nombre, área, tipo, título y descripción.', 'warn');
    return;
  }

  const articulo = {
    id: Date.now(),
    nombre,
    cargo: cargo || 'Trabajador AGRODATA',
    area,
    tipo,
    titulo,
    descripcion,
    problema,
    resultado,
    recomendacion,
    fecha: new Date().toLocaleDateString('es-CO', { year: 'numeric', month: 'long', day: 'numeric' }),
    initials: nombre.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
  };

  articulos.unshift(articulo);
  renderArticulos();
  limpiarFormulario();
  mostrarToast('✅ ¡Artículo publicado con éxito!', 'success');
}

function limpiarFormulario() {
  ['cap-nombre','cap-cargo','cap-titulo','cap-descripcion','cap-problema','cap-resultado','cap-recomendacion'].forEach(id => {
    document.getElementById(id).value = '';
  });
  document.getElementById('cap-area').value = '';
  document.getElementById('cap-tipo').value = '';
}

const areaColors = {
  'Cultivos y Siembra': '#19a994',
  'Control de Plagas': '#e67e22',
  'Tecnología e IoT': '#2980b9',
  'Clima y Riesgos': '#8e44ad',
  'Suelo y Fertilización': '#27ae60',
  'Cosecha y Post-cosecha': '#c0392b',
  'Inteligencia Artificial': '#16a085',
  'Otro': '#7f8c8d'
};

const areaIcons = {
  'Cultivos y Siembra': '🌱',
  'Control de Plagas': '🐛',
  'Tecnología e IoT': '📡',
  'Clima y Riesgos': '🌦️',
  'Suelo y Fertilización': '🌿',
  'Cosecha y Post-cosecha': '🌾',
  'Inteligencia Artificial': '🤖',
  'Otro': '📌'
};

function renderArticulos() {
  const container = document.getElementById('articulos-container');
  const emptyState = document.getElementById('empty-state');
  const countBadge = document.getElementById('articulos-count');

  countBadge.textContent = articulos.length + (articulos.length === 1 ? ' artículo' : ' artículos');

  if (articulos.length === 0) {
    container.innerHTML = `<div class="empty-state" id="empty-state">
      <div class="empty-icon">📭</div>
      <p>Aún no hay artículos publicados.</p>
      <p>Completa el formulario y comparte tu conocimiento con el equipo.</p>
    </div>`;
    return;
  }

  container.innerHTML = articulos.map(a => {
    const color = areaColors[a.area] || '#19a994';
    const icon = areaIcons[a.area] || '📌';
    return `
    <article class="articulo-card" style="--art-color: ${color}">
      <div class="art-header">
        <div class="art-area-badge" style="background:${color}18; color:${color}; border-color:${color}30">
          ${icon} ${a.area}
        </div>
        <div class="art-tipo-badge">${a.tipo}</div>
      </div>
      <h2 class="art-titulo">${a.titulo}</h2>
      <div class="art-autor">
        <div class="art-avatar" style="background: linear-gradient(135deg, ${color}, ${color}99)">${a.initials}</div>
        <div>
          <span class="art-nombre">${a.nombre}</span>
          <span class="art-cargo">${a.cargo}</span>
        </div>
        <span class="art-fecha">📅 ${a.fecha}</span>
      </div>
      <div class="art-divider"></div>
      <div class="art-body">
        <div class="art-section">
          <div class="art-section-title">📖 Descripción</div>
          <p class="art-text">${a.descripcion}</p>
        </div>
        ${a.problema ? `<div class="art-row two-col-art">
          <div class="art-section">
            <div class="art-section-title">🔍 Problema que resuelve</div>
            <p class="art-text">${a.problema}</p>
          </div>
          ${a.resultado ? `<div class="art-section">
            <div class="art-section-title">📈 Resultado / Impacto</div>
            <p class="art-text art-result">${a.resultado}</p>
          </div>` : ''}
        </div>` : ''}
        ${a.recomendacion ? `<div class="art-section art-rec-box">
          <div class="art-section-title">💡 Recomendación al equipo</div>
          <p class="art-text">${a.recomendacion}</p>
        </div>` : ''}
      </div>
      <div class="art-footer">
        <span class="art-tag" style="background:${color}15; color:${color}">AGRODATA SOLUTIONS</span>
        <span class="art-tag" style="background:${color}15; color:${color}">Gestión del Conocimiento</span>
        <button class="art-delete-btn" onclick="eliminarArticulo(${a.id})" title="Eliminar artículo">🗑️ Eliminar</button>
      </div>
    </article>`;
  }).join('');
}

function eliminarArticulo(id) {
  articulos = articulos.filter(a => a.id !== id);
  renderArticulos();
  mostrarToast('🗑️ Artículo eliminado.', 'warn');
}

function mostrarToast(mensaje, tipo) {
  const existing = document.querySelector('.toast-notif');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.className = 'toast-notif toast-' + tipo;
  toast.textContent = mensaje;
  document.body.appendChild(toast);
  setTimeout(() => toast.classList.add('toast-visible'), 10);
  setTimeout(() => {
    toast.classList.remove('toast-visible');
    setTimeout(() => toast.remove(), 400);
  }, 3000);
}
