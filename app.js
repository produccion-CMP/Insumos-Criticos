'use strict';

const VISTAS = [
  { id: 'resumen', e: '🏠', n: 'Inicio' },
  { id: 'tarimas', e: '🪵', n: 'Tarimas' },
  { id: 'stretch', e: '🧻', n: 'Stretch' },
  { id: 'gasoil', e: '⛽', n: 'Gasoil' },
  { id: 'cal', e: '🪣', n: 'Cal' },
  { id: 'informe', e: '🖨️', n: 'Informes', der: true },
  { id: 'movimientos', e: '🧾', n: 'Movimientos', der: true },
  { id: 'inventario', e: '📋', n: 'Inventarios', der: true },
  { id: 'control', e: '📝', n: 'Control físico', der: true },
  { id: 'admin', e: '⚙️', n: 'Administración', der: true }
];
const ICO = {
  refrescar: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11.5a8 8 0 1 1-2.4-5.7"/><path d="M20 4v5h-5"/></svg>',
  luna: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>',
  sol: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4"/></svg>',
  usuario: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.8"/><path d="M4.5 20.5c1.4-3.8 4.3-5.6 7.5-5.6s6.1 1.8 7.5 5.6"/></svg>',
  candado: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/></svg>',
  imprimir: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 9V3.5h10V9"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v6.5H7z"/></svg>',
  libro: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5z"/><path d="M5 19.5A1.5 1.5 0 0 0 6.5 21H19"/><path d="M9 7h6"/></svg>',
  ayuda: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.4 2.4c-.6.3-1 .8-1 1.5v.6"/><path d="M12 16.8v.2"/></svg>',
  lista: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6h11M9 12h11M9 18h11"/><path d="M4.5 6h.01M4.5 12h.01M4.5 18h.01"/></svg>',
  fabrica: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 20.5V10l5 3V10l5 3V6.5l3-.5v14.5z"/><path d="M16 9h4v11.5h-4M3 20.5h18"/></svg>'
};
const icoTema = () => temaActual() === 'dark' ? ICO.sol : ICO.luna;
const BNAV = [
  { id: 'resumen', e: '🏠', n: 'Inicio' },
  { id: 'insumo', e: '📦', n: 'Insumos' },
  { id: 'informe', e: '🖨️', n: 'Informes' },
  { id: 'movimientos', e: '🧾', n: 'Movimientos' },
  { id: 'admin', e: '⚙️', n: 'Admin.' }
];
const CAT_UI = (() => {
  const comK = [['lDia', 'Consumo diario'], ['lDiaOp', 'Por día operativo'], ['cons', 'Consumo total'], ['ing', 'Ingresos'], ['stockProm', 'Stock promedio y cobertura'], ['diasSS', 'Días bajo SS'], ['sem', 'Consumo / ingresos por semana (informe)']];
  const comC = ['📦 Evolución del stock', '📊 Consumo diario por mes', '🧾 Últimos movimientos', '🧾 Pedidos en Finnegans', '🏭 Pronóstico con el plan de producción', '📋 Comparativa de períodos'];
  const c = l => l.map(t => ['c:' + slugVk(t), t]);
  const k = l => l.map(x => ['k:' + x[0], x[1]]);
  return {
    inicio: { n: 'Inicio', items: k([['dibujo', 'Dibujo del nivel de stock'], ['spark', 'Minigráfico de stock (60 días)'], ['consSem', 'Consumo promedio por semana'], ['ingSem', 'Ingresos promedio por semana']]).concat([['c:cobertura', '⏳ Días de cobertura'], ['c:tendencia', '📈 Últimos 30 días'], ['c:alertas', '🔔 Alertas']]) },
    tarimas: { n: 'Tarimas', items: k(comK.concat([['descarte', 'Descarte'], ['difInv', 'Inventario vs. sistema (solo informe)']])).concat(c(comC.concat(['🏷️ Ingresos por proveedor', '🔁 Consumo, ingresos y descarte por mes']))) },
    stretch: { n: 'Stretch', items: k(comK.concat([['grPallet', 'Stretch por pallet'], ['bobDia', 'Bobinas por día'], ['kgBob', 'Kg por bobina recibida'], ['difInv', 'Inventario vs. sistema (solo informe)']])).concat(c(comC.concat(['🏷️ Ingresos por proveedor', '🎁 Stretch por pallet']))) },
    gasoil: { n: 'Gasoil', items: k(comK.concat([['despachos', 'Despachos'], ['unidades', 'Unidades con consumo']])).concat(c(comC.filter(t => t.indexOf('Ajustes') < 0).concat(['🏢 Consumo por departamento', '🛢️ Cargas de cisterna', '🚛 Unidades de mayor consumo', '📊 Consumo por departamento y mes']))) },
    cal: { n: 'Cal', items: k(comK).concat(c(comC.concat(['📆 Consumo diario', '📥 Ingresos']))) }
  };
})();

function aplicarUiCss() {
  let st = document.getElementById('uiOcultos');
  if (!st) { st = document.createElement('style'); st.id = 'uiOcultos'; document.head.appendChild(st); }
  st.textContent = uiCfg().ocultos.map(s => { const i = s.indexOf(':'); const sc = s.slice(0, i), vk = s.slice(i + 1); return `${sc === '*' ? '' : `[data-vkscope="${sc}"] `}[data-vk="${vk}"]{display:none!important}`; }).join('\n');
}

const ADMIN_SEC = [
  { id: 'registrar', e: '➕', n: 'Registrar', admin: false, reg: true },
  { id: 'avisar', e: '📣', n: 'Avisar', admin: false, sup: true },
  { id: 'avisos', e: '📬', n: 'Avisos', admin: true },
  { id: 'reposicion', e: '🛒', n: 'Reposición', admin: true },
  { id: 'mails', e: '✉️', n: 'Mails', admin: true },
  { id: 'pantalla', e: '🧩', n: 'Indicadores', admin: true },
  { id: 'roles', e: '🔑', n: 'Roles', admin: true },
  { id: 'pedidos', e: '🧾', n: 'Pedidos', admin: false, ped: true },
  { id: 'datos', e: '🧹', n: 'Datos', admin: true },
  { id: 'usuarios', e: '👥', n: 'Usuarios', admin: true },
  { id: 'conexion', e: '🔌', n: 'Conexión', admin: true },
  { id: 'cuenta', e: '👤', n: 'Mi cuenta', admin: false }
];
const PERIODOS_UI = [
  { id: 'rango', e: '📆', n: 'Rango' },
  { id: 'hist', e: '📚', n: 'Histórico' },
  { id: 'u365', e: '📅', n: 'Últimos 365 días' },
  { id: 'ytd', e: '🗓️', n: 'Año vs. anterior' },
  { id: 'trim', e: '📊', n: 'Último trimestre' }
];
const ESTADO = { ok: '🟢 Normal', warn: '🟠 Pedir', bad: '🔴 Crítico', na: '⚪ Sin datos' };
const FRASES = ['Conectando con la planilla…', 'Leyendo stock de tarimas y stretch…', 'Leyendo la cisterna de gasoil…', 'Calculando coberturas…', 'Preparando indicadores…'];
const DIAS_SEM = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const MESES_L = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

const cv = n => getComputedStyle(ST.cvEl || document.documentElement).getPropertyValue(n).trim();
const colorIns = id => cv('--c-' + id);
const colorEst = e => cv({ ok: '--ok', warn: '--warn', bad: '--bad', na: '--muted' }[e] || '--muted');
const alfa = (hex, a) => { const h = hex.replace('#', ''); if (h.length !== 6) return hex; return `rgba(${parseInt(h.slice(0, 2), 16)},${parseInt(h.slice(2, 4), 16)},${parseInt(h.slice(4, 6), 16)},${a})`; };
const app = () => $('app');

function toast(msg, tipo) {
  const t = document.createElement('div');
  const ic = { ok: '✅', bad: '❌', warn: '⚠️' }[tipo] || 'ℹ️';
  t.className = 'toast ' + (tipo || '');
  t.innerHTML = `<span class="ic">${ic}</span><span>${esc(msg)}</span>`;
  $('toasts').appendChild(t);
  setTimeout(() => { t.classList.add('sale'); setTimeout(() => t.remove(), 320); }, tipo === 'bad' ? 6500 : 3800);
}

function confirmar(texto, ico) {
  return new Promise(res => {
    const d = $('dlg');
    $('dlgTexto').textContent = texto;
    d.querySelector('.dlg-ico').textContent = ico || '🗑️';
    d.returnValue = '';
    d.onclose = () => res(d.returnValue === 'si');
    d.showModal();
  });
}

function loader(on) { $('toploader').classList.toggle('on', !!on); }

function guardando(on, txt) {
  const o = $('overlay');
  if (txt) $('overlayTxt').textContent = txt;
  o.classList.toggle('on', !!on);
  loader(on);
}

function esqueleto() {
  app().innerHTML = `<section class="vista"><div class="hero"><div><div class="skel" style="width:180px;height:12px"></div><div class="skel" style="width:280px;height:32px;margin-top:10px"></div></div></div>
    <div class="ins-grid">${ORDEN.map(id => `<div class="card ins-card skel-card" style="--c:var(--c-${id})"><div class="ins-cab"><span class="ins-ico">${INSUMOS[id].ico}</span><div><h3>${INSUMOS[id].nombre}</h3><div class="sub">Cargando…</div></div></div><div class="skel" style="height:112px"></div><div class="skel" style="height:54px"></div></div>`).join('')}</div></section>`;
}

function estadoRed(tipo, txt) {
  const r = $('red');
  r.className = 'estado-red' + (tipo === 'off' ? ' off' : tipo === 'cache' ? ' cache' : '');
  r.querySelector('span').textContent = txt;
}

function moverPill(cont) {
  if (!cont) return;
  let pill = cont.querySelector(':scope > .pill');
  if (!pill) { pill = document.createElement('span'); pill.className = 'pill'; cont.prepend(pill); }
  const on = cont.querySelector(':scope > .on');
  if (!on) { pill.style.width = '0'; return; }
  pill.style.left = on.offsetLeft + 'px';
  pill.style.width = on.offsetWidth + 'px';
}

const visibleVista = x => soloCarga() ? (x.id === 'control' || x.id === 'admin') : x.id === 'informe' ? verInformes() : x.id === 'movimientos' ? verMovimientos() : x.id === 'inventario' ? verInventario() : x.id === 'control' ? (permiso('controlCarga') && !verInventario()) : true;
const vistasVisibles = () => VISTAS.filter(visibleVista);
const bnavVisibles = () => BNAV.filter(visibleVista);

function pintarNav() {
  const v = ST.vista;
  const VIS = vistasVisibles();
  const prev = $('nav').querySelector('.pill');
  const pl = prev ? prev.style.left : '', pw = prev ? prev.style.width : '';
  $('nav').innerHTML = VIS.map((x, i) => (x.der && (i === 0 || !VIS[i - 1].der) ? '<span class="nav-sep"></span>' : '') + `<a href="#/${x.id}" class="${x.id === v ? 'on' : ''}${x.der ? ' der' : ''}">${INSUMOS[x.id] ? `<span class="nav-ic" style="--c2:var(--c-${x.id}-2)">${INSUMOS[x.id].ico}</span>` : ''}${x.n}</a>`).join('');
  $('bnav').innerHTML = bnavVisibles().map(x => {
    const act = x.id === 'insumo' ? INSUMOS[v] : x.id === v;
    const href = x.id === 'insumo' ? '#/' + ST.insumo : '#/' + x.id;
    return `<a href="${href}" class="${act ? 'on' : ''}"><span class="e">${x.id === 'insumo' && INSUMOS[ST.insumo] ? INSUMOS[ST.insumo].ico : x.e}</span>${x.n}</a>`;
  }).join('');
  if (pl) { const p = document.createElement('span'); p.className = 'pill'; p.style.left = pl; p.style.width = pw; $('nav').prepend(p); }
  requestAnimationFrame(() => requestAnimationFrame(() => moverPill($('nav'))));
}

function reloj() {
  const d = new Date();
  $('relojHora').textContent = d.toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit', hour12: false });
  const t = turnoActual(d);
  $('relojTurno').textContent = 'Turno ' + t.t;
  $('relojRango').textContent = t.txt;
  $('relojAvance').style.width = Math.round(100 * t.avance) + '%';
}

function temaActual() {
  const t = document.documentElement.getAttribute('data-theme');
  if (t) return t;
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function alternarTema() {
  const n = temaActual() === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', n);
  LS.set('ic_tema', n);
  $('btnTema').innerHTML = icoTema();
  $('btnTema').title = n === 'dark' ? 'Pasar a modo claro' : 'Pasar a modo oscuro';
  render();
}

function destruir(id) { if (ST.charts[id]) { ST.charts[id].destroy(); delete ST.charts[id]; } }
function pluginPedidos(id, fechas) {
  const x = ST.modelo[id];
  const peds = (x.pedidos || []).filter(p => p.estado !== 'Anulado' && fechas.indexOf(p.f) >= 0);
  const recs = {};
  (x.recepciones || []).forEach(r => { if (fechas.indexOf(r.f) >= 0) recs[r.f] = (recs[r.f] || 0) + r.cant; });
  return {
    id: 'marcasPedidos',
    afterDatasetsDraw(ch) {
      const { ctx, chartArea: a, scales } = ch;
      const sx = scales.x;
      if (!a || !sx) return;
      ctx.save();
      const colP = cv('--warn') || '#c98a00', colR = cv('--ok') || '#2e8b57';
      peds.forEach((p, k) => {
        const px = sx.getPixelForValue(fechas.indexOf(p.f));
        ctx.strokeStyle = colP; ctx.lineWidth = 1.2; ctx.setLineDash([4, 3]);
        ctx.beginPath(); ctx.moveTo(px, a.top); ctx.lineTo(px, a.bottom); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = colP; ctx.font = '700 10px ' + (cv('--font') || 'sans-serif');
        const t = 'Ped. ' + p.numero, w = ctx.measureText(t).width;
        const tx = Math.min(Math.max(px - w / 2, a.left), a.right - w);
        ctx.fillText(t, tx, a.top + 11 + (k % 2) * 12);
      });
      Object.keys(recs).forEach(f => {
        const px = sx.getPixelForValue(fechas.indexOf(f));
        ctx.fillStyle = colR;
        ctx.beginPath(); ctx.moveTo(px, a.bottom - 9); ctx.lineTo(px - 5, a.bottom); ctx.lineTo(px + 5, a.bottom); ctx.closePath(); ctx.fill();
      });
      ctx.restore();
    }
  };
}

function destruirTodos() { Object.keys(ST.charts).forEach(destruir); }

function grafico(id, cfg) {
  destruir(id);
  const el = $(id);
  if (!el || !window.Chart) return null;
  Chart.defaults.font.family = cv('--font') || 'Plus Jakarta Sans, sans-serif';
  Chart.defaults.font.weight = 600;
  Chart.defaults.color = cv('--muted');
  Chart.defaults.borderColor = cv('--line');
  Chart.defaults.plugins.tooltip.backgroundColor = cv('--text');
  Chart.defaults.plugins.tooltip.titleColor = cv('--bg');
  Chart.defaults.plugins.tooltip.bodyColor = cv('--bg');
  Chart.defaults.plugins.tooltip.cornerRadius = 10;
  Chart.defaults.plugins.tooltip.padding = 10;
  Chart.defaults.plugins.legend.labels.usePointStyle = true;
  Chart.defaults.plugins.legend.labels.boxHeight = 8;
  ST.charts[id] = new Chart(el, cfg);
  return ST.charts[id];
}

const ejeY = dec => ({ beginAtZero: true, ticks: { callback: v => fmt(v, dec) }, grid: { color: cv('--line') }, border: { display: false } });
const ejeX = () => ({ grid: { display: false }, border: { display: false }, ticks: { maxRotation: 0, autoSkip: true, maxTicksLimit: 10 } });

function capacidad(x, id) {
  if (x.stockMax && x.stockMax > 0) return Math.max(x.stockMax, x.stock || 0, 1);
  if (id === 'gasoil' && ST.datos) return litrosSonda(219) - ST.datos.params.reservaCisterna;
  return Math.max((x.pp || 0) * 1.5, (x.stock || 0) * 1.1, 1);
}

function ilus(id, stock, x, extra) {
  const cap = capacidad(x, id);
  const fr = Math.max(0, Math.min(1, (stock || 0) / cap));
  const fSS = x.ss ? Math.min(1, x.ss / cap) : null;
  const fPP = x.pp ? Math.min(1, x.pp / cap) : null;
  const pct = Math.round(fr * 100);
  const refTxt = x.stockMax ? 'del stock máximo' : 'de la capacidad de referencia';
  const uid = id + Math.random().toString(36).slice(2, 7);
  let cuerpo = '';
  if (id === 'gasoil') {
    const y0 = 26, h = 62, top = y0 + h * (1 - fr);
    const lin = (f, c) => f === null ? '' : `<line class="ref ${c}" x1="8" x2="104" y1="${y0 + h * (1 - f)}" y2="${y0 + h * (1 - f)}"/>`;
    cuerpo = `<defs><clipPath id="c${uid}"><rect x="8" y="${y0}" width="96" height="${h}" rx="31"/></clipPath></defs>
      <rect class="fondo" x="8" y="${y0}" width="96" height="${h}" rx="31"/>
      <g clip-path="url(#c${uid})"><g class="sube"><rect class="liq" x="0" y="${top}" width="112" height="${y0 + h - top}"/></g>
      <path class="liq2 ola" d="M-10 ${top} q 10 -5 20 0 t 20 0 t 20 0 t 20 0 t 20 0 t 20 0 t 20 0 v 8 h -140 z"/>
      <rect class="brillo" x="20" y="${y0 + 8}" width="60" height="5" rx="2.5"/></g>
      <rect class="marco" x="8" y="${y0}" width="96" height="${h}" rx="31"/>
      ${lin(fPP, 'pp')}${lin(fSS, 'ss')}
      <rect class="marco" x="48" y="17" width="16" height="9" rx="2"/>
      <line class="marco" x1="26" y1="88" x2="22" y2="100"/><line class="marco" x1="86" y1="88" x2="90" y2="100"/>
      <text x="56" y="108" text-anchor="middle">${pct} %</text>`;
  } else if (id === 'stretch') {
    const y0 = 12, h = 84, top = y0 + h * (1 - fr);
    const lin = (f, c) => f === null ? '' : `<line class="ref ${c}" x1="24" x2="88" y1="${y0 + h * (1 - f)}" y2="${y0 + h * (1 - f)}"/>`;
    let capas = '';
    for (let yy = top + 5; yy < y0 + h; yy += 6) capas += `<line x1="30" x2="82" y1="${yy}" y2="${yy}" stroke="rgba(255,255,255,.35)" stroke-width="1"/>`;
    cuerpo = `<defs><clipPath id="c${uid}"><rect x="30" y="${y0}" width="52" height="${h}" rx="10"/></clipPath></defs>
      <rect class="fondo" x="30" y="${y0}" width="52" height="${h}" rx="10"/>
      <g clip-path="url(#c${uid})"><g class="sube"><rect class="film" x="20" y="${top}" width="72" height="${y0 + h - top}"/></g>${capas}<rect class="brillo" x="36" y="${y0}" width="7" height="${h}"/></g>
      <rect class="marco" x="30" y="${y0}" width="52" height="${h}" rx="10"/>
      <rect class="marco" x="50" y="4" width="12" height="8" rx="2"/><rect class="marco" x="50" y="96" width="12" height="8" rx="2"/>
      ${lin(fPP, 'pp')}${lin(fSS, 'ss')}
      <text x="56" y="110" text-anchor="middle">${pct} %</text>`;
  } else if (id === 'tarimas') {
    const n = 8, llenas = Math.round(fr * n);
    for (let i = 0; i < n; i++) {
      const y = 92 - i * 10.5, on = i < llenas;
      const cls = on ? 'liq' : 'vacio';
      const veta = on ? `<line x1="18" x2="94" y1="${y + 2}" y2="${y + 2}" stroke="var(--c2)" stroke-width=".6" opacity=".55"/>` : '';
      cuerpo += `<g class="${on ? 'aparece' : ''}" style="animation-delay:${i * 60}ms"><rect class="${cls}" x="14" y="${y}" width="84" height="4" rx="1.5"/>${veta}
        <rect class="${cls}" x="16" y="${y + 4}" width="10" height="5" rx="1"/><rect class="${cls}" x="51" y="${y + 4}" width="10" height="5" rx="1"/><rect class="${cls}" x="86" y="${y + 4}" width="10" height="5" rx="1"/>${on ? `<rect class="borde" x="14" y="${y}" width="84" height="9" rx="1.5"/>` : ''}</g>`;
    }
    const ref = (f, c) => f === null ? '' : `<line class="ref ${c}" x1="6" x2="106" y1="${101 - f * n * 10.5}" y2="${101 - f * n * 10.5}"/>`;
    cuerpo += ref(fPP, 'pp') + ref(fSS, 'ss') + `<text x="56" y="110" text-anchor="middle">${pct} %</text>`;
  } else {
    const pos = [[10, 74], [42, 74], [74, 74], [26, 50], [58, 50], [10, 26], [42, 26], [74, 26], [42, 4]];
    const llenas = Math.round(fr * pos.length);
    pos.forEach((q, i) => {
      const on = i < llenas;
      cuerpo += `<g class="${on ? 'aparece' : ''}" style="animation-delay:${i * 60}ms"><rect class="${on ? 'liq' : 'vacio'}" x="${q[0]}" y="${q[1]}" width="28" height="21" rx="6"/>${on ? `<rect class="borde" x="${q[0]}" y="${q[1]}" width="28" height="21" rx="6"/><line x1="${q[0] + 4}" x2="${q[0] + 24}" y1="${q[1] + 4}" y2="${q[1] + 4}" stroke="var(--c2)" stroke-width=".8"/><text class="tx-cal" x="${q[0] + 14}" y="${q[1] + 15}" text-anchor="middle">CAL</text>` : ''}</g>`;
    });
    cuerpo += `<text x="56" y="110" text-anchor="middle">${pct} %</text>`;
  }
  return `<svg class="ilus" viewBox="0 0 112 112" style="--c:var(--c-${id});--c2:var(--c-${id}-2)" role="img" aria-label="Nivel de stock ${pct} % ${refTxt}"${extra || ''}>${cuerpo}</svg>`;
}

function fechaLarga(iso) {
  const d = new Date(iso + 'T12:00:00');
  return `${DIAS_SEM[d.getDay()]} ${d.getDate()} de ${MESES_L[d.getMonth()]}`;
}

function vistaResumen() {
  const M = ST.modelo;
  const cuenta = { ok: 0, warn: 0, bad: 0, na: 0 };
  ORDEN.forEach(id => { cuenta[M[id].estado]++; });
  const chips = ['bad', 'warn', 'ok'].filter(e => cuenta[e]).map(e => `<span class="tag ${{ ok: 't-ok', warn: 't-warn', bad: 't-bad' }[e]}">${ESTADO[e].split(' ')[0]} ${cuenta[e]} ${{ ok: 'normal', warn: 'para pedir', bad: 'crítico' }[e]}${cuenta[e] > 1 && e !== 'warn' ? (e === 'ok' ? 'es' : 's') : ''}</span>`).join('');
  const cards = ORDEN.map((id, i) => {
    const I = INSUMOS[id], x = M[id];
    const sem = semanal(id, 12);
    const semTxt = sem.dias < 84 ? `últimos ${sem.dias} días` : 'últimas 12 semanas';
    return `<article class="card hover ins-card ${x.estado}" style="--c:var(--c-${id});--c2:var(--c-${id}-2);--i:${i}" data-ir="${id}" data-ak="insCard" tabindex="0">
      <div class="ins-cab"><span class="ins-ico">${I.ico}</span><div><h3>${I.nombre}</h3><div class="sub">${I.desc}</div></div><span class="tag est-tag">${ESTADO[x.estado]}</span>${btnAyuda('insCard')}</div>
      <div class="ins-cuerpo"><div data-vk="k:dibujo" class="vk-dib">${ilus(id, x.stock, x)}</div>
        <div class="ins-num"><div class="v">${fmt(x.stock)}<small>${I.u}</small></div>
          ${id === 'stretch' && x.ultimo ? `<div class="bob">≈ ${fmt(x.ultimo.stockBob)} bobinas</div>` : ''}
          <div class="cob" title="Stock actual ÷ consumo medio">⏳ <b>${fmt(x.cobertura, 1)}</b> días</div></div></div>
      <div class="ins-spark" data-ak="spark" data-vk="k:spark"><div class="spark-lect" id="spl-${id}">Stock de los últimos 60 días · pasá el puntero</div><canvas id="sp-${id}"></canvas></div>
      <div class="ins-pie dos">
        <div data-ak="consSem" data-vk="k:consSem"><span>Consumo promedio por semana</span><b>${fmt(sem.cons, I.dec)} <small>${I.u}</small></b></div>
        <div data-ak="ingSem" data-vk="k:ingSem"><span>Ingresos promedio por semana</span><b>${fmt(sem.ing, I.dec)} <small>${I.u}</small></b></div>
        <p class="pie-nota">${semTxt} · PP ${fmt(x.pp)} ${I.u}</p>
      </div></article>`;
  }).join('');

  const maxD = Math.min(60, Math.max.apply(null, ORDEN.map(id => Math.max(M[id].cobertura || 0, M[id].diasPP || 0))) * 1.12) || 30;
  const cob = ORDEN.map(id => {
    const x = M[id], I = INSUMOS[id];
    const w = Math.min(100, 100 * (x.cobertura || 0) / maxD);
    return `<div class="cob-fila ${x.estado}"><div class="n"><span class="e">${I.ico}</span>${I.nombre}</div>
      <div class="cob-pista"><div class="rel" style="width:${w}%"></div>
      <span class="mk ss" style="left:${100 * x.diasSS / maxD}%" data-l="SS ${x.diasSS} d"></span>
      <span class="mk pp" style="left:${100 * x.diasPP / maxD}%" data-l="PP ${x.diasPP} d"></span></div>
      <div class="d">${fmt(x.cobertura, 1)} d</div></div>`;
  }).join('');

  const P = periodos(M.fin, '2000-01-01');
  const tend = ORDEN.map(id => {
    const k = kpis(id, P.u30), kp = kpis(id, P.p30), d = compara(k, kp), I = INSUMOS[id];
    const cls = d === null ? 'eq' : Math.abs(d) < 2 ? 'eq' : d > 0 ? 'up' : 'dn';
    const fl = d === null ? '—' : (cls === 'eq' ? '➡️ ' : cls === 'up' ? '↗️ ' : '↘️ ') + delta(d);
    return `<div class="tend-fila"><span class="e">${I.ico}</span><div><b>${fmt(k.lDia, I.dec)} ${I.u}/día</b><div class="sub">Antes: ${fmt(kp.lDia, I.dec)} ${I.u}/día · ingresos ${fmt(k.ingTotal)} ${I.u}</div></div><span class="flecha ${cls}">${fl}</span></div>`;
  }).join('');

  app().innerHTML = `<section class="vista" data-vkscope="inicio">
    <div class="hero"><div><div class="eyebrow">${fechaLarga(M.hoy)} · Planta Cevil</div><h1>Insumos <span>críticos</span></h1>
      <p class="sub">Stock al último registro y cobertura con el consumo medio de cada insumo.</p></div>
      <div class="hero-der"><div class="resumen-chips">${chips}</div><div class="hero-acc">${btnGlosario()}${btnImprimir('general', 'Imprimir informe general')}</div></div></div>
    <div class="ins-grid stagger">${cards}</div>
    <div class="grid g2">
      <div class="card" data-vk="c:cobertura"><div class="card-h"><div class="t"><h3>⏳ Días de cobertura</h3><span class="sub">Stock actual ÷ consumo medio</span></div>${btnAyuda('coberturaLista')}</div>
        <div class="cob-lista">${cob}</div>
        <div class="cob-ley"><span><i style="background:var(--warn)"></i>Punto de pedido</span><span><i style="background:var(--bad)"></i>Stock de seguridad</span></div></div>
      <div class="card" data-vk="c:tendencia"><div class="card-h"><div class="t"><h3>📈 Últimos 30 días</h3><span class="sub">Consumo diario contra los 30 días anteriores</span></div>${btnAyuda('tend')}</div><div class="tend">${tend}</div></div>
    </div>
    <div class="card" data-vk="c:alertas"><div class="card-h"><div class="t"><h3>🔔 Alertas</h3><span class="sub">Lo que conviene revisar hoy</span></div></div><div class="alertas">${alertas().map((a, i) => `<div class="alerta ${a[0]}" style="animation-delay:${i * 40}ms"><span class="e">${a[1]}</span><span>${esc(a[2])}</span></div>`).join('')}</div></div>
  </section>`;

  app().querySelectorAll('[data-ir]').forEach(el => {
    el.onclick = e => { if (e.target.closest('[data-ayuda]') || document.body.classList.contains('modo-ayuda')) return; location.hash = '#/' + el.dataset.ir; };
    el.onkeydown = e => { if (e.key === 'Enter') location.hash = '#/' + el.dataset.ir; };
  });
  ORDEN.forEach(id => sparkline(id));
}

function sparkline(id) {
  const x = ST.modelo[id];
  const s = x.serie.filter(r => r.stock !== null && r.stock !== undefined).slice(-60);
  const c = colorIns(id);
  grafico('sp-' + id, {
    type: 'line',
    data: { labels: s.map(r => fFecha(r.f)), datasets: [
      { data: s.map(r => r.stock), borderColor: c, borderWidth: 2, pointRadius: 0, fill: true, tension: .25,
        backgroundColor: ctx => { const { ctx: g, chartArea: a } = ctx.chart; if (!a) return alfa(c, .15); const gr = g.createLinearGradient(0, a.top, 0, a.bottom); gr.addColorStop(0, alfa(c, .35)); gr.addColorStop(1, alfa(c, 0)); return gr; } },
      { data: s.map(() => x.pp), borderColor: cv('--warn'), borderWidth: 1.2, borderDash: [4, 3], pointRadius: 0 }
    ] },
    options: { maintainAspectRatio: false, animation: { duration: 700 }, layout: { padding: { top: 4 } },
      plugins: { legend: { display: false }, tooltip: { enabled: false, external: ctx => {
        const el = $('spl-' + id);
        if (!el) return;
        const t = ctx.tooltip;
        if (!t || t.opacity === 0 || !t.dataPoints || !t.dataPoints.length) { el.classList.remove('on'); el.textContent = 'Stock de los últimos 60 días · pasá el puntero'; return; }
        const r = s[t.dataPoints[0].dataIndex];
        el.classList.add('on');
        el.innerHTML = `<b>${fFecha(r.f)}</b> · stock <b>${fmt(r.stock)} ${INSUMOS[id].u}</b> · PP ${fmt(x.pp)}`;
      } } },
      scales: { x: { display: false }, y: { display: false, beginAtZero: true } }, interaction: { mode: 'index', intersect: false },
      onHover: (e, el, ch) => { ch.canvas.style.cursor = 'crosshair'; } },
    plugins: [{ id: 'guia', afterDraw: ch => { const a = ch.tooltip && ch.tooltip.getActiveElements(); if (!a || !a.length) return; const x0 = a[0].element.x, g = ch.ctx; g.save(); g.strokeStyle = alfa(c, .6); g.lineWidth = 1; g.beginPath(); g.moveTo(x0, ch.chartArea.top); g.lineTo(x0, ch.chartArea.bottom); g.stroke(); g.fillStyle = c; g.beginPath(); g.arc(x0, a[0].element.y, 3.5, 0, 6.3); g.fill(); g.restore(); } }]
  });
}

function alertas() {
  const M = ST.modelo, al = [];
  ORDEN.forEach(id => {
    const x = M[id], I = INSUMOS[id];
    const pp0 = pedidosPendientes(x)[0];
    const notaPed = pp0 ? ` Pedido Nº ${pp0.numero} cargado en Finnegans el ${fFecha(pp0.f).slice(0, 5)}${pp0.saldo !== null ? `, saldo ${fmt(pp0.saldo)} ${I.u}` : ', pendiente de recibir'}.${pp0.novedades && pp0.novedades.length ? ` Última novedad (${pp0.novedades[0].ts.slice(8, 10)}/${pp0.novedades[0].ts.slice(5, 7)}): «${pp0.novedades[0].texto.slice(0, 80)}${pp0.novedades[0].texto.length > 80 ? '…' : ''}»` : ''}` : '';
    if (x.estado === 'bad') al.push(['bad', '🚨', `${I.nombre}: ${fmt(x.stock)} ${I.u}, por debajo del stock de seguridad (${fmt(x.ss)} ${I.u}). Cobertura de ${fmt(x.cobertura, 1)} días.${notaPed}`]);
    else if (x.estado === 'warn') {
      const pos = posicionInv(x);
      if (pos !== null && pos > x.pp) al.push(['info', '📦', `${I.nombre}: ${fmt(x.stock)} ${I.u}, bajo el punto de pedido (${fmt(x.pp)} ${I.u}), pero cubierto por pedidos abiertos: ${fmt(enPedido(x))} ${I.u} por recibir.${notaPed}`]);
      else al.push(['warn', '🛒', `${I.nombre}: ${fmt(x.stock)} ${I.u}, por debajo del punto de pedido (${fmt(x.pp)} ${I.u}).${notaPed ? notaPed + ' El saldo por recibir no alcanza: revisar si hace falta otro pedido.' : ' Lanzar pedido.'}`]);
    }
    if (x.ultimo && dn(M.hoy) - dn(x.ultimo.f) > 2) al.push(['warn', '🕒', `${I.nombre}: el último dato de stock es del ${fFecha(x.ultimo.f)}.`]);
    const ctrl = ultimoControl(x);
    if (verInventario() && (!ctrl || dn(M.hoy) - dn(ctrl.f) > 14)) al.push(['info', '🔍', `${I.nombre}: ${ctrl ? 'el último control físico fue el ' + fFecha(ctrl.f) : 'no hay controles físicos registrados'}.`]);
  });
  const wd = diaSem(M.hoy);
  if (wd >= 3 && wd <= 5) ORDEN.forEach(id => {
    const x = M[id], I = INSUMOS[id];
    const p = proyeccionFinde(x, M.fin, M.hoy, LS.get('ic_feriados', []), x.est ? x.est.nivel : 95);
    const pa = pedidosPendientes(x)[0];
    if (p && p.cruza) al.push(['warn', '📅', `${I.nombre}: llegaría al punto de pedido ${p.fechaEsp ? 'el ' + fFecha(p.fechaEsp).slice(0, 5) : 'antes del ' + fFecha(p.reabre).slice(0, 5)}, antes de poder comprar (${fFecha(p.reabre).slice(0, 5)}). Probabilidad ${pct(p.prob)}: ${pa ? `coordinar una entrega del pedido Nº ${pa.numero}${pa.saldo ? ' (saldo ' + fmt(pa.saldo) + ' ' + I.u + ')' : ''} antes del fin de semana.` : 'conviene pedir antes del fin de semana.'}`]);
  });
  const tar = {};
  M.tarimas.serie.forEach(r => { tar[r.f] = r.cons; });
  const sinCons = M.stretch.serie.filter(r => r.f >= isoDn(dn(M.fin) - 13) && r.f <= M.fin && !r.consCargado && tar[r.f] > 0).map(r => fFecha(r.f).slice(0, 5));
  if (sinCons.length) al.push(['warn', '🧻', `Stretch: hay pallets producidos sin consumo de stretch cargado (${sinCons.join(', ')}).`]);
  if (verInventario()) [['tarimas', 'Tarimas'], ['stretch', 'Stretch']].forEach(([id, n]) => {
    const inv = M[id].inventario.slice(-1)[0];
    if (inv && inv.sis && Math.abs(inv.sis - inv.fis) / inv.sis > 0.05) al.push(['warn', '📋', `${n}: el último inventario (${fFecha(inv.f)}) difiere ${pct(100 * (inv.sis - inv.fis) / inv.sis)} del sistema (físico ${fmt(inv.fis)} · sistema ${fmt(inv.sis)}).`]);
  });
  if (!al.length) al.push(['ok', '✅', 'Todo en orden: sin alertas.']);
  const orden = { bad: 0, warn: 1, info: 2, ok: 3 };
  return al.sort((a, b) => orden[a[0]] - orden[b[0]]);
}

const AYUDA = {
  planProd: ['Pronóstico con el plan de producción', 'Proyecta el stock de los próximos 45 días con los pallets que Comercial planificó por mes (hoja Necesidades del Cronograma de Producción). Se ajusta por el cumplimiento histórico del plan (consumo real de tarimas ÷ pallets planificados) y por el consumo por pallet de cada insumo en los últimos 90 días. La línea punteada marca días sin plan, que usan el consumo histórico. No suma los pedidos abiertos.'],
  pedidosIns: ['Pedidos en Finnegans', 'Pedidos de este insumo registrados con el día en que se cargaron en Finnegans y su número. Se marcan como recibidos desde Administración › Pedidos.'],
  invUlt: ['Último control físico', 'Fecha y hora del último conteo físico y su diferencia con el sistema estimado a esa hora.'],
  invSesgo: ['Sesgo', 'Promedio de la diferencia (físico − sistema) ÷ sistema de los últimos 10 controles. Negativo sostenido: el sistema sobreestima el stock (consumos o descartes sin cargar). Positivo: lo subestima.'],
  invMae: ['Error medio', 'Promedio de la diferencia absoluta en % de los últimos 10 controles: qué tan lejos está en general el sistema de la realidad, sin importar el signo.'],
  invN: ['Controles', 'Cantidad de controles físicos (nuevos, de las 6:00 e inventarios anteriores) de los últimos 90 días.'],
  lDia: ['Consumo diario promedio', 'Consumo del período ÷ días calendario (cuenta domingos y días sin consumo). Si el período empieza antes que los datos, se cuenta desde el primer dato. La variación compara con el período indicado debajo.'],
  lDiaOp: ['Consumo por día operativo', 'Promedio de los días en que hubo consumo (mayor a cero). Sirve para dimensionar un día normal de producción.'],
  cons: ['Consumo total', 'Suma del consumo del período. Pico: el día de mayor consumo, con su fecha.'],
  consSem: ['Consumo promedio por semana', 'Consumo de las últimas 12 semanas completas (o desde el primer dato, si hay menos) ÷ días × 7.'],
  ingSem: ['Ingresos promedio por semana', 'Ingresos de proveedores de las últimas 12 semanas (o desde el primer dato) ÷ días × 7. En gasoil, cargas de cisterna.'],
  spark: ['Curva de stock', 'Stock de fin de día de los últimos 60 días. La línea punteada es el punto de pedido. Pasá el puntero por la curva para ver el valor de cada día.'],
  consDia: ['Consumo diario', 'Bolsas de cal consumidas cada día en los últimos 45 días del período elegido.'],
  ajustes: ['Ajustes por control físico e inventario', 'Control de las 6:00: contado − stock del sistema a esa hora. Inventario: (sistema − físico) ÷ sistema. Solo lo ven administradores, Responsable de Compras y usuarios autorizados.'],
  movsIns: ['Últimos movimientos', 'Ingresos, envíos, descartes y cargas más recientes del insumo. «Ver todos» abre el historial completo.'],
  ing: ['Ingresos', 'Ingresos netos del período: lo recibido de proveedores menos lo devuelto. Cada devolución se descuenta del último ingreso anterior (del mismo proveedor si existe), así el neto nunca supera lo recibido ni queda negativo. Entregas: remitos con ingreso. Por entrega: neto ÷ entregas.'],
  stockProm: ['Stock y cobertura promedio', 'Stock promedio: promedio del stock de fin de día del período. Cobertura promedio = stock promedio ÷ consumo diario promedio del período: cuántos días de consumo había en depósito. Mínimo: el stock más bajo registrado.'],
  diasSS: ['Días bajo stock de seguridad', 'Días en que el stock de fin de día quedó por debajo del stock de seguridad (SS) vigente hoy.'],
  descarte: ['Descarte de tarimas', 'Tarimas rotas o no aptas. Porcentaje = descartadas ÷ (consumidas + descartadas).'],
  difInv: ['Inventario físico contra sistema', '(Stock del sistema − conteo físico) ÷ stock del sistema, sumando los inventarios del período. Positivo: hay menos de lo que indica el sistema. Solo lo ven usuarios autorizados.'],
  grPallet: ['Stretch por pallet', 'Kg de stretch consumidos ÷ tarimas consumidas, en los días que tienen ambos datos, expresado en gramos por pallet.'],
  bobDia: ['Bobinas por día', 'Consumo diario de stretch en kg ÷ 15 kg por bobina.'],
  kgBob: ['Kg por bobina recibida', 'Kg recibidos ÷ bobinas recibidas en los ingresos del período. Si da menos de 15 kg, la planilla subestima las bobinas en stock.'],
  despachos: ['Despachos', 'Cargas de combustible registradas por el surtidor (Cintelink). L por despacho = litros ÷ despachos.'],
  unidades: ['Unidades con consumo', 'Cantidad de unidades distintas que cargaron gasoil en el período. Debajo: qué parte del consumo total suman las 3 unidades que más cargaron (ej.: 45 % = casi la mitad del gasoil lo usaron 3 equipos). Sirve para ver si el consumo depende de pocos equipos.'],
  cobertura: ['Cobertura', 'Stock actual ÷ consumo medio. Consumo medio: mediana de los días con consumo (tarimas y stretch: últimos 120 días; cal: últimos 21) y promedio diario de los últimos 90 días en gasoil.'],
  ss: ['Stock de seguridad (SS)', 'Días SS × consumo medio. Si el stock baja de este valor, el insumo queda en rojo (crítico).'],
  pp: ['Punto de pedido (PP)', 'Días PP × consumo medio. Si el stock baja de este valor hay que lanzar el pedido (naranja).'],
  insCard: ['Tarjeta del insumo', 'Stock: último stock registrado en la planilla. Días: stock ÷ consumo medio (cobertura). El dibujo muestra el nivel respecto del stock máximo definido por el administrador; si no hay, respecto de 1,5 veces el punto de pedido (en gasoil, de la capacidad útil de la cisterna); las líneas punteadas marcan PP (naranja) y SS (rojo). Tocá la tarjeta para ver el detalle.'],
  tend: ['Últimos 30 días', 'Consumo diario promedio de los últimos 30 días completos contra los 30 días anteriores. Flecha arriba: se consume más.'],
  coberturaLista: ['Días de cobertura', 'Stock actual ÷ consumo medio de cada insumo. Las marcas indican los días de SS y de PP configurados.'],
  comparativa: ['Comparativa de períodos', 'Los mismos indicadores para cada período. 2025* y 2026*: del 1 de enero al último día completo de cada año. T3: julio a septiembre. La variación del año compara con el año anterior y la del trimestre con el mismo trimestre del año anterior.'],
  deptos: ['Consumo por departamento', 'Litros y L/día de cada departamento. Cada unidad cuenta en el departamento de su último registro. Var.: L/día del período contra el L/día del período comparado.'],
  unidadesGas: ['Consumo por unidad', 'L/día = litros ÷ días calendario del período. L/día activo = litros ÷ días desde la primera carga de la unidad (gris si son menos de 30 días). Días entre cargas = días activos ÷ despachos. L/h (máquinas) y km/L (camiones) se estiman con horómetro u odómetro, descartando lecturas incoherentes.'],
  proveedores: ['Ingresos por proveedor', 'Cantidad recibida, entregas y participación de cada proveedor en el período.'],
  stock: ['Evolución del stock', 'Stock de fin de día. Las líneas punteadas horizontales son el punto de pedido y el stock de seguridad vigentes hoy. Las líneas verticales naranjas marcan el día en que se cargó cada pedido en Finnegans (con su número) y los triángulos verdes, las recepciones asignadas a pedidos.'],
  mensual: ['Consumo diario por mes', 'Consumo del mes ÷ días del mes con datos. Las barras del período elegido están resaltadas.'],
  cargas: ['Cargas de cisterna', 'Litros descargados por el proveedor en la cisterna, registrados en Cargas_y_Ajustes.']
};

const GLOSARIO = [
  ['SS', 'Stock de seguridad: mínimo para no quedarse sin insumo mientras llega el pedido.'],
  ['PP', 'Punto de pedido: stock en el que hay que lanzar la compra.'],
  ['Máx', 'Stock máximo: nivel hasta el que se completa cada pedido, definido por el administrador.'],
  ['Cobertura', 'Días que alcanza el stock al consumo medio.'],
  ['Consumo medio', 'Mediana de los días con consumo de 120 días (tarimas y stretch) o promedio diario calendario de 21 días (cal) y 90 días (gasoil).'],
  ['u', 'Unidades (tarimas).'], ['kg', 'Kilogramos (stretch).'], ['bob.', 'Bobinas de stretch (15 kg cada una por defecto).'], ['L', 'Litros (gasoil).'],
  ['L/día', 'Litros por día calendario.'], ['L/h', 'Litros por hora de motor (máquinas, con horómetro).'], ['km/L', 'Kilómetros por litro (camiones, con odómetro).'],
  ['CV', 'Coeficiente de variación: desvío estándar ÷ promedio. Mide la irregularidad del consumo.'],
  ['Part.', 'Participación sobre el total.'], ['Var.', 'Variación porcentual contra el período comparado.'], ['Comp.', 'Valor del período comparado.'],
  ['Día operativo', 'Día con consumo mayor a cero.'], ['T1 · T2 · T3', 'Turnos: T1 22:00–06:00, T2 06:00–14:00, T3 14:00–22:00. Control físico y consumo T1 se toman a las 6:00.'],
  ['2025* · 2026*', 'Mismo tramo de cada año: del 1 de enero al último día completo.'], ['T1 a T4 (trimestres)', 'T1 ene–mar, T2 abr–jun, T3 jul–sep, T4 oct–dic.'],
  ['Reserva', 'Litros que no se pueden usar en el fondo de la cisterna (1.100 L).'], ['Cintelink', 'Sistema del surtidor que registra cada despacho de gasoil.']
];

const btnAyuda = k => k && AYUDA[k] ? `<button type="button" class="ayuda-btn" data-ayuda="${k}" aria-label="Cómo se calcula: ${esc(AYUDA[k][0])}">?</button>` : '';

function abrirAyuda(btn) {
  const a = AYUDA[btn.dataset.ayuda];
  if (!a) return;
  const p = $('pop');
  p.innerHTML = `<b>${esc(a[0])}</b><p>${esc(a[1])}</p><a href="#" data-glosario>Ver glosario de abreviaturas</a>`;
  p.classList.add('on');
  const r = btn.getBoundingClientRect();
  const w = Math.min(320, window.innerWidth - 24);
  p.style.width = w + 'px';
  p.style.left = Math.max(12, Math.min(window.innerWidth - w - 12, r.left + r.width / 2 - w / 2)) + 'px';
  const alto = p.offsetHeight;
  p.style.top = (r.bottom + 8 + alto > window.innerHeight ? Math.max(12, r.top - alto - 8) : r.bottom + 8) + 'px';
}

function cerrarAyuda() { $('pop').classList.remove('on'); }

function abrirGlosario() {
  cerrarAyuda();
  const d = $('dlgGlosario');
  $('glosarioLista').innerHTML = GLOSARIO.map(g => `<dt>${esc(g[0])}</dt><dd>${esc(g[1])}</dd>`).join('');
  d.showModal();
}

const btnGlosario = () => `<button type="button" class="btn sm" data-glosario>${ICO.libro}Glosario</button>`;
const btnImprimir = (scope, txt) => verInformes() ? `<button type="button" class="btn sm pri" data-imprimir="${scope}">${ICO.imprimir}${txt || 'Imprimir informe'}</button>` : '';

const AYUDA_COL = {
  'activo': 'Si está tildado, el usuario o destinatario está habilitado.',
  'ajuste': 'Diferencia entre lo contado y lo que indicaba el sistema en ese control. Positivo: había más de lo que figuraba.',
  'bobinas': 'Cantidad de bobinas de stretch recibidas.',
  'cobertura prom.': 'Stock promedio ÷ consumo diario promedio: cuántos días de consumo había en depósito en promedio.',
  'cobertura promedio': 'Stock promedio ÷ consumo diario promedio: cuántos días de consumo había en depósito en promedio.',
  'consumo total': 'Suma de todo lo consumido en el período.',
  'consumo/día': 'Consumo total ÷ días del período.',
  'consumo': 'Consumo promedio por día del período (consumo total ÷ días calendario).',
  'contado': 'Cantidad contada físicamente en el control.',
  'control 6:00': 'Fecha del control físico realizado a las 6:00.',
  'departamento': 'Área a la que pertenecen las unidades que cargaron gasoil.',
  'despachos': 'Cantidad de cargas de gasoil a unidades.',
  'devuelto': 'Cantidad devuelta al proveedor (registros negativos con proveedor).',
  'dif. %': 'Diferencia ÷ stock del sistema, en porcentaje.',
  'diferencia': 'Físico − sistema. Negativo: faltante respecto de lo que indicaba el sistema.',
  'días bajo ss': 'Días del período en que el stock estuvo por debajo del stock de seguridad.',
  'días entre cargas': 'Días activos de la unidad ÷ cantidad de despachos: cada cuántos días carga en promedio.',
  'entregas': 'Cantidad de remitos o ingresos recibidos del proveedor.',
  'estado': 'Situación del registro o del stock (por ejemplo: ok, pedir, bajo SS, pendiente, resuelto).',
  'físico': 'Cantidad contada en el inventario.',
  'ingresado': 'Total recibido del proveedor, sin descontar devoluciones.',
  'ingresos': 'Ingresos netos: lo recibido menos lo devuelto a proveedores.',
  'inventario': 'Fecha del inventario físico.',
  'kg/bobina': 'Kilos recibidos ÷ bobinas recibidas: peso medio de cada bobina.',
  'l/despacho': 'Litros ÷ despachos: carga promedio por despacho.',
  'l/día': 'Litros ÷ días calendario del período.',
  'l/día activo': 'Litros ÷ días desde la primera carga de la unidad dentro del período (en gris si son menos de 30 días).',
  'l/día comp.': 'L/día del período de comparación.',
  'l/h · km/l': 'Rendimiento estimado: litros por hora (máquinas, con horómetro) o kilómetros por litro (vehículos, con odómetro). Se descartan lecturas incoherentes.',
  'litros': 'Litros cargados en el período.',
  'mes': 'Mes calendario.',
  'neto': 'Ingresado − devuelto.',
  'pallets': 'Pallets producidos (tarimas consumidas) en el mes.',
  'part.': 'Participación: porcentaje del consumo total del período.',
  'participación': 'Porcentaje que representa sobre el total ingresado del período.',
  'por entrega': 'Cantidad ingresada ÷ entregas: tamaño promedio de cada entrega.',
  'proveedor': 'Proveedor del ingreso o de la devolución.',
  'sistema': 'Stock que indicaba el sistema en ese momento.',
  'stock prom.': 'Promedio del stock de fin de día del período.',
  'stock promedio': 'Promedio del stock de fin de día del período.',
  'stretch': 'Kilos de stretch consumidos.',
  'teórico': 'Valor calculado con el método estadístico (consumo medio, σ, lead time y nivel de servicio).',
  'vigente': 'Valor guardado que usan hoy el semáforo, los informes y las alertas.',
  'g/pallet': 'Gramos de stretch por pallet = kg de stretch × 1000 ÷ pallets producidos.',
  'último ingreso': 'Fecha y cantidad neta del último ingreso registrado.',
  'unid.': 'Cantidad de unidades del departamento que cargaron.',
  'unidad': 'Equipo o vehículo que cargó gasoil.',
  'var.': 'Variación porcentual respecto del período de comparación.',
  'var. vs. mes ant.': 'Variación porcentual respecto del mes anterior.',
  'días del período': 'Cantidad de días calendario del período.',
  'día pico': 'Mayor consumo registrado en un solo día del período.',
  'días sin consumo': 'Días del período sin consumo registrado.',
  'variabilidad diaria (cv)': 'Coeficiente de variación = desvío estándar ÷ promedio del consumo diario. Más alto: consumo más irregular.',
  'concentración 3 unidades principales': 'Qué parte del consumo total suman las 3 unidades que más cargaron.',
  'descarte': 'Tarimas descartadas (rotas o inutilizables).',
  'stretch por pallet': 'Gramos de stretch por pallet producido.',
  'variación del consumo diario': 'Variación del consumo diario contra el período de comparación de cada columna.',
  'histórico': 'Todo el historial disponible.',
  'últ. 365 d': 'Últimos 365 días.',
  'semanal': 'Recibe el resumen semanal por mail.',
  'alerta pp': 'Recibe la alerta de punto de pedido.',
  'alerta ss': 'Recibe la alerta de stock de seguridad.',
  'previa finde': 'Recibe la alerta de miércoles/jueves cuando un insumo llegaría al punto de pedido durante el fin de semana.',
  'ver inventarios': 'Puede ver y cargar inventarios físicos y ajustes.',
  'rol': 'Tipo de usuario, que define qué puede ver y hacer.',
  'insumo': 'Insumo crítico.',
  'insumos': 'Insumos sobre los que el destinatario recibe mails. Los demás no aparecen en sus correos.',
  'indicador': 'Nombre del indicador.'
};

function normCol(t) { return String(t || '').replace(/\[[^\]]*\]/g, '').replace(/[*:]/g, '').replace(/\s+/g, ' ').trim().toLowerCase(); }

function etiquetarTablas(raiz) {
  (raiz || document).querySelectorAll('table th:not([data-ak]), table.comp tbody td:first-child:not([data-ak])').forEach(c => {
    const k = normCol(c.textContent);
    const txt = AYUDA_COL[k];
    if (!txt) return;
    const ak = 'col_' + k.replace(/[^a-z0-9áéíóúñ]+/g, '_');
    if (!AYUDA[ak]) AYUDA[ak] = [c.textContent.trim(), txt];
    c.dataset.ak = ak;
    if (!c.title) c.title = txt;
  });
}

(function observarTablas() {
  let t = null;
  const obs = new MutationObserver(() => { clearTimeout(t); t = setTimeout(() => etiquetarTablas(document), 60); });
  const go = () => obs.observe(document.body, { childList: true, subtree: true });
  if (document.body) go(); else document.addEventListener('DOMContentLoaded', go);
})();

function ayudaEn(el) {
  const a = AYUDA[el.dataset.ak];
  if (!a) return;
  const p = $('pop');
  p.innerHTML = `<b>${esc(a[0])}</b><p>${esc(a[1])}</p>`;
  p.classList.add('on');
  const r = el.getBoundingClientRect();
  const w = Math.min(320, window.innerWidth - 24);
  p.style.width = w + 'px';
  p.style.left = Math.max(12, Math.min(window.innerWidth - w - 12, r.left + Math.min(r.width, 260) / 2 - w / 2 + 20)) + 'px';
  const alto = p.offsetHeight;
  p.style.top = (r.bottom + 8 + alto > window.innerHeight ? Math.max(12, r.top - alto - 8) : r.bottom + 8) + 'px';
  document.querySelectorAll('.ak-on').forEach(x => x.classList.remove('ak-on'));
  el.classList.add('ak-on');
}

function alternarModoAyuda(forzar) {
  const on = typeof forzar === 'boolean' ? forzar : !document.body.classList.contains('modo-ayuda');
  document.body.classList.toggle('modo-ayuda', on);
  $('btnModoAyuda').classList.toggle('on', on);
  $('btnModoAyuda').querySelector('span').textContent = on ? 'Salir de ayuda' : 'Ayuda';
  if (!on) { cerrarAyuda(); document.querySelectorAll('.ak-on').forEach(x => x.classList.remove('ak-on')); }
  else toast('Modo ayuda: pasá el puntero (o tocá) un indicador para ver cómo se obtiene', 'ok');
}

function kpiHtml(e, l, v, u, d, cls, ak) {
  return `<div class="kpi kacc ${cls || ''}"${ak ? ` data-ak="${ak}" data-vk="k:${ak}"` : ''}>${btnAyuda(ak)}<div class="l"><span class="e">${e}</span>${l}</div><div class="v">${v}${u ? `<small>${u}</small>` : ''}</div><div class="d">${d || '&nbsp;'}</div></div>`;
}

function slugVk(t) { return String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9]+/g, '_').replace(/^_|_$/g, '').toLowerCase(); }

function cardHtml(titulo, sub, cuerpo, extra, ak) {
  return `<div class="card"${extra || ''}${ak ? ` data-ak="${ak}"` : ''} data-vk="c:${slugVk(titulo)}"><div class="card-h"><div class="t"><h3>${titulo}</h3>${sub ? `<span class="sub">${sub}</span>` : ''}</div>${btnAyuda(ak)}</div>${cuerpo}</div>`;
}

function controlRangoHtml() {
  const fin = ST.modelo.fin, r = rangoCalc(fin, '2000-01-01');
  const chips = RG_OPC.map(o => `<button type="button" data-rg="${o.id}" class="${RANGO.modo === o.id ? 'on' : ''}">${o.n}</button>`).join('');
  return `<div class="rango-ctrl no-print"><div class="rg-chips" id="rgChips">${chips}</div>
    <label class="f">Desde<input type="date" id="rgA" value="${r.a > '2000-01-01' ? r.a : ''}" max="${fin}"></label>
    <label class="f">Hasta<input type="date" id="rgB" value="${r.b}" max="${fin}"></label></div>`;
}

function ligarRango(alCambiar) {
  const fin = ST.modelo.fin;
  const ch = $('rgChips');
  if (!ch) return;
  ch.querySelectorAll('button').forEach(b => { b.onclick = () => { rangoGuardar({ modo: b.dataset.rg }); alCambiar(); }; });
  const custom = () => {
    let a = $('rgA').value, b = $('rgB').value;
    if (!a || !b) return;
    if (a > b) { const t = a; a = b; b = t; }
    rangoGuardar({ modo: 'custom', a, b: b > fin ? fin : b });
    alCambiar();
  };
  $('rgA').onchange = custom; $('rgB').onchange = custom;
}

function vistaInsumo(id) {
  ST.insumo = id;
  const I = INSUMOS[id], M = ST.modelo, x = M[id];
  const P = periodos(M.fin, x.inicio);
  if (!P[ST.per]) ST.per = 'rango';
  const p = P[ST.per];
  const k = kpis(id, p);
  const kc = p.cmp ? kpis(id, P[p.cmp]) : null;
  const kc2 = p.cmp2 ? kpis(id, P[p.cmp2]) : null;
  const d1 = compara(k, kc), d2 = compara(k, kc2);
  let rango = `${fFecha(p.a)} al ${fFecha(p.b)} · ${k.dias} días`;
  if (p.a < x.inicio) rango += ` · datos desde ${fFecha(x.inicio)}`;
  if (kc) rango += ` · vs. ${P[p.cmp].nombre}`;
  if (kc2) rango += ` y ${P[p.cmp2].nombre}`;
  const cmp = [d1 !== null ? `<span class="${dClase(d1)}">${d1 > 0 ? '↗️' : '↘️'} ${delta(d1)}</span> vs. ${esc(P[p.cmp].nombre)}` : '', d2 !== null ? `<span class="${dClase(d2)}">${d2 > 0 ? '↗️' : '↘️'} ${delta(d2)}</span> vs. ${esc(P[p.cmp2].nombre)}` : ''].filter(Boolean).join('<br>');
  const u = I.u, dec = I.dec;
  const ks = [
    kpiHtml('📉', 'Consumo diario', fmt(k.lDia, dec), u + '/día', cmp || 'Consumo ÷ días calendario', '', 'lDia'),
    kpiHtml('🏭', 'Por día operativo', fmt(k.lDiaOp, dec), u + '/día', `${fmt(k.diasConsumo)} días con consumo`, '', 'lDiaOp'),
    kpiHtml('🔥', 'Consumo total', fmt(k.cons), u, `Pico ${fmt(k.pico, dec)} el ${fFecha(k.fechaPico)}`, '', 'cons'),
    kpiHtml('📥', 'Ingresos', fmt(k.ingTotal), u, `${fmt(k.entregas)} entregas · ${fmt(k.entregaProm, dec)} por entrega${k.ingDevuelto ? ' · ↩️ ' + fmt(k.ingDevuelto, dec) + ' devuelto' : ''}`, '', 'ing'),
    kpiHtml('📦', 'Stock promedio', fmt(k.stockProm), u, `⏳ Cobertura promedio <b>${fmt(k.coberturaProm, 1)} días</b> · mínimo ${fmt(k.stockMin)}`, '', 'stockProm'),
    kpiHtml('🚨', 'Días bajo SS', fmt(k.diasBajoSS), 'días', `de ${fmt(k.diasConStock)} con stock registrado`, k.diasBajoSS > 0 ? 'bad' : 'ok', 'diasSS')
  ];
  if (id === 'tarimas') ks.push(
    kpiHtml('🗑️', 'Descarte', fmt(k.descarte), u, `${pct(k.descartePct)} de las tarimas usadas`, '', 'descarte'),
    ...(false ? [kpiHtml('📋', 'Inventario vs. sistema', pct(k.difInv), '', `${fmt(k.inventarios)} inventarios`, Math.abs(k.difInv || 0) > 5 ? 'warn' : '', 'difInv')] : []));
  if (id === 'stretch') ks.push(
    kpiHtml('🎁', 'Stretch por pallet', fmt(k.grPallet), 'g', 'Kg de stretch ÷ tarimas consumidas', '', 'grPallet'),
    kpiHtml('🌀', 'Bobinas por día', fmt(k.bobDia, 1), 'bob.', `${fmt(ST.datos.params.kgPorBobina)} kg por bobina`, '', 'bobDia'),
    kpiHtml('⚖️', 'Kg por bobina recibida', fmt(k.kgBobina, 1), 'kg', 'Promedio de los ingresos', '', 'kgBob'),
    ...(false ? [kpiHtml('📋', 'Inventario vs. sistema', pct(k.difInv), '', `${fmt(k.inventarios)} inventarios`, Math.abs(k.difInv || 0) > 5 ? 'warn' : '', 'difInv')] : []));
  if (id === 'gasoil') ks.push(
    kpiHtml('🧾', 'Despachos', fmt(k.despachos), '', `${fmt(k.lDespacho, 1)} L por despacho`, '', 'despachos'),
    kpiHtml('🚛', 'Unidades con consumo', fmt(k.unidades), '', `Las 3 que más cargaron suman ${pct(k.top3)} del consumo`, '', 'unidades'));

  const seg = ORDEN.map(i => `<button data-ins="${i}" class="${i === id ? 'on' : ''}"><span>${INSUMOS[i].ico}</span>${INSUMOS[i].nombre}</button>`).join('');
  const segP = PERIODOS_UI.map(q => `<button data-per="${q.id}" class="${q.id === ST.per ? 'on' : ''}"><span>${q.e}</span>${q.n}</button>`).join('');
  const ctrl = ultimoControl(x);
  app().innerHTML = `<section class="vista" data-vkscope="${id}">
    <div class="seg solo-movil" id="segIns" style="margin-bottom:14px">${seg}</div>
    <div class="card det-hero ${x.estado}" style="--c:var(--c-${id})">
      <span class="ins-ico">${I.ico}</span>
      <div><div class="eyebrow">${I.desc}</div><h1>${I.nombre}</h1>
        <div class="datos"><span class="grande">${fmt(x.stock)} <small>${u}</small></span>
          <span class="tag est-tag">${ESTADO[x.estado]}</span>
          <span class="cob">⏳ <b>${fmt(x.cobertura, 1)}</b> días</span>
          <span class="sub">Consumo medio ${fmt(x.medio, dec)} ${u}/día · PP ${fmt(x.pp)} · SS ${fmt(x.ss)}${x.stockMax ? ' · Máx ' + fmt(x.stockMax) : ''} · último control ${ctrl ? fFecha(ctrl.f) : '—'}</span></div></div>
      ${ilus(id, x.stock, x)}
    </div>
    <div class="barra-per"><div class="seg" id="segPer">${segP}</div><div class="hero-acc">${btnGlosario()}${btnImprimir(id, 'Imprimir informe de ' + I.nombre)}</div></div>${ST.per === 'rango' ? controlRangoHtml() : ''}<p class="rango">🗓️ ${rango}</p>
    <div class="kpis stagger">${ks.map((h, i) => h.replace('class="kpi', `style="--i:${i}" class="kpi`)).join('')}</div>
    <div class="grid g2">
      ${cardHtml('📦 Evolución del stock', (id === 'gasoil' ? `Disponible, sin la reserva de ${fmt(ST.datos.params.reservaCisterna)} L` : 'Con punto de pedido y stock de seguridad actuales') + ((x.pedidos || []).length ? ' · ┆ pedido cargado · ▲ recepción' : ''), '<div class="chart lg"><canvas id="chStock"></canvas></div>', '', 'stock')}
      ${cardHtml('📊 Consumo diario por mes', `${u}/día · resaltado el período elegido`, '<div class="chart lg"><canvas id="chMensual"></canvas></div>', '', 'mensual')}
    </div>
    <div id="esp"></div>
    <div id="esp2"></div>
  </section>`;

  $('segIns').querySelectorAll('button').forEach(b => { b.onclick = () => { location.hash = '#/' + b.dataset.ins; }; });
  $('segPer').querySelectorAll('button').forEach(b => { b.onclick = () => { ST.per = b.dataset.per; LS.set('ic_per2', ST.per); vistaInsumo(id); }; });
  ligarRango(() => vistaInsumo(id));
  requestAnimationFrame(() => { moverPill($('segIns')); moverPill($('segPer')); });

  const ci = colorIns(id);
  const s = x.serie.filter(r => r.f >= p.a && r.f <= p.b && r.stock !== null && r.stock !== undefined);
  grafico('chStock', {
    type: 'line',
    plugins: [pluginPedidos(id, s.map(r => r.f))],
    data: { labels: s.map(r => fFecha(r.f).slice(0, 6) + r.f.slice(2, 4)), datasets: [
      { label: 'Stock', data: s.map(r => r.stock), borderColor: ci, borderWidth: 2, pointRadius: 0, fill: true, tension: 0,
        backgroundColor: ctx => { const { ctx: g, chartArea: a } = ctx.chart; if (!a) return alfa(ci, .15); const gr = g.createLinearGradient(0, a.top, 0, a.bottom); gr.addColorStop(0, alfa(ci, .35)); gr.addColorStop(1, alfa(ci, .02)); return gr; } },
      { label: 'Punto de pedido', data: s.map(() => x.pp), borderColor: cv('--warn'), borderDash: [6, 4], borderWidth: 1.5, pointRadius: 0 },
      { label: 'Stock de seguridad', data: s.map(() => x.ss), borderColor: cv('--bad'), borderDash: [3, 3], borderWidth: 1.5, pointRadius: 0 }
    ].concat(x.stockMax ? [{ label: 'Stock máximo', data: s.map(() => x.stockMax), borderColor: cv('--ok'), borderDash: [10, 4], borderWidth: 1.5, pointRadius: 0 }] : []) },
    options: { maintainAspectRatio: false, interaction: { mode: 'index', intersect: false }, plugins: { legend: { position: 'bottom' }, tooltip: { callbacks: { title: c => fFecha(s[c[0].dataIndex].f), label: c => c.dataset.label + ': ' + fmt(c.parsed.y, dec) + ' ' + u } } }, scales: { x: Object.assign(ejeX(), { ticks: { maxRotation: 0, autoSkip: true, maxTicksLimit: 7 } }), y: ejeY(0) } }
  });
  const men = mensual(id);
  grafico('chMensual', {
    type: 'bar',
    data: { labels: men.map(r => fMes(r.mes)), datasets: [{ label: u + '/día', data: men.map(r => r.v), borderRadius: 6, backgroundColor: men.map(r => (r.mes >= p.a.slice(0, 7) && r.mes <= p.b.slice(0, 7)) ? ci : alfa(ci, .28)) }] },
    options: { maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { callbacks: { label: c => fmt(c.parsed.y, dec) + ' ' + u + '/día' } } }, scales: { x: ejeX(), y: ejeY(0) } }
  });
  if (id === 'tarimas') espTarimas(p);
  if (id === 'stretch') espStretch(p);
  if (id === 'gasoil') espGasoil(p, P);
  if (id === 'cal') espCal(p);
  extrasInsumo(id, p);
}

function verTodos(titulo, html) {
  const d = $('dlgDetalle');
  $('detTitulo').innerHTML = titulo;
  $('detCuerpo').innerHTML = html;
  d.showModal();
  $('detCuerpo').scrollTop = 0;
}

const btnVerTodos = (clave, n, txt) => `<button type="button" class="btn sm ver-todos" data-vertodos="${clave}">${ICO.lista}${txt || 'Ver todos'} (${fmt(n)})</button>`;

function extrasInsumo(id, p) {
  const x = ST.modelo[id], I = INSUMOS[id];
  ST.verTodos = ST.verTodos || {};
  const movs = listaMovimientos(id).filter(m => m.tipo !== 'Control físico' && m.tipo !== 'Inventario' && m.tipo !== 'Medición sonda');
  ST.verTodos.movs = [`${I.ico} Movimientos de ${I.nombre.toLowerCase()}`, `<div class="mov-lista">${filasMov(movs, false)}</div>`];
  const cMov = cardHtml('🧾 Últimos movimientos', 'Los 6 más recientes', `<div class="mov-lista">${filasMov(movs.slice(0, 6), false)}</div>${movs.length > 6 ? `<div class="pie-card">${btnVerTodos('movs', movs.length)}</div>` : ''}`, '', 'movsIns');
  let cAj = '';
  if (false) {
    const ctr = x.serie.filter(r => r.ctrl !== null && r.ctrl !== undefined).slice().reverse();
    const inv = (x.inventario || []).filter(r => r.sis).slice().reverse();
    const uC = id === 'stretch' ? 'bob.' : I.u;
    const filaC = r => `<tr><td>${fFecha(r.f)}</td><td class="n">${fmt(r.ctrl)}</td><td class="n">${fmt(r.aj !== null && r.aj !== undefined ? r.ctrl - r.aj : null)}</td><td class="n"><span class="${(r.aj || 0) < 0 ? 'up' : 'dn'}">${r.aj > 0 ? '+' : ''}${fmt(r.aj)}</span></td></tr>`;
    const filaI = r => { const d = 100 * (r.sis - r.fis) / r.sis; return `<tr><td>${fFecha(r.f)}</td><td class="n">${fmt(r.fis)}</td><td class="n">${fmt(r.sis)}</td><td class="n">${fmt(r.fis - r.sis)}</td><td class="n"><span class="${Math.abs(d) > 5 ? 'up' : 'dn'}">${pct(d)}</span></td></tr>`; };
    const tC = l => `<div class="tw"><table><thead><tr><th>Control 6:00</th><th class="n">Contado [${uC}]</th><th class="n">Sistema [${uC}]</th><th class="n">Ajuste</th></tr></thead><tbody>${l.map(filaC).join('')}</tbody></table></div>`;
    const tI = l => `<div class="tw"><table><thead><tr><th>Inventario</th><th class="n">Físico</th><th class="n">Sistema</th><th class="n">Diferencia</th><th class="n">Dif. %</th></tr></thead><tbody>${l.map(filaI).join('')}</tbody></table></div>`;
    ST.verTodos.ctr = [`🔍 Controles físicos de las 6:00 · ${I.nombre}`, ctr.length ? tC(ctr) : '<div class="empty">Sin controles</div>'];
    ST.verTodos.inv = [`📋 Inventario físico vs. sistema · ${I.nombre}`, inv.length ? tI(inv) : '<div class="empty">Sin inventarios</div>'];
    const ajTot = sumar(ctr.filter(r => r.f >= p.a && r.f <= p.b && r.aj !== null && r.aj !== undefined), 'aj');
    const cuerpo = `<div class="aj-res"><div><span>Ajuste acumulado del período</span><b>${ajTot > 0 ? '+' : ''}${fmt(ajTot)} ${uC}</b></div><div><span>Controles cargados</span><b>${fmt(ctr.length)}</b></div>${id !== 'cal' ? `<div><span>Inventarios</span><b>${fmt(inv.length)}</b></div>` : ''}</div>
      ${ctr.length ? tC(ctr.slice(0, 5)) : '<div class="empty">📭 Sin controles físicos cargados</div>'}
      ${id !== 'cal' && inv.length ? tI(inv.slice(0, 4)) : ''}
      <div class="pie-card">${ctr.length > 5 ? btnVerTodos('ctr', ctr.length, 'Todos los controles') : ''}${inv.length > 4 ? btnVerTodos('inv', inv.length, 'Todos los inventarios') : ''}</div>`;
    cAj = cardHtml('🔐 Ajustes por control físico e inventario', 'Uso interno · contra el stock del sistema', cuerpo, '', 'ajustes');
  }
  const peds = (x.pedidos || []).filter(pd => pd.estado !== 'Anulado').slice().sort((u1, u2) => (u1.f < u2.f ? 1 : -1));
  if (verReportes() && peds.length) {
    const pend = peds.filter(pd => pd.estado === 'Pendiente');
    cAj = cardHtml('🧾 Pedidos en Finnegans', `${pend.length} pendiente${pend.length === 1 ? '' : 's'} de recibir`, `<div class="tw"><table><thead><tr><th>Nº</th><th>Carga Finnegans</th><th class="n">Cantidad</th><th>Estado</th></tr></thead><tbody>${peds.slice(0, 6).map(pd => `<tr><td><b>${esc(pd.numero)}</b></td><td>${fFecha(pd.f)}</td><td class="n">${pd.cant ? fmt(pd.cant) + ' ' + esc(pd.unidad) : '—'}</td><td><span class="tag ${pd.estado === 'Pendiente' ? 't-warn' : 't-ok'}">${pd.estado}</span></td></tr>`).join('')}</tbody></table></div>`, '', 'pedidosIns');
  }
  let cPlan = '';
  const PL = ST.modelo.plan;
  if (id !== 'gasoil' && PL.ok && x.stock !== null) {
    const pr = pronosticoPlan(PL, id, x, ST.modelo.hoy, 45);
    const h30 = pr.serie.slice(0, 30), cons30 = sumar(h30, 'cons'), hist30 = (x.medioHist || 0) * 30;
    cPlan = cardHtml('🏭 Pronóstico con el plan de producción', `Próximos 45 días · ${pr.cubiertos} con plan · ${x.baseConsumo === 'plan' ? 'base vigente: plan' : 'base vigente: histórico'}`, `<div class="aj-res"><div><span>Consumo 30 días (plan)</span><b>${fmt(cons30)} ${I.u}</b><small class="muted">histórico ${fmt(hist30)} · ${hist30 ? (cons30 > hist30 ? '+' : '') + fmt(100 * (cons30 - hist30) / hist30, 0) + ' %' : '—'}</small></div><div><span>Llega al PP</span><b>${pr.fechaPP ? fFecha(pr.fechaPP).slice(0, 5) : '> 45 días'}</b><small class="muted">${pr.fechaPP ? 'en ' + (dn(pr.fechaPP) - dn(ST.modelo.hoy)) + ' días' : ''}</small></div><div><span>Llega al SS</span><b>${pr.fechaSS ? fFecha(pr.fechaSS).slice(0, 5) : '> 45 días'}</b><small class="muted">${pr.fechaSS ? 'en ' + (dn(pr.fechaSS) - dn(ST.modelo.hoy)) + ' días' : ''}</small></div><div><span>En pedidos abiertos</span><b>${fmt(enPedido(x))} ${I.u}</b><small class="muted">no incluidos en la proyección</small></div></div><div class="chart" style="height:180px"><canvas id="chPlan"></canvas></div><p class="nota">Pallets planificados por mes (hoja Necesidades del Cronograma) × cumplimiento histórico ${fmt(PL.factor * 100, 0)} % × consumo por pallet de los últimos 90 días, repartido según el día de la semana. Los días sin plan usan el consumo histórico.</p>`, '', 'planProd');
    ST.planSerie = pr.serie;
  }
  $('esp2').innerHTML = `<div class="grid ${cAj || cPlan ? 'g2' : ''}">${cMov}${cAj}${cPlan}</div>`;
  if (cPlan) {
    const sr = ST.planSerie;
    grafico('chPlan', { type: 'line', data: { labels: sr.map(r => fFecha(r.f).slice(0, 5)), datasets: [
      { label: 'Stock proyectado', data: sr.map(r => Math.max(r.stock, 0)), borderColor: colorIns(id), backgroundColor: alfa(colorIns(id), 0.12), fill: true, pointRadius: 0, tension: 0.25, segment: { borderDash: c => (sr[c.p1DataIndex] && !sr[c.p1DataIndex].plan ? [4, 4] : undefined) } },
      { label: 'Punto de pedido', data: sr.map(() => x.pp), borderColor: cv('--warn'), borderDash: [6, 4], pointRadius: 0, borderWidth: 1.4 },
      { label: 'Stock de seguridad', data: sr.map(() => x.ss), borderColor: cv('--bad'), borderDash: [3, 3], pointRadius: 0, borderWidth: 1.4 }
    ] }, options: { maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { boxWidth: 10, font: { size: 10 } } } }, scales: { x: { ticks: { maxTicksLimit: 8, maxRotation: 0 }, grid: { display: false } } } } });
  } + cardHtml('📋 Comparativa de períodos', 'Histórico, últimos 365 días, año en curso contra el anterior y trimestres', tablaComparativa(id), '', 'comparativa');
  app().querySelectorAll('[data-vertodos]').forEach(b => { b.onclick = () => { const v = ST.verTodos[b.dataset.vertodos]; if (v) verTodos(v[0], v[1]); }; });
}

function tablaProveedores(movs, u, dec, conBob, limite) {
  const g = {};
  movs.forEach(m => {
    const k = m.prov || '(sin proveedor)';
    g[k] = g[k] || { n: 0, q: 0, dev: 0, nd: 0, bob: 0 };
    if (m.cant >= 0) { g[k].n += m.cant > 0 ? 1 : 0; g[k].q += m.cant; g[k].bob += Math.max(m.bob || 0, 0); }
    else { g[k].dev += -m.cant; g[k].nd += 1; }
  });
  const tot = sumar(Object.values(g), 'q'), totDev = sumar(Object.values(g), 'dev');
  const todas = Object.entries(g).sort((a, b) => b[1].q - a[1].q || b[1].dev - a[1].dev);
  if (!todas.length) return '<div class="empty">📭 Sin ingresos en el período</div>';
  const filas = limite ? todas.slice(0, limite) : todas;
  const resto = todas.length - filas.length;
  const max = Math.max.apply(null, filas.map(f => f[1].q).concat([1]));
  const conDev = totDev > 0;
  const nc = 5 + (conDev ? 2 : 0) + (conBob ? 2 : 0);
  return `<div class="tw"><table><thead><tr><th>Proveedor</th><th class="n">Entregas</th><th class="n">Ingresado [${u}]</th>${conDev ? `<th class="n">Devuelto [${u}]</th><th class="n">Neto [${u}]</th>` : ''}<th class="n">Participación</th><th class="n">Por entrega</th>${conBob ? '<th class="n">Bobinas</th><th class="n">Kg/bobina</th>' : ''}</tr></thead><tbody>` +
    filas.map(([p, x]) => `<tr><td>🏷️ ${esc(p)}</td><td class="n">${fmt(x.n)}</td><td class="n">${fmt(x.q, dec)}</td>${conDev ? `<td class="n">${x.dev ? '↩️ ' + fmt(x.dev, dec) : '—'}</td><td class="n">${fmt(x.q - x.dev, dec)}</td>` : ''}<td class="n">${pct(tot ? 100 * x.q / tot : null)}<span class="minibar"><span style="width:${100 * x.q / max}%;background:var(--c, var(--accent))"></span></span></td><td class="n">${x.n ? fmt(x.q / x.n, dec) : '—'}</td>${conBob ? `<td class="n">${x.bob ? fmt(x.bob) : '—'}</td><td class="n">${x.bob ? fmt(x.q / x.bob, 1) : '—'}</td>` : ''}</tr>`).join('') +
    (resto > 0 ? `<tr class="tenue"><td colspan="${nc}">… y ${resto} proveedores más</td></tr>` : '') +
    `<tr class="total"><td>Total</td><td class="n">${fmt(sumar(todas.map(f => f[1].n)))}</td><td class="n">${fmt(tot, dec)}</td>${conDev ? `<td class="n">${fmt(totDev, dec)}</td><td class="n">${fmt(tot - totDev, dec)}</td>` : ''}<td class="n">${tot ? '100,0 %' : '—'}</td><td></td>${conBob ? '<td></td><td></td>' : ''}</tr></tbody></table></div>` +
    (conDev ? `<p class="nota">Las cantidades negativas cargadas con proveedor se toman como devoluciones: no suman a los ingresos ni a la participación.</p>` : '');
}

function espTarimas(p) {
  const x = ST.modelo.tarimas;
  const mv = movsPeriodo(x, p).filter(m => m.tipo === 'Ingreso' || m.tipo === 'Devolución');
  const vi = false;
  $('esp').innerHTML = `<div class="grid ${vi ? 'g2' : ''}">${cardHtml('🏷️ Ingresos por proveedor', 'Período elegido · los 5 principales', tablaProveedores(mv, 'u', 0, false, 5), '', 'proveedores')}${vi ? cardHtml('📋 Inventario físico vs. sistema', 'Últimos 12 inventarios · diferencia (sistema − físico) ÷ sistema · rojo si supera 5 %', '<div class="chart"><canvas id="chE1"></canvas></div>', '', 'difInv') : ''}</div>` +
    cardHtml('🔁 Consumo, ingresos y descarte por mes', 'Unidades · últimos 18 meses', '<div class="chart lg"><canvas id="chE2"></canvas></div>');
  const inv = x.inventario.filter(r => r.sis).slice(-12);
  if (vi) grafico('chE1', {
    type: 'bar',
    data: { labels: inv.map(r => fFecha(r.f).slice(0, 5)), datasets: [{ data: inv.map(r => 100 * (r.sis - r.fis) / r.sis), borderRadius: 5, backgroundColor: inv.map(r => Math.abs((r.sis - r.fis) / r.sis) > 0.05 ? cv('--bad') : cv('--ok')) }] },
    options: { maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { callbacks: { label: c => pct(c.parsed.y) + ` · físico ${fmt(inv[c.dataIndex].fis)} · sistema ${fmt(inv[c.dataIndex].sis)}` } } }, scales: { x: ejeX(), y: Object.assign(ejeY(0), { beginAtZero: true }) } }
  });
  const g = {};
  x.serie.filter(r => r.f <= ST.modelo.fin).forEach(r => { const m = r.f.slice(0, 7); g[m] = g[m] || { c: 0, i: 0, d: 0 }; g[m].c += r.cons; g[m].i += r.ing; g[m].d += r.desc; });
  const ms = Object.keys(g).sort().slice(-18);
  grafico('chE2', {
    type: 'bar',
    data: { labels: ms.map(fMes), datasets: [
      { label: 'Consumo', data: ms.map(m => g[m].c), backgroundColor: colorIns('tarimas'), borderRadius: 5 },
      { label: 'Ingresos', data: ms.map(m => g[m].i), backgroundColor: cv('--s1'), borderRadius: 5 },
      { label: 'Descarte (eje derecho)', data: ms.map(m => g[m].d), type: 'line', borderColor: cv('--bad'), backgroundColor: cv('--bad'), yAxisID: 'y2', pointRadius: 2.5, tension: .25 }
    ] },
    options: { maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } }, scales: { x: ejeX(), y: ejeY(0), y2: { position: 'right', beginAtZero: true, grid: { display: false }, border: { display: false }, ticks: { callback: v => fmt(v) } } } }
  });
}

function espStretch(p) {
  const x = ST.modelo.stretch;
  const mv = movsPeriodo(x, p).filter(m => m.tipo !== 'Envío');
  const vi = false;
  $('esp').innerHTML = `<div class="grid ${vi ? 'g3' : 'g2'}">${cardHtml('🏷️ Ingresos por proveedor', 'Período elegido · los 5 principales', tablaProveedores(mv, 'kg', 1, true, 5), '', 'proveedores')}${cardHtml('🎁 Stretch por pallet', 'Gramos por tarima consumida · últimos 18 meses', '<div class="chart"><canvas id="chE1"></canvas></div>', '', 'grPallet')}${vi ? cardHtml('📋 Inventario físico vs. sistema', 'Bobinas · últimos 12 inventarios', '<div class="chart"><canvas id="chE2"></canvas></div>', '', 'difInv') : ''}</div>`;
  const tar = {};
  ST.modelo.tarimas.serie.forEach(r => { tar[r.f] = r.cons; });
  const g = {};
  x.serie.filter(r => r.f <= ST.modelo.fin && r.cons > 0 && tar[r.f] > 0).forEach(r => { const m = r.f.slice(0, 7); g[m] = g[m] || { kg: 0, p: 0 }; g[m].kg += r.cons; g[m].p += tar[r.f]; });
  const ms = Object.keys(g).sort().slice(-18);
  const ci = colorIns('stretch');
  grafico('chE1', {
    type: 'line',
    data: { labels: ms.map(fMes), datasets: [{ label: 'g/pallet', data: ms.map(m => 1000 * g[m].kg / g[m].p), borderColor: ci, backgroundColor: ci, pointRadius: 3.5, tension: .25 }] },
    options: { maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { callbacks: { label: c => fmt(c.parsed.y) + ' g/pallet' } } }, scales: { x: ejeX(), y: Object.assign(ejeY(0), { beginAtZero: false }) } }
  });
  const inv = x.inventario.slice(-12);
  if (vi) grafico('chE2', {
    type: 'bar',
    data: { labels: inv.map(r => fFecha(r.f).slice(0, 5)), datasets: [{ label: 'Físico', data: inv.map(r => r.fis), backgroundColor: ci, borderRadius: 5 }, { label: 'Sistema', data: inv.map(r => r.sis), backgroundColor: cv('--line-2'), borderRadius: 5 }] },
    options: { maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } }, scales: { x: ejeX(), y: ejeY(0) } }
  });
}

function espCal(p) {
  const x = ST.modelo.cal;
  const s = x.serie.filter(r => r.f >= p.a && r.f <= p.b).slice(-45);
  $('esp').innerHTML = `<div class="grid g-21">${cardHtml('📆 Consumo diario', 'Bolsas por día · últimos 45 días del período', '<div class="chart"><canvas id="chE1"></canvas></div>', '', 'consDia')}${cardHtml('📥 Ingresos', 'Período elegido · por proveedor', tablaProveedores(movsPeriodo(x, p), 'bolsas', 0, false, 5), '', 'proveedores')}</div>`;
  grafico('chE1', {
    type: 'bar',
    data: { labels: s.map(r => fFecha(r.f).slice(0, 5)), datasets: [{ label: 'Consumo', data: s.map(r => r.cons), backgroundColor: colorIns('cal'), borderRadius: 5 } ] },
    options: { maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: ejeX(), y: ejeY(0) } }
  });
}

const EM_DEP = { 'Máquinas cargadoras': '🚜', 'Camiones': '🚛', 'Autoelevadores': '🏗️', 'Camionetas': '🛻', 'Generador': '⚡', 'Mantenimiento': '🔧', 'Otros': '❔', 'Sin identificar (#)': '❔' };
const vtxt = v => v === null || v === undefined ? '—' : v > 999 ? '> +999 %' : delta(v);

function tablaComparativa(id) {
  const I = INSUMOS[id], x = ST.modelo[id], dec = I.dec;
  const P = periodos(ST.modelo.fin, x.inicio);
  const cols = [['hist', 'Histórico'], ['u365', 'Últ. 365 d'], ['ytd_ant', P.ytd_ant.a.slice(0, 4) + '*'], ['ytd', P.ytd.a.slice(0, 4) + '*'], ['trim_yoy', P.trim_yoy.nombre], ['trim_ant', P.trim_ant.nombre], ['trim', P.trim.nombre]];
  const K = {};
  cols.forEach(([c]) => { K[c] = kpis(id, P[c]); });
  const filas = [
    ['Días del período', 'dias', 0], [`Consumo [${I.u}/día]`, 'lDia', dec], [`Consumo total [${I.u}]`, 'cons', 0], ['Ingresos [' + I.u + ']', 'ingTotal', 0],
    [`Día pico [${I.u}]`, 'pico', 0], ['Días sin consumo', 'diasSin', 0], ['Variabilidad diaria (CV)', 'cv', 2], ['Stock promedio', 'stockProm', 0], ['Cobertura promedio [días]', 'coberturaProm', 1]
  ];
  if (id === 'gasoil') filas.push(['Despachos', 'despachos', 0], ['Litros por despacho', 'lDespacho', 1], ['Unidades con consumo', 'unidades', 0], ['Concentración: 3 unidades principales [%]', 'top3', 1]);
  if (id === 'tarimas') filas.push(['Descarte [u]', 'descarte', 0], ['Descarte [%]', 'descartePct', 1]);
  if (id === 'stretch') filas.push(['Stretch por pallet [g]', 'grPallet', 0]);
  return `<div class="tw"><table class="comp"><thead><tr><th>Indicador</th>${cols.map(c => `<th class="n">${esc(c[1])}</th>`).join('')}</tr></thead><tbody>${filas.map(f => `<tr><td>${f[0]}</td>${cols.map(c => `<td class="n">${fmt(K[c[0]][f[1]], f[2])}</td>`).join('')}</tr>`).join('')}
    <tr class="total"><td>Variación del consumo diario</td>${cols.map(c => { const p = P[c[0]]; const d = p.cmp ? compara(K[c[0]], K[p.cmp]) : null; return `<td class="n"><span class="${dClase(d)}">${d === null ? '' : delta(d)}</span></td>`; }).join('')}</tr></tbody></table></div>
    <p class="nota">* Mismo tramo del año: del 01/01 al ${fFecha(P.ytd.b).slice(0, 5)}. La variación del año en curso se compara con el año anterior y la del último trimestre con el mismo trimestre del año anterior.</p>`;
}

function tablaUnidadesGasoil(p, P, opciones) {
  const o = opciones || {};
  const U = gasoilUnidades(p, P);
  const conC = !!p.cmp;
  const deps = {};
  U.forEach(r => { (deps[r.d] = deps[r.d] || []).push(r); });
  const orden = Object.entries(deps).sort((a, b) => sumar(b[1], 'l') - sumar(a[1], 'l'));
  const max = Math.max.apply(null, U.map(r => r.lDia).concat([1]));
  const nc = conC ? 11 : 9;
  const lista = o.top ? orden.map(([d, rs]) => [d, rs.slice(0, o.top)]) : orden;
  return `<div class="tw${o.top ? '' : ' max'}"><table><thead><tr><th>Unidad</th><th class="n">L/día</th><th class="n" title="Litros ÷ días desde la primera carga de la unidad">L/día activo</th><th class="n">Litros</th><th class="n">Part.</th><th class="n">Despachos</th><th class="n">L/despacho</th><th class="n">Días entre cargas</th><th class="n">L/h · km/L</th>${conC ? '<th class="n">L/día comp.</th><th class="n">Var.</th>' : ''}</tr></thead><tbody>` +
    lista.map(([d, rs]) => `<tr class="grupo"><td colspan="${nc}">${EM_DEP[d] || '🚗'} ${esc(d)} · ${fmt(sumar(rs, 'lDia'), 1)} L/día</td></tr>` + rs.map(r => `<tr><td>${esc(r.u)}</td><td class="n">${fmt(r.lDia, 1)}<span class="minibar"><span style="width:${100 * r.lDia / max}%"></span></span></td><td class="n${r.diasAct < 30 ? ' tenue' : ''}">${fmt(r.lDiaAct, 1)}</td><td class="n">${fmt(r.l)}</td><td class="n">${pct(r.part)}</td><td class="n">${fmt(r.n)}</td><td class="n">${fmt(r.lDesp, 1)}</td><td class="n">${fmt(r.intervalo, 1)}</td><td class="n">${r.lh ? fmt(r.lh, 2) + ' L/h' : r.kml ? fmt(r.kml, 2) + ' km/L' : '—'}</td>${conC ? `<td class="n">${r.nueva ? '—' : fmt(r.lDiaCmp, 1)}</td><td class="n"><span class="${dClase(r.delta)}">${r.nueva ? '🆕 Nueva' : vtxt(r.delta)}</span></td>` : ''}</tr>`).join('')).join('') + '</tbody></table></div>';
}

function tablaDeptosGasoil(p, P) {
  const G = agruparGasoil(p, P);
  const conC = !!G.c;
  const dv = (l, lc) => conC ? (lc ? 100 * (l / G.dias - lc / G.diasC) / (lc / G.diasC) : null) : null;
  const deps = Object.entries(G.dep).sort((a, b) => b[1].l - a[1].l);
  return `<div class="tw"><table><thead><tr><th>Departamento</th><th class="n">Unid.</th><th class="n">Litros</th><th class="n">L/día</th><th class="n">Part.</th>${conC ? '<th class="n">L/día comp.</th><th class="n">Var.</th>' : ''}</tr></thead><tbody>` +
    deps.map(([d, x]) => { const v = dv(x.l, G.depC[d]); return `<tr><td>${EM_DEP[d] || '🚗'} ${esc(d)}</td><td class="n">${x.u.size}</td><td class="n">${fmt(x.l)}</td><td class="n">${fmt(x.l / G.dias, 1)}</td><td class="n">${pct(100 * x.l / G.tot)}</td>${conC ? `<td class="n">${G.depC[d] ? fmt(G.depC[d] / G.diasC, 1) : '—'}</td><td class="n"><span class="${dClase(v)}">${G.depC[d] ? vtxt(v) : '🆕 Nuevo'}</span></td>` : ''}</tr>`; }).join('') +
    `<tr class="total"><td>Total planta</td><td class="n">${fmt(sumar(deps.map(d => d[1].u.size)))}</td><td class="n">${fmt(G.tot)}</td><td class="n">${fmt(G.tot / G.dias, 1)}</td><td class="n">100,0 %</td>${conC ? '<td></td><td></td>' : ''}</tr></tbody></table></div>`;
}

function datosMensualGasoil() {
  const x = ST.modelo.gasoil, fin = ST.modelo.fin;
  const totD = {};
  x.tx.forEach(t => { totD[t.d] = (totD[t.d] || 0) + t.l; });
  const top = Object.entries(totD).sort((a, b) => b[1] - a[1]).slice(0, 3).map(e => e[0]);
  const series = top.concat(['Resto']);
  const g = {}, dias = {};
  x.serie.filter(r => r.f <= fin).forEach(r => { const m = r.f.slice(0, 7); dias[m] = (dias[m] || 0) + 1; });
  x.tx.filter(t => t.f <= fin).forEach(t => { const m = t.f.slice(0, 7), s = top.includes(t.d) ? t.d : 'Resto'; g[m + '|' + s] = (g[m + '|' + s] || 0) + t.l; });
  const ms = Object.keys(dias).sort().slice(-18);
  return { ms, series, val: (m, s) => (g[m + '|' + s] || 0) / dias[m] };
}

function graficoDeptosMes(idCanvas, animar) {
  const D = datosMensualGasoil();
  grafico(idCanvas, {
    type: 'bar',
    data: { labels: D.ms.map(fMes), datasets: D.series.map((s, i) => ({ label: s, data: D.ms.map(m => D.val(m, s)), backgroundColor: cv(PALETA[i]), borderRadius: 3 })) },
    options: { animation: animar === false ? false : undefined, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: animar === false ? { font: { size: 9 }, boxHeight: 6, padding: 6 } : {} }, tooltip: { callbacks: { label: c => c.dataset.label + ': ' + fmt(c.parsed.y, 1) + ' L/día' } } }, scales: { x: Object.assign(ejeX(), { stacked: true }, animar === false ? { ticks: { font: { size: 9 }, maxRotation: 0, autoSkip: true, maxTicksLimit: 8 } } : {}), y: Object.assign(ejeY(0), { stacked: true }, animar === false ? { ticks: { font: { size: 9 }, callback: v => fmt(v) } } : {}) } }
  });
}

function espGasoil(p, P) {
  const cargas = movsPeriodo(ST.modelo.gasoil, p).filter(m => m.tipo === 'Carga cisterna').slice().reverse();
  const filaC = m => `<div class="mov"><span class="e">🛢️</span><div class="t"><b>${fFecha(m.f)}</b><div class="sub">${esc(m.obs || 'Carga de cisterna')}</div></div><div class="q">${fmt(m.cant)} L</div></div>`;
  ST.verTodos = ST.verTodos || {};
  ST.verTodos.cargas = ['🛢️ Cargas de cisterna del período', `<div class="mov-lista">${cargas.map(filaC).join('')}</div>`];
  ST.verTodos.unidades = ['🚛 Consumo diario promedio por unidad · todas', tablaUnidadesGasoil(p, P)];
  const nU = gasoilUnidades(p, P).length;
  const tCargas = cargas.length ? `<div class="mov-lista">${cargas.slice(0, 5).map(filaC).join('')}</div><p class="nota">${cargas.length} cargas · ${fmt(sumar(cargas, 'cant'))} L · ${fmt(sumar(cargas, 'cant') / cargas.length)} L por carga</p>${cargas.length > 5 ? `<div class="pie-card">${btnVerTodos('cargas', cargas.length, 'Todas las cargas')}</div>` : ''}` : '<div class="empty">📭 Sin cargas en el período (el registro empieza en 2026)</div>';
  $('esp').innerHTML = `<div class="grid g-21">${cardHtml('🏢 Consumo por departamento', 'Cada unidad cuenta en el departamento de su último registro', tablaDeptosGasoil(p, P), '', 'deptos')}${cardHtml('🛢️ Cargas de cisterna', 'Período elegido', tCargas, '', 'cargas')}</div>` +
    cardHtml('🚛 Unidades de mayor consumo', 'Las 3 principales de cada departamento', tablaUnidadesGasoil(p, P, { top: 3 }) + `<div class="pie-card">${btnVerTodos('unidades', nU, 'Todas las unidades')}</div>`, '', 'unidadesGas') +
    cardHtml('📊 Consumo por departamento y mes', 'L/día · últimos 18 meses', '<div class="chart lg"><canvas id="chE1"></canvas></div>', '', 'deptos');
  graficoDeptosMes('chE1');
}

function campoHtml(c, op, ins) {
  const hoy = hoyLocal();
  const ahora = new Date().toTimeString().slice(0, 5);
  switch (c) {
    case 'fecha': return `<label class="f">📅 Fecha<input type="date" name="fecha" value="${hoy}" max="${hoy}" required></label>`;
    case 'hora': return `<label class="f">🕐 Hora<input type="time" name="hora" value="${ahora}"></label>`;
    case 'cantidad': return `<label class="f">🔢 ${op.etiqueta || 'Cantidad [' + INSUMOS[ins].u + ']'}<input type="number" name="cantidad" min="0" step="1" required inputmode="numeric"></label>`;
    case 'kg': return '<label class="f">⚖️ Kilos<input type="number" name="kg" step="0.1" required inputmode="decimal"></label>';
    case 'bobinas': return '<label class="f">🧻 Bobinas<input type="number" name="bobinas" step="1" inputmode="numeric" placeholder="kg ÷ 15"></label>';
    case 'valor': return `<label class="f">${op.id === 'sondaGasoil' ? '📏' : '🛢️'} ${op.etiqueta}<input type="number" name="valor" min="0" step="${op.id === 'sondaGasoil' ? '0.1' : '1'}" required inputmode="decimal"></label>`;
    case 'proveedor': {
      const lista = (ST.datos ? ST.datos.proveedores : []).filter(p => p.insumo.toLowerCase() === INSUMOS[ins].nombre.toLowerCase() && p.proveedor !== 'Envío').map(p => p.proveedor);
      return `<label class="f">🏷️ Proveedor<select name="proveedor" ${op.provOpcional ? '' : 'required'}><option value="">${op.provOpcional ? '(sin proveedor)' : 'Elegir…'}</option>${lista.map(p => `<option>${esc(p)}</option>`).join('')}</select></label>`;
    }
    case 'provTexto': return '<label class="f">🏷️ Proveedor<input type="text" name="proveedor" maxlength="80"></label>';
    case 'remito': return '<label class="f">🧾 Remito<input type="text" name="remito" maxlength="40"></label>';
    case 'pedido': {
      const ps = ST.modelo ? pedidosPendientes(ST.modelo[ins]).slice().sort((a, b) => (a.f < b.f ? -1 : 1)) : [];
      const sel = ST.regPedido && ps.some(p => p.id === ST.regPedido) ? ST.regPedido : (ps[0] ? ps[0].id : '');
      return `<label class="f">📦 Pedido Finnegans<select name="pedido"><option value="">(sin pedido)</option>${ps.map(p => `<option value="${esc(p.id)}" data-prov="${esc(claveProvCli(p.prov))}" ${p.id === sel ? 'selected' : ''}>Nº ${esc(p.numero)} · ${fFecha(p.f).slice(0, 5)}${p.periodo ? ' · ' + fMes(p.periodo) : ''}${p.saldo !== null ? ' · saldo ' + fmt(p.saldo) + ' ' + INSUMOS[ins].u : ''}</option>`).join('')}</select></label><label class="chk full"><span class="switch"><input type="checkbox" id="regRepartir" ${ST.repartir === false ? '' : 'checked'}><span></span></span>Si la entrega supera el saldo, pasar el excedente al siguiente pedido abierto del mismo proveedor</label><div class="full rep-prev" id="repPrev" hidden></div>`;
    }
    case 'obs': return '<label class="f w2">💬 Observaciones<input type="text" name="obs" maxlength="200"></label>';
    case 'sobrescribir': return '<label class="chk full"><span class="switch"><input type="checkbox" name="sobrescribir"><span></span></span>Sobrescribir si ya hay un consumo cargado</label>';
    default: return '';
  }
}

function vistaRegistrar() {
  if (!OPS[ST.regIns]) ST.regIns = 'tarimas';
  const ins = ST.regIns;
  const ops = OPS[ins].filter(o => o.id !== 'inventario' && o.id !== 'controlFisico');
  if (!ops.find(o => o.id === ST.regOp)) ST.regOp = ops[0].id;
  const op = ops.find(o => o.id === ST.regOp);
  const M = ST.modelo;
  $('adm').innerHTML = `<div class="grid g-21">
      <div class="card">
        <div class="paso"><span class="nro">1</span><h3>¿Qué insumo?</h3></div>
        <div class="tiles grandes" id="tIns">${ORDEN.map(i => `<button type="button" class="tile ${i === ins ? 'on' : ''}" data-ins="${i}"><span class="e">${INSUMOS[i].ico}</span><span><b>${INSUMOS[i].nombre}</b><br><small>${M ? fmt(M[i].stock) + ' ' + INSUMOS[i].u : ''}</small></span></button>`).join('')}</div>
        <div class="paso" style="margin-top:18px"><span class="nro">2</span><h3>¿Qué operación?</h3></div>
        <div class="tiles" id="tOps">${ops.map(o => `<button type="button" class="tile ${o.id === op.id ? 'on' : ''}" data-op="${o.id}"><span class="e">${o.emoji}</span><b>${o.nombre}</b></button>`).join('')}</div>
        <div class="paso" style="margin-top:18px"><span class="nro">3</span><h3>Datos</h3></div>
        <div class="ayuda-op"><span>💡</span><span>${esc(op.ayuda || '')}</span></div>
        <form id="formReg" autocomplete="off">
          <div class="form">${op.campos.map(c => campoHtml(c, op, ins)).join('')}</div>
          <div class="vista-previa vacia" id="prev">👀 Completá los datos para ver cómo queda el stock</div>
          <div class="acciones"><button class="btn" type="reset">🧹 Limpiar</button><button class="btn pri brillo" type="submit" id="btnGuardar">💾 Guardar</button></div>
        </form>
      </div>
      <div class="card"><div class="card-h"><div class="t"><h3>${INSUMOS[ins].ico} Últimos registros</h3><span class="sub">${INSUMOS[ins].nombre}</span></div></div><div class="mov-lista">${filasMov(listaMovimientos(ins).slice(0, 12), false)}</div></div>
    </div>`;
  $('tIns').querySelectorAll('[data-ins]').forEach(b => { b.onclick = () => { ST.regIns = b.dataset.ins; ST.regOp = null; vistaRegistrar(); }; });
  $('tOps').querySelectorAll('[data-op]').forEach(b => { b.onclick = () => { ST.regOp = b.dataset.op; vistaRegistrar(); }; });
  const f = $('formReg');
  const selP = f.querySelector('select[name="pedido"]'), inP = f.querySelector('[name="proveedor"]');
  if (selP && inP) {
    const fijo = ST.regPedido;
    const filtrar = () => {
      const k = claveProvCli(inP.value);
      const ops = Array.from(selP.options).slice(1);
      let primero = null;
      ops.forEach(o => { const ok = !k || !o.dataset.prov || o.dataset.prov === k; o.hidden = !ok; o.disabled = !ok; if (ok && !primero) primero = o; });
      if (fijo && ops.some(o => o.value === fijo && !o.disabled)) selP.value = fijo;
      else if (!selP.selectedOptions[0] || selP.selectedOptions[0].disabled || !selP.value) selP.value = primero ? primero.value : '';
      const n = ops.filter(o => !o.disabled).length;
      selP.title = k ? n + ' pedido' + (n === 1 ? '' : 's') + ' abierto' + (n === 1 ? '' : 's') + ' de ese proveedor' : '';
    };
    inP.addEventListener('change', filtrar);
    inP.addEventListener('input', filtrar);
    filtrar();
  }
  const repPrev = () => {
    const el = $('repPrev');
    if (!el || !selP || !ST.modelo) return;
    const fd = new FormData(f);
    const q = parseFloat(fd.get('cantidad') || fd.get('kg') || fd.get('valor'));
    if (!selP.value || !(q > 0)) { el.hidden = true; return; }
    const peds = pedidosPendientes(ST.modelo[ins]).map(p => Object.assign({ ins }, p));
    const r = repartoIngreso(peds, saldosPedidos(peds), { cant: q, libre: q, prov: fd.get('proveedor') || '', f: fd.get('fecha') || hoyLocal() }, selP.value, $('regRepartir').checked);
    el.hidden = false;
    el.innerHTML = textoRepartoCli(r, INSUMOS[ins].u, true);
  };
  if ($('regRepartir')) $('regRepartir').onchange = ev => { ST.repartir = ev.target.checked; repPrev(); };
  repPrev();
  f.oninput = () => { vistaPrevia(ins, op); repPrev(); };
  f.onreset = () => setTimeout(() => vistaPrevia(ins, op), 0);
  f.onsubmit = e => enviar(e, ins, op);
}

function vistaPrevia(ins, op) {
  const el = $('prev');
  const M = ST.modelo;
  if (!el || !M) return;
  const fd = new FormData($('formReg'));
  const x = M[ins], I = INSUMOS[ins];
  const fecha = fd.get('fecha');
  const dia = x.serie.find(r => r.f === fecha);
  let svg = '', html = '';
  if (op.id === 'sondaGasoil') {
    const cm = parseFloat(fd.get('valor'));
    if (cm > 0) {
      const l = litrosSonda(cm), disp = l - ST.datos.params.reservaCisterna;
      svg = ilus('gasoil', disp, x);
      html = `<b>${fmt(l)} L en cisterna</b>${fmt(disp)} L disponibles (sin reserva).${dia && dia.stockTot !== null ? `<br>Stock teórico del día: ${fmt(dia.stockTot)} L · diferencia ${fmt(l - dia.stockTot)} L.` : ''}`;
    }
  } else if (op.id === 'controlFisico') {
    const q = parseFloat(fd.get('cantidad'));
    if (dia && isFinite(q)) {
      const sis = ins === 'stretch' ? (dia.ini !== null ? dia.ini / ST.datos.params.kgPorBobina - (dia.consT1 || 0) : null) : (dia.sist !== null ? dia.sist - (dia.consT1 || 0) : null);
      if (sis !== null) html = `<div class="antes-despues"><div class="caja"><span>Sistema 6:00</span><b>${fmt(sis)}</b></div>➡️<div class="caja"><span>Contado</span><b>${fmt(q)}</b></div><div class="caja"><span>Ajuste</span><b class="${q - sis < 0 ? 'up' : 'dn'}">${fmt(q - sis)}</b></div></div>`;
    }
  } else if (op.id === 'inventario') {
    const q = parseFloat(fd.get('cantidad'));
    const s = x.ultimo;
    if (s && isFinite(q)) {
      const sis = ins === 'stretch' ? s.stockBob : s.stock;
      const d = sis ? 100 * (sis - q) / sis : null;
      html = `<div class="antes-despues"><div class="caja"><span>Sistema ${fFecha(s.f).slice(0, 5)}</span><b>${fmt(sis)}</b></div>🆚<div class="caja"><span>Físico</span><b>${fmt(q)}</b></div><div class="caja"><span>Diferencia</span><b class="${Math.abs(d || 0) > 5 ? 'up' : 'dn'}">${pct(d)}</b></div></div>`;
    }
  } else if (op.id === 'consumoStretch') {
    const kg = parseFloat(fd.get('kg'));
    const tar = M.tarimas.serie.find(r => r.f === fecha);
    const partes = [];
    if (dia && dia.consCargado) partes.push(`⚠️ Ya hay ${fmt(dia.cons, 1)} kg cargados para esa fecha.`);
    if (tar && tar.cons > 0 && kg > 0) partes.push(`<b>${fmt(1000 * kg / tar.cons)} g/pallet</b>sobre ${fmt(tar.cons)} pallets producidos ese día.`);
    html = partes.join('<br>');
  } else {
    const q = parseFloat(fd.get('cantidad') || fd.get('kg') || fd.get('valor'));
    const s = x.ultimo;
    if (s && isFinite(q)) {
      const signo = /envio|descarte/i.test(op.id) ? -1 : 1;
      const nuevo = s.stock + signo * q;
      svg = ilus(ins, nuevo, x);
      html = `<div class="antes-despues"><div class="caja"><span>Stock actual</span><b>${fmt(s.stock)}</b></div>${signo > 0 ? '➕' : '➖'}<div class="caja"><span>${signo > 0 ? 'Ingresa' : 'Sale'}</span><b>${fmt(q, I.dec)}</b></div>🟰<div class="caja"><span>Queda</span><b>${fmt(nuevo)} ${I.u}</b></div></div><div class="sub" style="margin-top:6px">⏳ ${fmt(x.medio ? nuevo / x.medio : null, 1)} días de cobertura</div>`;
    }
  }
  if (!html) { el.className = 'vista-previa vacia'; el.innerHTML = '👀 Completá los datos para ver cómo queda el stock'; return; }
  el.className = 'vista-previa' + (svg ? '' : ' sin-ilus');
  el.style.gridTemplateColumns = svg ? '' : '1fr';
  el.innerHTML = (svg ? `<div class="${x.estado === 'na' ? '' : ''}" style="--est:var(--c-${ins})">${svg}</div>` : '') + `<div class="txt">${html}</div>`;
}

async function enviar(e, ins, op) {
  e.preventDefault();
  const fd = new FormData($('formReg'));
  const p = { accion: op.id, insumo: ins };
  op.campos.forEach(c => { if (c === 'sobrescribir') p.sobrescribir = fd.get('sobrescribir') === 'on'; else if (c === 'provTexto') p.proveedor = fd.get('proveedor'); else p[c] = fd.get(c); });
  if (p.pedido) p.repartir = $('regRepartir') ? $('regRepartir').checked : true;
  const b = $('btnGuardar');
  b.disabled = true;
  b.textContent = '⏳ Guardando…';
  guardando(true, 'Guardando en la planilla…');
  try {
    const msg = await apiPost(p);
    toast(msg || 'Registrado', 'ok');
    ST.regPedido = null;
    await cargar(true);
  } catch (err) {
    toast(err.message, 'bad');
    b.disabled = false;
    b.textContent = '💾 Guardar';
  } finally { guardando(false); }
}

function filasMov(l, conAnular) {
  if (!l.length) return '<div class="empty">📭 Sin registros</div>';
  return l.map(m => `<div class="mov ${esc(m.tipo)}"><span class="e">${EMOJI_TIPO[m.tipo] || '•'}</span>
    <div class="t"><b>${esc(m.tipo)}</b> <span class="sub">· ${fFecha(m.f)}${m.prov ? ' · ' + esc(m.prov) : ''}</span><div class="sub">${[m.remito ? '🧾 ' + esc(m.remito) : '', m.obs ? '💬 ' + esc(m.obs) : ''].filter(Boolean).join(' · ') || '&nbsp;'}</div></div>
    <div class="q">${esc(m.det)}${conAnular && m.hoja ? `<button class="btn sm dan" data-anular="${m.hoja}|${m.fila}|${m.f}|${m.q}">🗑️ Anular</button>` : ''}</div></div>`).join('');
}

function vistaMovimientos() {
  const ins = ST.movIns;
  const fl = ST.movFiltro || { desde: '', hasta: '', q: '' };
  app().innerHTML = `<section class="vista">
    <div class="hero"><div><div class="eyebrow">Historial</div><h1>Movi<span>mientos</span></h1><p class="sub">Ingresos, envíos, descartes, controles e inventarios.</p></div></div>
    <div class="bar"><div class="seg" id="segMov">${ORDEN.map(i => `<button data-ins="${i}" class="${i === ins ? 'on' : ''}"><span>${INSUMOS[i].ico}</span>${INSUMOS[i].nombre}</button>`).join('')}</div>
      <div class="filtros"><label class="f ancho">🔎 Buscar<input type="search" id="mBuscar" placeholder="Proveedor, remito, obs." value="${esc(fl.q)}"></label></div></div>
    ${controlRangoHtml()}
    <div class="card"><div class="mov-lista" id="listaMov"></div><p class="nota" id="movNota"></p></div></section>`;
  $('segMov').querySelectorAll('button').forEach(b => { b.onclick = () => { ST.movIns = b.dataset.ins; vistaMovimientos(); }; });
  requestAnimationFrame(() => moverPill($('segMov')));
  $('mBuscar').oninput = filtrarMov;
  ligarRango(vistaMovimientos);
  filtrarMov();
}

function filtrarMov() {
  const ins = ST.movIns;
  const rg = rangoCalc(ST.modelo.fin, '2000-01-01');
  const fl = ST.movFiltro = { desde: RANGO.modo === 'todo' ? '' : rg.a, hasta: RANGO.modo === 'todo' ? '' : rg.b, q: $('mBuscar').value.trim() };
  let l = listaMovimientos(ins);
  if (fl.desde) l = l.filter(m => m.f >= fl.desde);
  if (fl.hasta) l = l.filter(m => m.f <= fl.hasta);
  if (fl.q) { const q = fl.q.toLowerCase(); l = l.filter(m => [m.tipo, m.prov, m.remito, m.obs, m.det].join(' ').toLowerCase().includes(q)); }
  const total = l.length;
  $('listaMov').innerHTML = filasMov(l.slice(0, 200), esAdmin());
  $('movNota').textContent = total > 200 ? `Se muestran 200 de ${total} registros. Acotá el rango para ver el resto.` : `${total} registros.${esAdmin() ? ' Los controles físicos e inventarios se corrigen desde la planilla.' : ' Para anular registros ingresá como administrador.'}`;
  $('listaMov').querySelectorAll('[data-anular]').forEach(b => {
    b.onclick = async () => {
      const [hoja, fila, f, q] = b.dataset.anular.split('|');
      if (!(await confirmar(`¿Anular el registro del ${fFecha(f)} (${fmt(+q, 1)})? Se elimina la fila ${fila} de la planilla.`))) return;
      guardando(true, 'Anulando registro…');
      try { toast(await apiPost({ accion: 'anular', hoja, fila: +fila, fecha: f, cantidad: +q }), 'ok'); await cargar(true); }
      catch (err) { toast(err.message, 'bad'); }
      finally { guardando(false); }
    };
  });
}

function vistaReposicion() {
  const M = ST.modelo;
  const id = ORDEN.indexOf(ST.repIns) >= 0 ? ST.repIns : ORDEN[0];
  ST.repIns = id;
  const x = M[id], I = INSUMOS[id], e = x.est;
  ST.repUni = ST.repUni || {};
  const uopc = [{ id: 'dias', n: 'días de consumo', f: null }].concat(unidadesPedido(id));
  const uSel = uopc.find(o => o.id === ST.repUni[id]) || uopc[0];
  ST.repBase = ST.repBase || {};
  const baseSel = ST.repBase[id] || x.baseConsumo || 'historico';
  const medio = baseSel === 'plan' && x.medioPlan ? x.medioPlan : x.medioHist;
  const aU = v => v === null || v === undefined ? null : (uSel.f === null ? (medio ? v / medio : null) : v / uSel.f);
  const deU = v => v === null || v === undefined || v === '' ? null : (uSel.f === null ? (medio ? v * medio : null) : v * uSel.f);
  const uTxt = uSel.f === null ? 'días' : uSel.n;
  const dU = uSel.f === null ? 1 : (uSel.f === 1 ? I.dec : 1);
  const val = v => { const r = aU(v); return r === null ? '' : Math.round(r * 100) / 100; };
  const num = (k, v, st, extra) => `<input type="number" min="0" step="${st}" value="${v === null || v === undefined ? '' : v}" data-r="${k}" inputmode="decimal"${extra || ''}>`;
  const pol = x.politica;
  $('adm').innerHTML = `
    <div class="rep-top">
      <div class="seg" id="segRep">${ORDEN.map(k => `<button data-k="${k}" class="${k === id ? 'on' : ''}">${INSUMOS[k].nombre}</button>`).join('')}</div>
      <label class="f rep-uni">Ver y cargar cantidades en<select id="repUni">${uopc.map(o => `<option value="${o.id}" ${o.id === uSel.id ? 'selected' : ''}>${o.n}</option>`).join('')}</select></label>
    </div>
    <div class="rep-grid" style="--c:var(--c-${id});--c2:var(--c-${id}-2)">
      <div class="rep-col">
        <section class="card rep-paso"><h3><span class="n">1</span> Situación actual</h3>
          <div class="calc c4"><div><span>Stock</span><b>${fmt(aU(x.stock), dU)}</b><small>${uTxt}</small></div><div><span>Consumo medio</span><b>${fmt(medio, I.dec)}</b><small>${I.u}/día · ${baseSel === 'plan' && x.medioPlan ? 'plan' : 'histórico'}</small></div><div><span>σ diaria</span><b>${fmt(x.sigma, I.dec)}</b><small>${I.u}/día</small></div><div><span>Cobertura</span><b>${fmt(x.cobertura, 1)}</b><small>días</small></div></div>
          ${id !== 'gasoil' ? `<div class="base-sel"><b>Base de consumo para calcular SS, PP y pedido:</b>
            <label><input type="radio" name="baseC" value="historico" ${baseSel !== 'plan' ? 'checked' : ''}> Histórico · ${fmt(x.medioHist, I.dec)} ${I.u}/día</label>
            <label><input type="radio" name="baseC" value="plan" ${baseSel === 'plan' ? 'checked' : ''} ${x.medioPlan ? '' : 'disabled'}> Plan de producción · ${x.medioPlan ? fmt(x.medioPlan, I.dec) + ' ' + I.u + '/día (próx. 30 días)' : 'sin plan cargado para los próximos días'}</label>
            ${ST.modelo.plan.ok ? `<small class="muted">Plan: ${ST.modelo.plan.mesesFuturos.map(m => fMes(m) + ' ' + fmt(ST.modelo.plan.meses[m]) + ' pallets').join(' · ') || 'sin meses futuros'} · cumplimiento histórico ${fmt(ST.modelo.plan.factor * 100, 0)} %${ST.modelo.plan.factores.length ? ' (' + ST.modelo.plan.factores.length + ' mes' + (ST.modelo.plan.factores.length === 1 ? '' : 'es') + ')' : ' (sin meses cerrados: se usa 100 %)'}${id !== 'tarimas' && ST.modelo.plan.ratio[id] ? ' · ' + fmt(ST.modelo.plan.ratio[id] * (id === 'stretch' ? 1000 : 1), id === 'stretch' ? 0 : 3) + (id === 'stretch' ? ' g' : ' ' + I.u) + ' por pallet' : ''}</small>` : ''}</div>` : ''}
          ${enPedido(x) ? `<div class="calc c2" style="margin-top:8px"><div><span>En pedidos abiertos</span><b>${fmt(aU(enPedido(x)), dU)}</b><small>${uTxt} · saldo por recibir</small></div><div><span>Posición de inventario</span><b>${fmt(aU(posicionInv(x)), dU)}</b><small>${uTxt} · stock + en pedidos</small></div></div>` : ''}
          <p class="nota">Consumo medio y σ de los últimos ${I.medio.dias} días (${I.medio.metodo === 'mediana' ? 'días con consumo' : 'todos los días'}).${enPedido(x) ? ' «Pedir» compara la posición de inventario con el punto de pedido, para no volver a pedir lo que ya está pedido.' : ''}</p></section>
        <section class="card rep-paso"><h3><span class="n">2</span> Abastecimiento</h3>
          <div class="est-grid">
            <label class="f">Lead time normal (días)${num('ltN', e.ltN, 0.5)}</label>
            <label class="f">Lead time máximo (días)${num('ltMax', e.ltMax, 0.5)}</label>
            <label class="f">Nivel de servicio (%)${num('nivel', e.nivel, 0.1)}</label>
            <label class="f">Ciclo entre pedidos (días)${num('ciclo', e.ciclo, 1)}</label>
          </div>
          ${(() => { const sa = statsAbastecimiento(x); return sa.lt1.n ? `<div class="lt-obs"><span>⏱️ Observado en ${sa.lt1.n} pedido${sa.lt1.n === 1 ? '' : 's'}: 1ª entrega a los <b>${fmt(sa.lt1.media, 1)}</b> días en promedio${sa.lt1.sd !== null ? ' (σ ' + fmt(sa.lt1.sd, 1) + ')' : ''}, P90 <b>${fmt(sa.lt1.p90, 1)}</b>, máximo ${fmt(sa.lt1.max)}.</span><button class="btn sm" type="button" id="repLtObs" data-n="${Math.round(sa.lt1.media * 2) / 2}" data-m="${Math.ceil(Math.max(sa.lt1.p90, sa.lt1.media))}">Usar observado</button></div>` : '<p class="nota">Cuando se carguen pedidos con sus recepciones, acá aparece el lead time observado.</p>'; })()}
          <details class="formula"><summary>¿Cómo se calcula?</summary><p class="nota">z = inversa de la normal del nivel de servicio · SS = z·σ·√LT + consumo·(LT máx − LT) · PP = consumo·LT + SS · Stock máximo teórico = PP + consumo·ciclo.</p></details></section>
        <section class="card rep-paso"><h3><span class="n">3</span> Política de pedido</h3>
          <div class="radio-fila"><label><input type="radio" name="tipoP" value="max" ${pol.tipo !== 'fijo' ? 'checked' : ''}> Completar hasta un stock máximo</label><label><input type="radio" name="tipoP" value="fijo" ${pol.tipo === 'fijo' ? 'checked' : ''}> Cantidad fija por pedido</label></div>
          <div class="est-grid">
            <label class="f" data-ver="max">Stock máximo (${uTxt}) · vacío = teórico${num('max', val(x.stockMax), 'any')}</label>
            <label class="f" data-ver="fijo">Cantidad fija (${uTxt})${num('fija', val(pol.fija), 'any')}</label>
            <label class="f">Pedir en<select data-r="unidad">${unidadesPedido(id).map(o => `<option value="${o.id}" ${o.id === x.lote.unidad ? 'selected' : ''}>${o.n}</option>`).join('')}</select></label>
            <label class="f">Múltiplo de pedido${num('mult', x.lote.multiplo, 'any')}</label>
          </div></section>
      </div>
      <div class="rep-col">
        <section class="card rep-paso"><h3><span class="n">4</span> Resultado</h3>
          <div id="repRes"></div></section>
        <section class="card rep-paso"><h3><span class="n">5</span> Valores vigentes</h3>
          <p class="nota" style="margin-top:0">Son los que usan el semáforo, los informes y las alertas por mail.</p>
          <div class="est-grid">
            <label class="f">Stock de seguridad (${uTxt})${num('ss', val(medio ? x.diasSS * medio : x.ss), 'any')}</label>
            <label class="f">Punto de pedido (${uTxt})${num('pp', val(medio ? x.diasPP * medio : x.pp), 'any')}</label>
          </div>
          <div class="acciones" style="margin:12px 0 0"><button class="btn" id="repAplicar" type="button">Usar valores teóricos</button><button class="btn pri" id="repGuardar" type="button">💾 Guardar cambios</button></div></section>
      </div>
    </div>`;
  $('segRep').querySelectorAll('button').forEach(b => { b.onclick = () => { ST.repIns = b.dataset.k; vistaReposicion(); }; });
  requestAnimationFrame(() => moverPill($('segRep')));
  $('repUni').onchange = ev => { ST.repUni[id] = ev.target.value; vistaReposicion(); };
  $('adm').querySelectorAll('input[name="baseC"]').forEach(r => { r.onchange = () => { ST.repBase[id] = r.value; vistaReposicion(); }; });
  const R = k => { const el = $('adm').querySelector(`[data-r="${k}"]`); const v = el.value; return v === '' ? null : +v; };
  const tipo = () => $('adm').querySelector('input[name="tipoP"]:checked').value;
  const unidad = () => $('adm').querySelector('[data-r="unidad"]').value;
  let T = null;
  const calc = () => {
    $('adm').querySelectorAll('[data-ver]').forEach(el => { el.style.display = el.dataset.ver === tipo() ? '' : 'none'; });
    T = teorico(medio, x.sigma, R('ltN'), R('ltMax'), R('nivel'), R('ciclo'), x.stock, deU(R('max')));
    const ssV = deU(R('ss')), ppV = deU(R('pp')), maxU = deU(R('max')), fija = deU(R('fija'));
    const maxV = maxU || (ppV !== null && medio ? ppV + medio * (R('ciclo') || 7) : null);
    const cell = v => v === null || v === undefined || !isFinite(v) ? '—' : fmt(aU(v), dU);
    const pedT = T ? cantidadPedido(id, x, T.pp, T.maxN, T.pp, tipo(), fija, unidad(), R('mult')) : null;
    const pedV = cantidadPedido(id, x, ppV, maxV, ppV, tipo(), fija, unidad(), R('mult'));
    const posI = posicionInv(x);
    const hoyP = cantidadPedido(id, x, ppV, maxV, posI, tipo(), fija, unidad(), R('mult'));
    const bajo = hoyP && hoyP.bajoPP;
    const pr = proyeccion(x.stock, medio, x.sigma, R('ltN') || 7, R('nivel') || 95);
    const pedTxt = r => r ? `${r.txt}${r.o && r.o.f !== 1 ? `<small>≈ ${fmt(r.base)} ${I.u}</small>` : ''}` : '—';
    $('repRes').innerHTML = `
      <div class="tw"><table class="rep-tabla"><thead><tr><th></th><th class="n">Teórico</th><th class="n">Vigente</th></tr></thead><tbody>
        <tr><td>🛡️ Stock de seguridad</td><td class="n">${T ? cell(T.ss) : '—'}</td><td class="n">${cell(ssV)}</td></tr>
        <tr><td>🛒 Punto de pedido</td><td class="n">${T ? cell(T.pp) : '—'}</td><td class="n">${cell(ppV)}</td></tr>
        ${tipo() === 'max' ? `<tr><td>📦 Stock máximo</td><td class="n">${T ? cell(T.maxT) : '—'}</td><td class="n">${cell(maxV)}${maxU ? '' : ' <small>(PP + ciclo)</small>'}</td></tr>` : `<tr><td>📦 Cantidad fija</td><td class="n">—</td><td class="n">${cell(fija)}</td></tr>`}
        <tr><td>🧾 Pedido al llegar al PP</td><td class="n">${pedTxt(pedT)}</td><td class="n">${pedTxt(pedV)}</td></tr>
      </tbody></table></div>
      ${pedidosPendientes(x).length ? `<p class="nota">🧾 Pedidos pendientes de recibir: ${pedidosPendientes(x).map(pd => `Nº ${esc(pd.numero)} (${fFecha(pd.f).slice(0, 5)}${pd.cant ? ', ' + fmt(pd.cant) + ' ' + esc(pd.unidad) : ''})`).join(' · ')}. Tenelos en cuenta antes de volver a pedir.</p>` : ''}
      <p class="nota">Cantidades en ${uTxt}. ${T ? `z = ${fmt(T.z, 2)} · SS = ${fmt(T.ssVar)} por variabilidad + ${fmt(T.ssDem)} por demora máxima (${I.u}).` : 'Completá el paso 2 para ver los valores teóricos.'}</p>
      <div class="rep-dest ${bajo ? 'bad' : 'ok'}">
        <div><span>${bajo ? 'Pedir hoy' : 'Próximo pedido'}</span><b>${hoyP ? (bajo ? hoyP.txt : pedTxt(pedV)) : '—'}</b><small>${hoyP ? (bajo ? 'El stock está en o bajo el punto de pedido.' : `Cuando el stock baje a ${cell(ppV)} ${uTxt}.`) : 'Definí el punto de pedido vigente.'}</small></div>
        <div><span>Stock alcanza</span><b>${pr ? fmt(pr.diasEsperados, 1) + ' días' : '—'}</b><small>${pr ? `${fmt(pr.diasPesimista, 1)} días con ${fmt(R('nivel') || 95, 1)} % de confianza` : ''}</small></div>
        <div><span>Riesgo de quiebre</span><b>${pr ? pct(pr.probQuiebre) : '—'}</b><small>${pr ? `en ${fmt(pr.horizonte, 1)} días ${R('ltN') ? '(lead time)' : '(sin lead time cargado)'} sin reponer` : ''}</small></div>
      </div>`;
  };
  $('adm').querySelectorAll('[data-r], input[name="tipoP"]').forEach(el => { el.oninput = calc; el.onchange = calc; });
  if ($('repLtObs')) $('repLtObs').onclick = ev => { $('adm').querySelector('[data-r="ltN"]').value = ev.currentTarget.dataset.n; $('adm').querySelector('[data-r="ltMax"]').value = ev.currentTarget.dataset.m; calc(); toast('Lead time observado cargado. Guardá los cambios para usarlo.', 'ok'); };
  calc();
  $('repAplicar').onclick = () => {
    if (!T) { toast('Completá primero el paso 2 (abastecimiento)', 'warn'); return; }
    const r2 = v => Math.round(aU(v) * 100) / 100;
    $('adm').querySelector('[data-r="ss"]').value = r2(Math.ceil(T.ss));
    $('adm').querySelector('[data-r="pp"]').value = r2(Math.ceil(T.pp));
    calc();
    toast('Valores teóricos cargados. Revisalos y tocá «Guardar cambios».', 'ok');
  };
  $('repGuardar').onclick = async ev => {
    const b = ev.currentTarget;
    const sinCambio = k => { const el = $('adm').querySelector(`[data-r="${k}"]`); return el.value === el.defaultValue; };
    const ssB = sinCambio('ss') && x.ss !== null ? x.diasSS * medio : deU(R('ss')), ppB = sinCambio('pp') && x.pp !== null ? x.diasPP * medio : deU(R('pp'));
    if (!medio) { toast('Sin consumo medio no se pueden convertir los valores', 'bad'); return; }
    if (!(ssB > 0) || !(ppB > 0)) { toast('Completá stock de seguridad y punto de pedido', 'warn'); return; }
    if (ppB < ssB) { toast('El punto de pedido debe ser mayor o igual al stock de seguridad', 'warn'); return; }
    if (tipo() === 'fijo' && !(deU(R('fija')) > 0)) { toast('Indicá la cantidad fija por pedido', 'warn'); return; }
    const est = ['ltN', 'ltMax', 'nivel', 'ciclo'].map(R);
    if (est[2] === null) est[2] = 95;
    if (est[3] === null) est[3] = 7;
    const estOk = est[0] !== null && est[1] !== null;
    if (!estOk && (est[0] !== null || est[1] !== null)) { toast('Completá lead time normal y máximo, o dejá los dos vacíos', 'warn'); return; }
    if (estOk && est[1] < est[0]) { toast('El lead time máximo debe ser mayor o igual al normal', 'warn'); return; }
    const body = { accion: 'parametros', insumo: id, diasSS: sinCambio('ss') ? x.diasSS : Math.round(100 * ssB / medio) / 100, diasPP: sinCambio('pp') ? x.diasPP : Math.round(100 * ppB / medio) / 100, stockMax: sinCambio('max') ? (x.stockMax || '') : (deU(R('max')) === null ? '' : Math.round(deU(R('max')) * 100) / 100), unidadPedido: unidad(), multiplo: R('mult') === null ? '' : R('mult'), tipoPedido: tipo(), cantFija: sinCambio('fija') ? (x.politica.fija || '') : (deU(R('fija')) === null ? '' : Math.round(deU(R('fija')) * 100) / 100), baseConsumo: id === 'gasoil' ? 'historico' : baseSel };
    if (estOk) Object.assign(body, { ltNormal: est[0], ltMax: est[1], nivelServicio: est[2], ciclo: est[3] });
    b.disabled = true;
    guardando(true, 'Guardando parámetros…');
    try { toast(await apiPost(body), 'ok'); await cargar(true); } catch (err) { toast(err.message, 'bad'); b.disabled = false; } finally { guardando(false); }
  };
}

async function vistaMails() {
  $('adm').innerHTML = '<div class="card"><div class="empty"><span class="spin"></span> Cargando configuración de mails…</div></div>';
  try { ST.mails = (await apiPost({ accion: 'mailCfg' })).info; } catch (err) { $('adm').innerHTML = `<div class="card"><div class="empty">${esc(err.message)}</div></div>`; return; }
  pintarMails();
}

function pintarMails() {
  const info = ST.mails, c = info.cfg;
  const DS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  const hs = sel => Array.from({ length: 24 }, (_, h) => `<option value="${h}" ${h === sel ? 'selected' : ''}>${String(h).padStart(2, '0')}:00</option>`).join('');
  const ult = k => info.ult && info.ult[k] ? fFecha(info.ult[k]) : 'nunca';
  const insD = d => Array.isArray(d.insumos) && d.insumos.length ? d.insumos : ORDEN;
  const fila = (d, i) => `<tr data-i="${i}"><td><input data-d="nombre" value="${esc(d.nombre)}" placeholder="Nombre"></td><td><input data-d="email" type="email" value="${esc(d.email)}" placeholder="correo@empresa.com"></td>
    <td><div class="ins-chk">${ORDEN.map(id => `<label title="${INSUMOS[id].nombre}"><input type="checkbox" data-ins="${id}" ${insD(d).indexOf(id) >= 0 ? 'checked' : ''}>${INSUMOS[id].nombre}</label>`).join('')}</div></td>
    ${['semanal', 'pp', 'ss', 'finde', 'activo'].map(k => `<td class="c"><input type="checkbox" data-d="${k}" ${d[k] ? 'checked' : ''}></td>`).join('')}<td><button class="btn sm dan" data-quitar="${i}" type="button" aria-label="Quitar">✕</button></td></tr>`;
  $('adm').innerHTML = `
    <div class="grid g2">
      <div class="card"><div class="card-h"><div class="t"><h3>📅 Resumen semanal</h3><span class="sub">Stock al día, consumo semanal, variación y rendimiento · último envío: ${ult('semanal')}</span></div></div>
        <label class="switch-fila"><input type="checkbox" id="mSemAct" ${c.semanal.activo ? 'checked' : ''}> Enviar automáticamente</label>
        <div class="est-grid"><label class="f">Día<select id="mSemDia">${DS.map((n, i) => `<option value="${i}" ${i === c.semanal.dia ? 'selected' : ''}>${n}</option>`).join('')}</select></label><label class="f">Hora<select id="mSemHora">${hs(c.semanal.hora)}</select></label></div></div>
      <div class="card"><div class="card-h"><div class="t"><h3>🚨 Alertas de punto de pedido y stock de seguridad</h3><span class="sub">Se revisa una vez por día elegido · último control: ${ult('alertas')}</span></div></div>
        <label class="switch-fila"><input type="checkbox" id="mAlAct" ${c.alertas.activo ? 'checked' : ''}> Enviar automáticamente</label>
        <div class="dias-chk">${DS.map((n, i) => `<label><input type="checkbox" data-dia="${i}" ${c.alertas.dias.indexOf(i) >= 0 ? 'checked' : ''}> ${n.slice(0, 3)}</label>`).join('')}</div>
        <div class="est-grid"><label class="f">Hora<select id="mAlHora">${hs(c.alertas.hora)}</select></label>
          <label class="f">Repetir cada (días) · 0 = solo al cruzar<input type="number" id="mAlRep" min="0" max="30" step="1" value="${c.alertas.repetir}"></label>
          <label class="f full">Horizonte de proyección (días) · 0 = lead time de cada insumo<input type="number" id="mAlHor" min="0" max="90" step="1" value="${c.alertas.horizonte}"></label></div></div>
    </div>
    <div class="card" style="margin-top:14px"><div class="card-h"><div class="t"><h3>📅 Alerta previa al fin de semana</h3><span class="sub">Proyecta el consumo hasta el próximo día de compra (lunes, o el siguiente hábil si hay feriado) y avisa si algún insumo llegaría al punto de pedido antes · último control: ${ult('finde')}</span></div></div>
      <label class="switch-fila"><input type="checkbox" id="mFiAct" ${c.finde.activo ? 'checked' : ''}> Enviar automáticamente</label>
      <div class="dias-chk">${[1, 2, 3, 4, 5].map(i => `<label><input type="checkbox" data-fdia="${i}" ${c.finde.dias.indexOf(i) >= 0 ? 'checked' : ''}> ${DS[i]}</label>`).join('')}</div>
      <div class="est-grid"><label class="f">Hora<select id="mFiHora">${hs(c.finde.hora)}</select></label>
        <label class="f">Si ya avisó esa semana<select id="mFiRep"><option value="0" ${c.finde.repetir ? '' : 'selected'}>No repetir</option><option value="1" ${c.finde.repetir ? 'selected' : ''}>Volver a avisar cada día elegido</option></select></label>
        <label class="f full">Feriados sin compras (uno por línea, dd/mm/aaaa)<textarea id="mFer" rows="3" placeholder="25/12/2026">${(c.feriados || []).map(f => f.slice(8, 10) + '/' + f.slice(5, 7) + '/' + f.slice(0, 4)).join('\n')}</textarea></label></div></div>
    <div class="grid g2" style="margin-top:14px">
      <div class="card"><div class="card-h"><div class="t"><h3>💬 Novedades de pedidos</h3><span class="sub">Cuando un insumo con pedido abierto se acerca al stock de seguridad, pide novedades por mail. La respuesta se carga en la app y se reenvía · último control: ${ult('novedades')}</span></div></div>
        <label class="switch-fila"><input type="checkbox" id="mNvAct" ${c.novedades.activo ? 'checked' : ''}> Pedir novedades automáticamente</label>
        <div class="dias-chk">${DS.map((n, i) => `<label><input type="checkbox" data-nvdia="${i}" ${c.novedades.dias.indexOf(i) >= 0 ? 'checked' : ''}> ${n.slice(0, 3)}</label>`).join('')}</div>
        <div class="est-grid"><label class="f">Hora<select id="mNvHora">${hs(c.novedades.hora)}</select></label>
          <label class="f">Avisar cuando falten (días al SS)<input type="number" id="mNvAnt" min="0" max="30" step="1" value="${c.novedades.anticipacion}"></label>
          <label class="f">Volver a pedir cada (días)<input type="number" id="mNvRep" min="1" max="30" step="1" value="${c.novedades.repetir}"></label></div>
        <div class="rol-chk"><b>Pedir novedades a:</b>${rolesLista().map(r => `<label><input type="checkbox" data-nvp="${esc(r.id)}" ${c.novedades.rolesPedir.indexOf(r.id) >= 0 ? 'checked' : ''}> ${esc(r.nombre)}</label>`).join('')}</div>
        <div class="rol-chk"><b>Avisar las respuestas a:</b>${rolesLista().map(r => `<label><input type="checkbox" data-nva="${esc(r.id)}" ${c.novedades.rolesAvisar.indexOf(r.id) >= 0 ? 'checked' : ''}> ${esc(r.nombre)}</label>`).join('')}</div>
        <p class="nota">Se usa el correo cargado en cada usuario (Administración › Usuarios o Mi cuenta).</p></div>
      <div class="card"><div class="card-h"><div class="t"><h3>📝 Recordatorio de control físico</h3><span class="sub">Avisa por mail qué insumos contar los días elegidos. Si el control ya se cargó ese día, no lo pide · último envío: ${ult('control')}</span></div></div>
        <label class="switch-fila"><input type="checkbox" id="mCtAct" ${c.control.activo ? 'checked' : ''}> Enviar recordatorio</label>
        <div class="dias-chk">${DS.map((n, i) => `<label><input type="checkbox" data-ctdia="${i}" ${c.control.dias.indexOf(i) >= 0 ? 'checked' : ''}> ${n.slice(0, 3)}</label>`).join('')}</div>
        <div class="est-grid"><label class="f">Hora<select id="mCtHora">${hs(c.control.hora)}</select></label></div>
        <div class="rol-chk"><b>Insumos a contar:</b>${['tarimas', 'stretch', 'cal'].map(i => `<label><input type="checkbox" data-ctins="${i}" ${c.control.insumos.indexOf(i) >= 0 ? 'checked' : ''}> ${INSUMOS[i].nombre}</label>`).join('')}</div>
        <div class="rol-chk"><b>Enviar a:</b>${rolesLista().map(r => `<label><input type="checkbox" data-ctrol="${esc(r.id)}" ${c.control.roles.indexOf(r.id) >= 0 ? 'checked' : ''}> ${esc(r.nombre)}</label>`).join('')}</div>
        <p class="nota">El rol «Responsable de Insumos» solo ve la pantalla de carga: sin stock, gráficos ni comparaciones.</p></div>
    </div>
    <div class="card" style="margin-top:14px"><div class="card-h"><div class="t"><h3>👥 Destinatarios</h3><span class="sub">Marcá de qué insumos y qué mails recibe cada persona. Solo verá los insumos tildados.</span></div><button class="btn" id="mAgregar" type="button">➕ Agregar</button></div>
      <div class="tw"><table class="tabla-mails"><thead><tr><th>Nombre</th><th>Correo</th><th>Insumos</th><th class="c">Semanal</th><th class="c">Alerta PP</th><th class="c">Alerta SS</th><th class="c">Previa finde</th><th class="c">Activo</th><th></th></tr></thead>
      <tbody id="mDest">${c.destinatarios.map(fila).join('') || ''}</tbody></table></div>
      ${c.destinatarios.length ? '' : '<p class="nota">Todavía no hay destinatarios.</p>'}
      <label class="f" style="margin-top:12px">Enlace de la aplicación (botón «Abrir la aplicación» del mail)<input id="mUrl" type="url" value="${esc(c.urlApp)}" placeholder="https://…"></label>
      <div class="acciones"><button class="btn pri" id="mGuardar" type="button">💾 Guardar configuración</button></div></div>
    <div class="card" style="margin-top:14px"><div class="card-h"><div class="t"><h3>🧪 Enviar prueba</h3><span class="sub">Envía ahora un ejemplo con los datos actuales. Mails disponibles hoy: ${info.cuota === null ? '—' : fmt(info.cuota)}${info.activador ? '' : ' · ⚠️ activador horario no instalado: ejecutá «instalar» en Apps Script'}</span></div></div>
      <div class="est-grid"><label class="f">Tipo<select id="mPTipo"><option value="semanal">Resumen semanal</option><option value="pp">Alerta punto de pedido</option><option value="ss">Alerta stock de seguridad</option><option value="finde">Alerta previa al fin de semana</option><option value="novedad">Pedido de novedades</option><option value="control">Recordatorio de control físico</option></select></label>
      <label class="f">Enviar a<input id="mPMail" type="email" placeholder="correo@empresa.com" value="${esc((c.destinatarios[0] || {}).email || '')}"></label></div>
      <div class="acciones"><button class="btn" id="mProbar" type="button">📨 Enviar prueba</button></div></div>`;
  const chk = at => Array.from($('adm').querySelectorAll(`[${at}]:checked`)).map(i => i.getAttribute(at));
  const leer = () => ({
    urlApp: $('mUrl').value.trim(),
    semanal: { activo: $('mSemAct').checked, dia: +$('mSemDia').value, hora: +$('mSemHora').value },
    novedades: { activo: $('mNvAct').checked, dias: chk('data-nvdia').map(Number), hora: +$('mNvHora').value, anticipacion: +$('mNvAnt').value || 0, repetir: +$('mNvRep').value || 2, rolesPedir: chk('data-nvp'), rolesAvisar: chk('data-nva') },
    control: { activo: $('mCtAct').checked, dias: chk('data-ctdia').map(Number), hora: +$('mCtHora').value, insumos: chk('data-ctins'), roles: chk('data-ctrol') },
    finde: { activo: $('mFiAct').checked, dias: Array.from($('adm').querySelectorAll('[data-fdia]:checked')).map(i => +i.dataset.fdia), hora: +$('mFiHora').value, repetir: $('mFiRep').value === '1' },
    feriados: $('mFer').value.split(/[\n,;]+/).map(s => s.trim()).filter(Boolean).map(s => { const m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/); return m ? `${m[3]}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}` : s; }),
    alertas: { activo: $('mAlAct').checked, dias: Array.from($('adm').querySelectorAll('[data-dia]:checked')).map(i => +i.dataset.dia), hora: +$('mAlHora').value, repetir: +$('mAlRep').value || 0, horizonte: +$('mAlHor').value || 0 },
    destinatarios: Array.from($('mDest').querySelectorAll('tr')).map(tr => { const g = k => tr.querySelector(`[data-d="${k}"]`); return { nombre: g('nombre').value.trim(), email: g('email').value.trim(), insumos: Array.from(tr.querySelectorAll('[data-ins]:checked')).map(c => c.dataset.ins), semanal: g('semanal').checked, pp: g('pp').checked, ss: g('ss').checked, finde: g('finde').checked, activo: g('activo').checked }; })
  });
  $('mAgregar').onclick = () => { ST.mails.cfg = leer(); ST.mails.cfg.destinatarios.push({ nombre: '', email: '', insumos: ORDEN.slice(), semanal: true, pp: true, ss: true, finde: true, activo: true }); pintarMails(); };
  $('adm').querySelectorAll('[data-quitar]').forEach(b => { b.onclick = () => { ST.mails.cfg = leer(); ST.mails.cfg.destinatarios.splice(+b.dataset.quitar, 1); pintarMails(); }; });
  $('mGuardar').onclick = async ev => {
    const b = ev.currentTarget;
    b.disabled = true;
    guardando(true, 'Guardando configuración…');
    try { toast(await apiPost({ accion: 'guardarMailCfg', cfg: leer() }), 'ok'); guardando(false); await vistaMails(); } catch (err) { toast(err.message, 'bad'); b.disabled = false; } finally { guardando(false); }
  };
  $('mProbar').onclick = async ev => {
    const b = ev.currentTarget;
    b.disabled = true;
    guardando(true, 'Enviando prueba…');
    try { toast(await apiPost({ accion: 'mailPrueba', tipo: $('mPTipo').value, email: $('mPMail').value.trim() }), 'ok'); } catch (err) { toast(err.message, 'bad'); } finally { guardando(false); b.disabled = false; }
  };
}

function vistaPantalla() {
  const oc = new Set(uiCfg().ocultos);
  const sc = ST.uiSc && CAT_UI[ST.uiSc] ? ST.uiSc : 'inicio';
  ST.uiSc = sc;
  const it = CAT_UI[sc].items;
  const grupo = (tit, l) => l.length ? `<h4 class="ui-g">${tit}</h4><div class="ui-lista">${l.map(([vk, n]) => `<label class="ui-it"><input type="checkbox" data-vk="${vk}" ${oc.has(sc + ':' + vk) ? '' : 'checked'}><span>${esc(n)}</span></label>`).join('')}</div>` : '';
  $('adm').innerHTML = `<div class="card"><div class="card-h"><div class="t"><h3>🧩 Indicadores y gráficos visibles</h3><span class="sub">Destildá lo que no quieras mostrar. Aplica a todos los usuarios, en pantalla y en los informes impresos.</span></div></div>
    <div class="seg" id="segUi">${Object.keys(CAT_UI).map(k => `<button data-k="${k}" class="${k === sc ? 'on' : ''}">${CAT_UI[k].n}</button>`).join('')}</div>
    <div id="uiItems" style="margin-top:14px">${grupo('Indicadores (KPI)', it.filter(x => x[0].startsWith('k:')))}${grupo('Gráficos y tablas', it.filter(x => x[0].startsWith('c:')))}</div>
    <div class="acciones"><button class="btn" id="uiTodo" type="button">Mostrar todo en ${CAT_UI[sc].n}</button><button class="btn pri" id="uiGuardar" type="button">💾 Guardar</button></div></div>`;
  $('segUi').querySelectorAll('button').forEach(b => { b.onclick = () => { ST.uiSc = b.dataset.k; vistaPantalla(); }; });
  requestAnimationFrame(() => moverPill($('segUi')));
  const leer = () => {
    const l = uiCfg().ocultos.filter(s => !s.startsWith(sc + ':'));
    $('uiItems').querySelectorAll('input[data-vk]').forEach(c => { if (!c.checked) l.push(sc + ':' + c.dataset.vk); });
    return l;
  };
  $('uiTodo').onclick = () => { $('uiItems').querySelectorAll('input[data-vk]').forEach(c => { c.checked = true; }); };
  $('uiGuardar').onclick = async ev => {
    const b = ev.currentTarget, l = leer();
    b.disabled = true;
    guardando(true, 'Guardando…');
    try { toast(await apiPost({ accion: 'guardarUi', ocultos: l }), 'ok'); LS.set('ic_ui', { ocultos: l }); aplicarUiCss(); } catch (err) { toast(err.message, 'bad'); } finally { guardando(false); b.disabled = false; }
  };
}

function vistaRoles() {
  const roles = rolesLista();
  const P = Object.keys(PERM_TXT);
  const usados = {};
  (ST.usuarios || []).forEach(u => { usados[u.rol] = (usados[u.rol] || 0) + 1; });
  const fila = r => `<tr data-rol="${esc(r.id)}"><td>${r.id === 'admin' ? '<b>🛡️ Administrador</b><br><small class="muted">Todo, incluida la administración</small>' : `<input data-nom value="${esc(r.nombre)}" maxlength="40">`}</td>
    ${P.map(k => `<td class="c"><input type="checkbox" data-p="${k}" ${r.id === 'admin' || (r.permisos && r.permisos[k]) ? 'checked' : ''} ${r.id === 'admin' ? 'disabled' : ''}></td>`).join('')}
    <td class="n">${r.id === 'admin' ? '' : `<button class="btn sm pri" data-guardar type="button">💾</button> <button class="btn sm dan" data-borrar type="button" aria-label="Borrar rol">✕</button>`}</td></tr>`;
  $('adm').innerHTML = `<div class="card"><div class="card-h"><div class="t"><h3>🔑 Roles y permisos</h3><span class="sub">Cada usuario tiene un rol. Los cambios aplican en el próximo ingreso o al actualizar.</span></div></div>
    <div class="tw"><table class="tabla-roles"><thead><tr><th>Rol</th>${P.map(k => `<th class="c" title="${esc(PERM_TXT[k][1])}">${esc(PERM_TXT[k][0])}</th>`).join('')}<th></th></tr></thead>
    <tbody>${roles.map(fila).join('')}
      <tr data-rol="" class="nuevo"><td><input data-nom placeholder="Nombre del nuevo rol" maxlength="40"></td>${P.map(k => `<td class="c"><input type="checkbox" data-p="${k}" ${k === 'informes' || k === 'movimientos' ? 'checked' : ''}></td>`).join('')}<td class="n"><button class="btn sm pri" data-guardar type="button">➕ Agregar</button></td></tr></tbody></table></div>
    <div class="perm-ayuda">${P.map(k => `<div><b>${esc(PERM_TXT[k][0])}</b><span>${esc(PERM_TXT[k][1])}</span></div>`).join('')}</div>
    <p class="nota">«Inventarios y ajustes» también se puede dar a un usuario puntual desde Usuarios. Un rol en uso no se puede borrar.</p></div>`;
  $('adm').querySelectorAll('tr[data-rol]').forEach(tr => {
    const g = tr.querySelector('[data-guardar]');
    if (g) g.onclick = async () => {
      const permisos = {};
      tr.querySelectorAll('[data-p]').forEach(c => { permisos[c.dataset.p] = c.checked; });
      g.disabled = true;
      guardando(true, 'Guardando rol…');
      try { toast(await apiPost({ accion: 'guardarRol', id: tr.dataset.rol, nombre: tr.querySelector('[data-nom]').value.trim(), permisos }), 'ok'); guardando(false); await cargar(true); vistaRoles(); } catch (err) { toast(err.message, 'bad'); g.disabled = false; } finally { guardando(false); }
    };
    const d = tr.querySelector('[data-borrar]');
    if (d) d.onclick = async () => {
      if (!confirm('¿Borrar el rol «' + tr.querySelector('[data-nom]').value + '»?')) return;
      guardando(true, 'Borrando rol…');
      try { toast(await apiPost({ accion: 'borrarRol', id: tr.dataset.rol }), 'ok'); guardando(false); await cargar(true); vistaRoles(); } catch (err) { toast(err.message, 'bad'); } finally { guardando(false); }
    };
  });
}

const INS_INV = ['tarimas', 'stretch', 'cal'];
const ahoraHHMM = () => { const d = new Date(); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };

function vistaInventario() {
  const M = ST.modelo;
  const id = INS_INV.indexOf(ST.invIns) >= 0 ? ST.invIns : 'tarimas';
  ST.invIns = id;
  const x = M[id], I = INSUMOS[id], fb = factorBase(id);
  const uSel = id === 'stretch' ? (ST.invUni === 'kg' ? 'kg' : 'bob') : null;
  const uTxt = id === 'stretch' ? (uSel === 'bob' ? 'bob.' : 'kg') : I.u;
  const aU = v => v === null || v === undefined ? null : (uSel === 'bob' ? v / fb : v);
  const dU = uSel === 'bob' ? 1 : I.dec;
  const l = controlesUnificados(id, x);
  const conPct = l.filter(c => c.difPct !== null && isFinite(c.difPct));
  const rec = conPct.slice(0, 10);
  const sesgo = rec.length ? sumar(rec, 'difPct') / rec.length : null;
  const mae = rec.length ? sumar(rec.map(c => Math.abs(c.difPct))) / rec.length : null;
  const ult = l[0];
  const n90 = l.filter(c => c.f >= isoDn(dn(M.hoy) - 90)).length;
  const dias = ult ? dn(M.hoy) - dn(ult.f) : null;
  const s = sesion() || {};
  const col = v => v === null ? '' : (Math.abs(v) <= 2 ? 'ok' : Math.abs(v) <= 5 ? 'warn' : 'bad');
  const origenTxt = c => c.origen === 'nuevo' ? (c.estimado ? 'estimado' : (c.est && c.est.exacto6 ? 'inicio de turno' : 'proporcional al turno')) : c.origen;
  const filas = lista => lista.map(c => `<tr><td>${fFecha(c.f)}</td><td>${c.hora || '—'}</td><td>${c.turno || '—'}</td><td class="n">${fmt(aU(c.fis), dU)}</td><td class="n">${fmt(aU(c.sis), dU)}</td><td class="n">${c.dif === null ? '—' : (c.dif > 0 ? '+' : '') + fmt(aU(c.dif), dU)}</td><td class="n"><span class="tag t-${col(c.difPct)}">${c.difPct === null ? '—' : (c.difPct > 0 ? '+' : '') + fmt(c.difPct, 1) + ' %'}</span></td><td><small class="muted">${esc(origenTxt(c))}</small></td><td><small>${esc(c.resp || '')}</small></td><td class="n">${c.origen === 'nuevo' && (esAdmin() || c.usuario === s.usuario) ? `<button class="btn sm dan" data-anular="${esc(c.id)}" type="button" aria-label="Anular control">✕</button>` : ''}</td></tr>`).join('');
  const tabla = lista => `<div class="tw"><table><thead><tr><th>Fecha</th><th>Hora</th><th>Turno</th><th class="n">Físico [${uTxt}]</th><th class="n">Sistema [${uTxt}]</th><th class="n">Diferencia</th><th class="n">Dif. %</th><th>Método</th><th>Responsable</th><th></th></tr></thead><tbody>${filas(lista)}</tbody></table></div>`;
  ST.verTodos = ST.verTodos || {};
  ST.verTodos.invAll = [`📋 Controles físicos · ${I.nombre}`, l.length ? tabla(l) : '<div class="empty">Sin controles</div>'];
  app().innerHTML = `<section class="vista">
    <div class="hero"><div><div class="eyebrow">Control físico</div><h1>Inven<span>tarios</span></h1><p class="sub">Conteos físicos comparados con el stock del sistema a la hora exacta del conteo.</p></div></div>
    <div class="bar"><div class="seg" id="segInv">${INS_INV.map(i => `<button data-ins="${i}" class="${i === id ? 'on' : ''}"><span>${INSUMOS[i].ico}</span>${INSUMOS[i].nombre}</button>`).join('')}</div>
      ${id === 'stretch' ? `<div class="filtros"><label class="f">Unidad<select id="invUni"><option value="bob" ${uSel === 'bob' ? 'selected' : ''}>bobinas</option><option value="kg" ${uSel === 'kg' ? 'selected' : ''}>kg</option></select></label></div>` : ''}</div>
    <div class="kpis stagger" style="--c:var(--c-${id});--c2:var(--c-${id}-2)">
      ${kpiHtml('🔍', 'Último control', ult ? fFecha(ult.f).slice(0, 5) : '—', '', ult ? `${ult.hora ? ult.hora + ' h · ' : ''}${dias === 0 ? 'hoy' : 'hace ' + fmt(dias) + ' días'} · dif. ${ult.difPct === null ? '—' : fmt(ult.difPct, 1) + ' %'}` : 'sin controles', dias !== null && dias > 14 ? 'warn' : '', 'invUlt')}
      ${kpiHtml('⚖️', 'Sesgo', sesgo === null ? '—' : (sesgo > 0 ? '+' : '') + fmt(sesgo, 1), '%', 'promedio de los últimos 10 controles', col(sesgo), 'invSesgo')}
      ${kpiHtml('🎯', 'Error medio', mae === null ? '—' : fmt(mae, 1), '%', 'promedio de la diferencia absoluta', col(mae), 'invMae')}
      ${kpiHtml('🗓️', 'Controles', fmt(n90), '', 'en los últimos 90 días', '', 'invN')}
    </div>
    <div class="grid g2">
      <div class="card"><div class="card-h"><div class="t"><h3>➕ Registrar control físico</h3><span class="sub">El sistema se estima a la hora del conteo según el avance del turno.</span></div></div>
        <form class="form" id="formInv" autocomplete="off">
          <label class="f">Fecha<input type="date" id="iFecha" value="${hoyLocal()}" max="${hoyLocal()}" required></label>
          <label class="f">Hora<input type="time" id="iHora" value="${ahoraHHMM()}" required></label>
          <label class="f">Conteo físico [${id === 'stretch' ? '' : uTxt}]${id === 'stretch' ? `<span class="ui-inline"><input type="number" id="iCant" min="0" step="any" required inputmode="decimal"><select id="iUni"><option value="bob" ${uSel === 'bob' ? 'selected' : ''}>bobinas</option><option value="kg" ${uSel === 'kg' ? 'selected' : ''}>kg</option></select></span>` : '<input type="number" id="iCant" min="0" step="any" required inputmode="decimal">'}</label>
          <label class="f">Consumo del turno en curso (opcional)<input type="number" id="iTurno" min="0" step="any" inputmode="decimal" placeholder="si se conoce, del parte del turno"></label>
          <label class="f">Responsable del conteo<input id="iResp" maxlength="80" value="${esc(s.nombre || '')}"></label>
          <label class="f">Observación<input id="iObs" maxlength="300" placeholder="Opcional"></label>
          <label class="chk full"><input type="checkbox" id="iIng"> Los ingresos y envíos de ese día ya estaban en el depósito al contar</label>
          <label class="chk full" id="iAplWrap"><input type="checkbox" id="iApl" checked> Es el control de las 6:00: cargarlo también en la planilla de stock (genera el ajuste)</label>
          <div class="full" id="iPrev"></div>
          <div class="full acciones" style="margin-top:0"><button class="btn pri" type="submit">💾 Guardar control</button></div>
        </form></div>
      <div class="card"><div class="card-h"><div class="t"><h3>📉 Diferencia físico vs. sistema</h3><span class="sub">Positivo: sobra respecto del sistema · negativo: falta</span></div></div><div class="chart"><canvas id="chInv"></canvas></div></div>
    </div>
    <div class="card" style="margin-top:14px"><div class="card-h"><div class="t"><h3>📋 Historial de controles</h3><span class="sub">Incluye los controles de las 6:00 y los inventarios anteriores de la planilla</span></div></div>
      ${l.length ? tabla(l.slice(0, 12)) : '<div class="empty">📭 Sin controles cargados</div>'}
      ${l.length > 12 ? `<div class="pie-card">${btnVerTodos('invAll', l.length, 'Todos los controles')}</div>` : ''}</div>
  </section>`;
  $('segInv').querySelectorAll('button').forEach(b => { b.onclick = () => { ST.invIns = b.dataset.ins; vistaInventario(); }; });
  requestAnimationFrame(() => moverPill($('segInv')));
  if ($('invUni')) $('invUni').onchange = ev => { ST.invUni = ev.target.value; vistaInventario(); };
  app().querySelectorAll('[data-vertodos]').forEach(b => { b.onclick = () => { const v = ST.verTodos[b.dataset.vertodos]; if (v) verTodos(v[0], v[1]); }; });
  app().querySelectorAll('[data-anular]').forEach(b => {
    b.onclick = async () => {
      if (!confirm('¿Anular este control? Queda registrado como anulado en la planilla.')) return;
      guardando(true, 'Anulando…');
      try { toast(await apiPost({ accion: 'anularControlInv', id: b.dataset.anular }), 'ok'); guardando(false); await cargar(true); } catch (err) { toast(err.message, 'bad'); } finally { guardando(false); }
    };
  });
  const cron = conPct.slice().reverse().slice(-40);
  grafico('chInv', {
    type: 'bar',
    data: { labels: cron.map(c => fFecha(c.f).slice(0, 5) + (c.hora ? ' ' + c.hora : '')), datasets: [{ data: cron.map(c => c.difPct), borderRadius: 3, backgroundColor: cron.map(c => Math.abs(c.difPct) <= 2 ? cv('--ok') : Math.abs(c.difPct) <= 5 ? cv('--warn') : cv('--bad')) }] },
    options: { maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { callbacks: { label: t => (t.raw > 0 ? '+' : '') + fmt(t.raw, 1) + ' %' } } }, scales: { x: { ticks: { maxRotation: 0, autoSkip: true, maxTicksLimit: 8 }, grid: { display: false } }, y: { ticks: { callback: v => v + ' %' } } } }
  });
  const unidad = () => id === 'stretch' ? $('iUni').value : (id === 'cal' ? 'bolsas' : 'u');
  const prev = () => {
    const f = $('iFecha').value, h = $('iHora').value, q = parseFloat($('iCant').value), t = $('iTurno').value;
    $('iAplWrap').style.display = h === '06:00' ? '' : 'none';
    const fU = unidad() === 'bob' ? fb : 1;
    const e = f && h ? estimarSistema(id, x, f, h, { consTurno: t === '' ? null : +t * fU, ingInc: $('iIng').checked }) : null;
    if (!e) { $('iPrev').innerHTML = '<p class="nota">Completá fecha y hora para ver la estimación del sistema.</p>'; return; }
    const u = unidad() === 'bob' ? 'bob.' : (unidad() === 'kg' ? 'kg' : I.u), k = v => fmt(v / fU, fU === 1 ? I.dec : 1);
    const T = ['T1', 'T2', 'T3'], iT = T.indexOf(e.turno);
    const usoT = T.map((tt, i) => i < iT ? e.turnos[tt] : i === iT ? e.turnos[tt] * e.avance : 0);
    const fis = isFinite(q) ? q * fU : null, dif = fis === null ? null : fis - e.sist;
    $('iPrev').innerHTML = `<div class="inv-prev">
      <div class="inv-tl">${T.map((tt, i) => `<div class="${i < iT ? 'lleno' : i === iT ? 'curso' : ''}"><b>${tt}</b><small>${TURNOS.find(z => z.t === tt).txt}</small><span style="--p:${i < iT ? 100 : i === iT ? Math.round(e.avance * 100) : 0}%"></span></div>`).join('')}</div>
      <table class="inv-des"><tbody>
        <tr><td>Stock al inicio del día productivo (22:00 del ${fFecha(isoDn(dn(e.dia) - 1)).slice(0, 5)})</td><td class="n">${k(e.ini)}</td></tr>
        ${e.ing || e.env ? `<tr><td>+ ingresos − envíos del día</td><td class="n">${k(e.ing - e.env)}</td></tr>` : ''}
        ${T.map((tt, i) => usoT[i] ? `<tr><td>− consumo ${tt}${i === iT ? ` (${fmt(e.avance * 100, 0)} % del turno)` : ''}${e.estimado ? ' · estimado' : ''}</td><td class="n">${k(usoT[i])}</td></tr>` : '').join('')}
        ${e.desc ? `<tr><td>− descarte proporcional</td><td class="n">${k(e.desc)}</td></tr>` : ''}
        <tr class="total"><td>Sistema estimado a las ${h}</td><td class="n">${k(e.sist)} ${u}</td></tr>
        ${fis !== null ? `<tr><td>Conteo físico</td><td class="n">${k(fis)} ${u}</td></tr><tr class="total"><td>Diferencia</td><td class="n"><span class="tag t-${col(100 * dif / e.sist)}">${dif > 0 ? '+' : ''}${k(dif)} ${u} · ${fmt(100 * dif / e.sist, 1)} %</span></td></tr>` : ''}
      </tbody></table>
      ${e.estimado ? '<p class="nota">El consumo de ese día todavía no está cargado: se usa el consumo típico de ese día de la semana. La comparación se recalcula sola cuando se cargue el consumo real.</p>' : ''}</div>`;
  };
  ['iFecha', 'iHora', 'iCant', 'iTurno', 'iIng'].concat(id === 'stretch' ? ['iUni'] : []).forEach(k => { $(k).oninput = prev; $(k).onchange = prev; });
  prev();
  $('formInv').onsubmit = async ev => {
    ev.preventDefault();
    const b = ev.submitter || ev.target.querySelector('button[type=submit]');
    b.disabled = true;
    guardando(true, 'Guardando control…');
    try {
      toast(await apiPost({ accion: 'controlInv', insumo: id, fecha: $('iFecha').value, hora: $('iHora').value, cantidad: $('iCant').value, unidad: unidad(), consTurno: $('iTurno').value, ingInc: $('iIng').checked, resp: $('iResp').value, obs: $('iObs').value, aplicar6: $('iHora').value === '06:00' && $('iApl').checked }), 'ok');
      guardando(false);
      await cargar(true);
    } catch (err) { toast(err.message, 'bad'); b.disabled = false; } finally { guardando(false); }
  };
}

function vistaControlCarga() {
  const ag = LS.get('ic_agenda', null) || { dias: [], insumos: INS_INV };
  const hoyD = diaSem(hoyLocal());
  const tocaHoy = ag.activo && ag.dias.indexOf(hoyD) >= 0 ? ag.insumos : [];
  const DS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  const id = INS_INV.indexOf(ST.ccIns) >= 0 ? ST.ccIns : (tocaHoy[0] || 'tarimas');
  ST.ccIns = id;
  const I = INSUMOS[id];
  const s = sesion() || {};
  app().innerHTML = `<section class="vista">
    <div class="hero"><div><div class="eyebrow">${esc(s.nombre || '')}</div><h1>Control <span>físico</span></h1><p class="sub">Cargá el conteo de lo que hay en el depósito. Indicá la hora real del conteo.</p></div></div>
    ${ag.activo && ag.dias.length ? `<div class="card cc-agenda"><b>📅 Días de control:</b> ${ag.dias.map(d => DS[d]).join(', ')} · <b>Insumos:</b> ${ag.insumos.map(i => INSUMOS[i].nombre).join(', ')}${tocaHoy.length ? ` <span class="tag t-warn">Hoy toca: ${tocaHoy.map(i => INSUMOS[i].nombre).join(', ')}</span>` : ''}</div>` : ''}
    <div class="card cc-card" style="--c:var(--c-${id});--c2:var(--c-${id}-2)">
      <div class="seg" id="segCC">${INS_INV.map(i => `<button data-ins="${i}" class="${i === id ? 'on' : ''}"><span>${INSUMOS[i].ico}</span>${INSUMOS[i].nombre}${tocaHoy.indexOf(i) >= 0 ? ' •' : ''}</button>`).join('')}</div>
      <form class="form" id="formCC" autocomplete="off" style="margin-top:16px">
        <label class="f">Fecha<input type="date" id="ccFecha" value="${hoyLocal()}" max="${hoyLocal()}" required></label>
        <label class="f">Hora del conteo<input type="time" id="ccHora" value="${ahoraHHMM()}" required></label>
        <label class="f">${id === 'stretch' ? 'Cantidad contada' : 'Cantidad contada [' + I.u + ']'}${id === 'stretch' ? '<span class="ui-inline"><input type="number" id="ccCant" min="0" step="any" required inputmode="decimal"><select id="ccUni"><option value="bob">bobinas</option><option value="kg">kg</option></select></span>' : '<input type="number" id="ccCant" min="0" step="any" required inputmode="decimal">'}</label>
        <label class="f">Consumo del turno en curso (si lo sabés)<input type="number" id="ccTurno" min="0" step="any" inputmode="decimal"></label>
        <label class="chk full"><input type="checkbox" id="ccIng"> Los ingresos de ese día ya estaban en el depósito al contar</label>
        <label class="f full">Observación<input id="ccObs" maxlength="300" placeholder="Opcional: dónde contaste, faltantes, roturas…"></label>
        <div class="full acciones" style="margin-top:0"><button class="btn pri" type="submit">💾 Guardar conteo</button></div>
      </form>
      <div id="ccOk"></div>
    </div>
  </section>`;
  $('segCC').querySelectorAll('button').forEach(b => { b.onclick = () => { ST.ccIns = b.dataset.ins; vistaControlCarga(); }; });
  requestAnimationFrame(() => moverPill($('segCC')));
  $('formCC').onsubmit = async ev => {
    ev.preventDefault();
    const b = ev.submitter || ev.target.querySelector('button[type=submit]');
    const uni = id === 'stretch' ? $('ccUni').value : (id === 'cal' ? 'bolsas' : 'u');
    b.disabled = true;
    guardando(true, 'Guardando conteo…');
    try {
      const msg = await apiPost({ accion: 'controlInv', insumo: id, fecha: $('ccFecha').value, hora: $('ccHora').value, cantidad: $('ccCant').value, unidad: uni, consTurno: $('ccTurno').value, ingInc: $('ccIng').checked, resp: s.nombre || '', obs: $('ccObs').value });
      toast(msg, 'ok');
      $('ccOk').innerHTML = `<div class="cc-ok">✅ ${esc(msg)}</div>`;
      $('ccCant').value = ''; $('ccTurno').value = ''; $('ccObs').value = '';
    } catch (err) { toast(err.message, 'bad'); } finally { guardando(false); b.disabled = false; }
  };
}

const ordMov = (u1, u2) => (u1.f < u2.f ? -1 : u1.f > u2.f ? 1 : u1.fila - u2.fila);

function textoRepartoCli(r, u, largo) {
  if (!r.partes.length) return `<span class="up">⚠️ El pedido elegido ya no tiene saldo${largo ? ' y no hay otro pedido abierto de ese proveedor: el ingreso queda sin asignar' : ''}.</span>`;
  const t = r.partes.map(x => `<b>${fmt(x.q)} ${u}</b> → Nº ${esc(x.p.numero)}${x.completa ? ' <small>(lo completa)</small>' : ''}`).join(' · ');
  return (largo ? '📦 Reparto: ' : '') + t + (r.resto > 0 ? ` · <b>${fmt(r.resto)} ${u}</b> quedan libres` : '');
}

function sugerirVinculos(libres, pedidos, repartir) {
  const saldo = saldosPedidos(pedidos);
  const out = {};
  libres.slice().sort(ordMov).forEach(m => {
    const k = claveProvCli(m.prov);
    const c = pedidos.filter(p => p.ins === m.ins && p.f <= isoDn(dn(m.f) + 3) && saldo[p.id] > 0 && (!k || !p.prov || claveProvCli(p.prov) === k)).sort((p1, p2) => (p1.f < p2.f ? -1 : p1.f > p2.f ? 1 : Number(p1.numero) - Number(p2.numero)))[0];
    if (c) { out[m.hoja + ':' + m.fila] = c.id; repartoIngreso(pedidos, saldo, m, c.id, repartir); }
  });
  return out;
}

function abrirVinculos(todos, M, post, pedidoId) {
  const abiertos = todos.filter(p => p.abierto);
  const fijo = pedidoId ? todos.find(p => p.id === pedidoId) : null;
  const insL = fijo ? [fijo.ins] : ORDEN.filter(i => abiertos.some(p => p.ins === i));
  const desde = isoDn(dn((fijo ? fijo.f : abiertos.reduce((mn, p) => (p.f < mn ? p.f : mn), M.hoy))) - 7);
  const libres = insL.flatMap(i => (M[i].movs || []).filter(m => (m.tipo === 'Ingreso' || m.tipo === 'Carga cisterna') && m.cant > 0 && m.f >= desde && m.libre > 0).map(m => Object.assign({ ins: i }, m)));
  const rp = () => ST.vincRepartir !== false;
  const sug = fijo ? Object.fromEntries(libres.map(m => [m.hoja + ':' + m.fila, ''])) : sugerirVinculos(libres, abiertos, rp());
  ST.vincSel = ST.vincSel || {};
  const sel = Object.assign({}, sug, fijo ? {} : ST.vincSel);
  const provs = Array.from(new Set(libres.map(m => m.prov).filter(Boolean))).sort();
  const pinta = () => {
    const fp = ST.vincProv || '';
    const vis = libres.filter(m => !fp || m.prov === fp).sort(ordMov);
    const opts = m => abiertos.filter(p => p.ins === m.ins);
    const saldo = saldosPedidos(abiertos);
    const rep = {};
    libres.slice().sort(ordMov).forEach(m => { const k = m.hoja + ':' + m.fila; if (sel[k]) rep[k] = repartoIngreso(abiertos, saldo, m, sel[k], rp()); });
    const elegidos = Object.entries(sel).filter(([, v]) => v).length;
    const divid = Object.values(rep).filter(r => r.partes.length > 1).length;
    const cantTxt = m => `${fmt(m.libre)} ${INSUMOS[m.ins].u}${m.asig > 0 ? `<br><small class="muted">libre de ${fmt(m.cant)}</small>` : ''}`;
    const repTxt = k => { const r = rep[k]; if (!r) return ''; return (r.partes.length > 1 || r.resto > 0 || !r.partes.length) ? `<div class="rep-fila">${textoRepartoCli(r, '', false)}</div>` : ''; };
    $('detCuerpo').innerHTML = `${provs.length > 1 ? `<div class="chips-prov"><button type="button" data-fp="" class="${fp ? '' : 'on'}">Todos</button>${provs.map(p => `<button type="button" data-fp="${esc(p)}" class="${fp === p ? 'on' : ''}">${esc(p)}</button>`).join('')}</div>` : ''}
      <label class="chk"><span class="switch"><input type="checkbox" id="vincRep" ${rp() ? 'checked' : ''}><span></span></span>Si una entrega supera el saldo del pedido, pasar el excedente al siguiente pedido abierto del mismo proveedor (lo que sobra queda libre)</label>
      ${vis.length ? `<div class="tw"><table><thead><tr>${fijo ? '<th></th>' : ''}<th>Fecha</th><th>Insumo</th><th class="n">Cantidad</th><th>Proveedor · remito</th>${fijo ? '<th>Reparto</th>' : '<th>Pedido</th>'}</tr></thead><tbody>${vis.map(m => { const k = m.hoja + ':' + m.fila; return `<tr>${fijo ? `<td><input type="checkbox" data-vk="${k}" ${sel[k] ? 'checked' : ''}></td>` : ''}<td>${fFecha(m.f)}</td><td>${INSUMOS[m.ins].nombre}</td><td class="n">${cantTxt(m)}</td><td>${esc([m.prov, m.remito].filter(Boolean).join(' · ') || '—')}</td>${fijo ? `<td>${repTxt(k)}</td>` : `<td><select data-vs="${k}"><option value="">(sin vincular)</option>${opts(m).map(p => `<option value="${esc(p.id)}" ${sel[k] === p.id ? 'selected' : ''}>Nº ${esc(p.numero)} · ${fFecha(p.f).slice(0, 5)}${p.prov ? ' · ' + esc(p.prov) : ''}${p.saldo !== null ? ' · saldo ' + fmt(p.saldo) : ''}</option>`).join('')}</select>${repTxt(k)}</td>`}</tr>`; }).join('')}</tbody></table></div>` : '<div class="empty">No hay ingresos sin asignar en este período</div>'}
      <div class="vinc-pie"><span class="muted">${fijo ? `Pedido Nº ${esc(fijo.numero)} · marcá los ingresos que le corresponden.` : 'Sugerencia: pedido abierto más antiguo del mismo proveedor, descontando su saldo. Nada se guarda hasta que tocás el botón.'}${divid ? ` <b>${divid} ingreso${divid === 1 ? '' : 's'} se reparte${divid === 1 ? '' : 'n'} entre dos o más pedidos.</b>` : ''}</span>
      <button class="btn pri" id="vincGuardar" type="button" ${elegidos ? '' : 'disabled'}>💾 Guardar ${elegidos} vínculo${elegidos === 1 ? '' : 's'}</button></div>`;
    $('detCuerpo').querySelectorAll('[data-fp]').forEach(b => { b.onclick = () => { ST.vincProv = b.dataset.fp; pinta(); }; });
    $('detCuerpo').querySelectorAll('[data-vs]').forEach(s => { s.onchange = () => { sel[s.dataset.vs] = s.value; ST.vincSel[s.dataset.vs] = s.value; pinta(); }; });
    $('detCuerpo').querySelectorAll('[data-vk]').forEach(c => { c.onchange = () => { sel[c.dataset.vk] = c.checked ? fijo.id : ''; pinta(); }; });
    $('vincRep').onchange = ev => { ST.vincRepartir = ev.target.checked; pinta(); };
    $('vincGuardar').onclick = () => {
      const items = libres.slice().sort(ordMov).filter(m => sel[m.hoja + ':' + m.fila]).map(m => ({ pedidoId: sel[m.hoja + ':' + m.fila], hoja: m.hoja, fila: m.fila, repartir: rp() }));
      ST.vincSel = {};
      post({ accion: 'vincularLote', items }, `Vinculando ${items.length} ingreso${items.length === 1 ? '' : 's'}…`);
    };
  };
  verTodos(fijo ? `🔗 Vincular ingresos al pedido Nº ${fijo.numero}` : '🔗 Vincular varios ingresos a pedidos', '');
  pinta();
}

function vistaPedidos() {
  const M = ST.modelo;
  const todos = ORDEN.flatMap(id => (M[id].pedidos || []).map(p => Object.assign({ ins: id }, p))).sort((a, b) => (a.f < b.f ? 1 : a.f > b.f ? -1 : (a.registrado < b.registrado ? 1 : -1)));
  const fl = ST.pedFiltro || 'abiertos';
  const l = fl === 'todos' ? todos : fl === 'abiertos' ? todos.filter(p => p.abierto) : todos.filter(p => p.estado === fl);
  const idSel = ST.pedIns && ORDEN.indexOf(ST.pedIns) >= 0 ? ST.pedIns : ORDEN[0];
  const provs = (ST.datos && ST.datos.proveedores ? ST.datos.proveedores : []).filter(p => p.insumo.toLowerCase().indexOf(INSUMOS[idSel].nombre.toLowerCase().slice(0, 4)) >= 0 && p.proveedor !== 'Envío').map(p => p.proveedor);
  const unis = [{ n: INSUMOS[idSel].u }].concat(unidadesPedido(idSel).filter(o => o.n !== INSUMOS[idSel].u && o.f !== 1));
  const tag = e => `<span class="tag ${e === 'Pendiente' ? 't-warn' : e === 'Parcial' ? 't-info' : e === 'Recibido' ? 't-ok' : 't-mut'}">${e}</span>`;
  const mesSig = (() => { const d = new Date(); d.setMonth(d.getMonth() + 1); return d.toISOString().slice(0, 7); })();
  const avance = p => p.cantBase ? `<div class="ped-bar" title="${fmt(p.recibido)} de ${fmt(p.cantBase)}"><span style="width:${Math.min(100, 100 * p.recibido / p.cantBase)}%"></span></div><small class="muted">${fmt(p.recibido)} / ${fmt(p.cantBase)} ${INSUMOS[p.ins].u}${p.abierto && p.saldo ? ' · saldo ' + fmt(p.saldo) : ''}</small>` : (p.recibido ? `<small>${fmt(p.recibido)} ${INSUMOS[p.ins].u} recibidos</small>` : '<small class="muted">sin cantidad</small>');
  const st = ORDEN.map(id => [id, statsAbastecimiento(M[id])]);
  const d1 = v => v === null || v === undefined ? '—' : fmt(v, 1);
  $('adm').innerHTML = `<div class="grid g2">
    <div class="card"><div class="card-h"><div class="t"><h3>🧾 Registrar pedido cargado en Finnegans</h3><span class="sub">Día de carga en el sistema, número y, si querés, cantidad y mes del pedido.</span></div></div>
      <form class="form" id="formPed" autocomplete="off">
        <label class="f">Insumo<select id="pIns">${ORDEN.map(i => `<option value="${i}" ${i === idSel ? 'selected' : ''}>${INSUMOS[i].nombre}</option>`).join('')}</select></label>
        <label class="f">Fecha de carga en Finnegans<input type="date" id="pFecha" value="${hoyLocal()}" max="${hoyLocal()}" required></label>
        <label class="f">Nº de pedido<input id="pNum" inputmode="numeric" pattern="\\d{4,5}" minlength="4" maxlength="5" placeholder="4 o 5 dígitos" required></label>
        <label class="f">Cantidad pedida<span class="ui-inline"><input type="number" id="pCant" min="0" step="any" inputmode="decimal" placeholder="para seguir el saldo"><select id="pUni">${unis.map(o => `<option>${esc(o.n)}</option>`).join('')}</select></span></label>
        <label class="f">Mes del pedido (opcional)<input type="month" id="pPer" placeholder="${mesSig}"></label>
        <label class="f">Entrega esperada (opcional)<input type="date" id="pEnt"></label>
        <label class="f">Proveedor (opcional)<input id="pProv" list="pProvs" maxlength="80"><datalist id="pProvs">${provs.map(p => `<option value="${esc(p)}">`).join('')}</datalist></label>
        <label class="f">Observación<input id="pObs" maxlength="300" placeholder="Opcional"></label>
        <div class="full acciones" style="margin-top:0"><button class="btn pri" type="submit">💾 Guardar pedido</button></div>
      </form></div>
    <div class="card"><div class="card-h"><div class="t"><h3>⏱️ Desempeño de abastecimiento</h3><span class="sub">Se calcula con los pedidos y las recepciones vinculadas. Mejora a medida que se cargan datos.</span></div></div>
      <div class="tw"><table><thead><tr><th>Insumo</th><th class="n">Pedidos</th><th class="n">LT 1ª entrega [d]</th><th class="n">LT P90 / máx [d]</th><th class="n">LT completo [d]</th><th class="n">Entregas por pedido</th><th class="n">Entrega media</th><th class="n">Días entre entregas</th><th class="n">Ingresos vinculados</th></tr></thead><tbody>
      ${st.map(([id, s]) => `<tr><td>${INSUMOS[id].nombre}</td><td class="n">${fmt(s.pedidos)}${s.abiertos ? ` <small class="muted">(${s.abiertos} abierto${s.abiertos === 1 ? '' : 's'})</small>` : ''}</td><td class="n">${s.lt1.n ? d1(s.lt1.media) + (s.lt1.sd !== null ? ' ± ' + d1(s.lt1.sd) : '') + ` <small class="muted">n=${s.lt1.n}</small>` : '—'}</td><td class="n">${s.lt1.n ? d1(s.lt1.p90) + ' / ' + fmt(s.lt1.max) : '—'}</td><td class="n">${s.ltT.n ? d1(s.ltT.media) : '—'}</td><td class="n">${d1(s.entregasPorPedido)}</td><td class="n">${s.tamEntrega ? fmt(s.tamEntrega) + ' ' + INSUMOS[id].u : '—'}</td><td class="n">${d1(s.intervalo)}</td><td class="n">${s.vinculados === null ? '—' : pct(s.vinculados)}</td></tr>`).join('')}
      </tbody></table></div>
      <p class="nota">LT 1ª entrega: días entre la carga en Finnegans y la primera recepción. LT completo: hasta la última recepción de un pedido terminado. Estos valores se pueden usar en Reposición como lead time.</p></div>
  </div>
  <div class="card" style="margin-top:14px"><div class="card-h"><div class="t"><h3>📦 Pedidos</h3><span class="sub">${todos.filter(p => p.abierto).length} abiertos · las recepciones se asignan al pedido abierto más antiguo, salvo que elijas otro</span></div>
    <button class="btn" id="pedVincVarios" type="button" title="Asignar varios ingresos a pedidos y guardar todo junto">🔗 Vincular varios</button>
    <div class="seg" id="segPed">${[['abiertos', 'Abiertos'], ['Recibido', 'Recibidos'], ['Anulado', 'Anulados'], ['todos', 'Todos']].map(([k, n]) => `<button data-f="${k}" class="${k === fl ? 'on' : ''}">${n}</button>`).join('')}</div></div>
    <div class="tw"><table><thead><tr><th>Nº</th><th>Insumo</th><th>Carga Finnegans</th><th>Mes</th><th>Recibido</th><th class="n">Entregas</th><th class="n">LT 1ª [d]</th><th>Estado</th><th></th></tr></thead><tbody>
    ${l.length ? l.slice(0, 80).map(p => `<tr><td><b>${esc(p.numero)}</b>${p.prov ? `<br><small class="muted">${esc(p.prov)}</small>` : ''}</td><td>${INSUMOS[p.ins].nombre}</td><td>${fFecha(p.f)}<br><small class="muted">hace ${fmt(dn(M.hoy) - dn(p.f))} días${p.entrega ? ' · esperado ' + fFecha(p.entrega).slice(0, 5) : ''}</small></td><td>${p.periodo ? fMes(p.periodo) : '—'}</td><td style="min-width:150px">${avance(p)}</td><td class="n">${p.recs.length ? `<button class="btn sm" data-det="${esc(p.id)}" type="button">${fmt(p.recs.length)}</button>` : '0'}</td><td class="n">${p.ltPrimera === null ? '—' : fmt(p.ltPrimera)}</td><td>${tag(p.estado)}${p.fEstado && !p.abierto ? `<br><small class="muted">${fFecha(p.fEstado)}</small>` : ''}${p.novedades.length ? `<br><small class="muted" title="${esc(p.novedades[0].texto)}">💬 ${esc(p.novedades[0].texto.slice(0, 40))}${p.novedades[0].texto.length > 40 ? '…' : ''}</small>` : ''}</td>
      <td class="n ped-acc">${p.abierto ? `${puedeRegistrar() ? `<button class="btn sm pri" data-rec="${esc(p.id)}" type="button" title="Registrar un ingreso asignado a este pedido">📥 Recepción</button>` : ''}<button class="btn sm" data-vinc="${esc(p.id)}" type="button" title="Asignar un ingreso ya cargado">🔗 Vincular</button><button class="btn sm" data-nov="${esc(p.id)}" type="button" title="Informar o ver novedades del pedido">💬 Novedad${p.novedades.length ? ' (' + p.novedades.length + ')' : ''}</button><button class="btn sm" data-pe="${esc(p.id)}" data-e="Recibido" type="button" title="Cerrar el pedido aunque quede saldo">✔ Cerrar</button><button class="btn sm dan" data-pe="${esc(p.id)}" data-e="Anulado" type="button" aria-label="Anular">✕</button>` : `<button class="btn sm" data-pe="${esc(p.id)}" data-e="Pendiente" type="button">Reabrir</button>`}</td></tr>`).join('') : '<tr><td colspan="9"><div class="empty">Sin pedidos en esta vista</div></td></tr>'}
    </tbody></table></div></div>`;
  $('pIns').onchange = ev => { ST.pedIns = ev.target.value; vistaPedidos(); };
  $('segPed').querySelectorAll('button').forEach(b => { b.onclick = () => { ST.pedFiltro = b.dataset.f; vistaPedidos(); }; });
  requestAnimationFrame(() => moverPill($('segPed')));
  $('pNum').oninput = ev => { ev.target.value = ev.target.value.replace(/\D/g, '').slice(0, 5); };
  $('formPed').onsubmit = async ev => {
    ev.preventDefault();
    if (!/^\d{4,5}$/.test($('pNum').value)) { toast('El número de pedido debe tener 4 o 5 dígitos', 'warn'); return; }
    const b = ev.submitter || ev.target.querySelector('button[type=submit]');
    b.disabled = true;
    guardando(true, 'Guardando pedido…');
    try {
      toast(await apiPost({ accion: 'pedido', insumo: $('pIns').value, fecha: $('pFecha').value, numero: $('pNum').value, cantidad: $('pCant').value, unidad: $('pUni').value, periodo: $('pPer').value, entrega: $('pEnt').value, proveedor: $('pProv').value, obs: $('pObs').value }), 'ok');
      guardando(false);
      await cargar(true);
    } catch (err) { toast(err.message, 'bad'); b.disabled = false; } finally { guardando(false); }
  };
  const post = async (body, txt) => { const dl = $('dlgDetalle'); if (dl && dl.open) dl.close(); guardando(true, txt); try { toast(await apiPost(body), 'ok'); guardando(false); await cargar(true); } catch (err) { toast(err.message, 'bad'); } finally { guardando(false); } };
  $('adm').querySelectorAll('[data-pe]').forEach(b => {
    b.onclick = () => {
      if (b.dataset.e === 'Anulado' && !confirm('¿Anular este pedido?')) return;
      if (b.dataset.e === 'Recibido' && !confirm('¿Cerrar el pedido? El saldo pendiente deja de contarse como stock en camino.')) return;
      post({ accion: 'estadoPedido', id: b.dataset.pe, estado: b.dataset.e }, 'Actualizando pedido…');
    };
  });
  $('adm').querySelectorAll('[data-rec]').forEach(b => {
    b.onclick = () => {
      const p = todos.find(z => z.id === b.dataset.rec);
      ST.regIns = p.ins; ST.regOp = { tarimas: 'ingresoTarimas', stretch: 'ingresoStretch', cal: 'ingresoCal', gasoil: 'cargaGasoil' }[p.ins]; ST.regPedido = p.id; ST.admSec = 'registrar';
      vistaAdmin();
    };
  });
  $('adm').querySelectorAll('[data-det]').forEach(b => {
    b.onclick = () => {
      const p = todos.find(z => z.id === b.dataset.det);
      verTodos(`📦 Recepciones del pedido Nº ${p.numero}`, `<div class="tw"><table><thead><tr><th>Fecha</th><th class="n">Cantidad [${INSUMOS[p.ins].u}]</th><th class="n">Días desde el pedido</th><th></th></tr></thead><tbody>${p.recs.map(r => `<tr><td>${fFecha(r.f)}</td><td class="n">${fmt(r.cant)}</td><td class="n">${fmt(dn(r.f) - dn(p.f))}</td><td class="n"><button class="btn sm dan" data-desv="${esc(r.id)}" type="button">Desvincular</button></td></tr>`).join('')}</tbody></table></div><p class="nota">Desvincular no borra el ingreso del stock: solo deja de contarlo para este pedido.</p>`);
      document.querySelectorAll('[data-desv]').forEach(x => { x.onclick = () => { if (confirm('¿Desvincular esta recepción del pedido?')) post({ accion: 'anularRecepcion', id: x.dataset.desv }, 'Desvinculando…'); }; });
    };
  });
  const abrirNovedad = pid => {
    const p = todos.find(z => z.id === pid);
    if (!p) { toast('No se encontró el pedido', 'warn'); return; }
    const I = INSUMOS[p.ins], x = M[p.ins];
    verTodos(`💬 Novedades del pedido Nº ${p.numero} · ${I.nombre}`, `<div class="aj-res"><div><span>Cargado</span><b>${fFecha(p.f)}</b></div><div><span>Recibido</span><b>${p.cantBase ? fmt(p.recibido) + ' / ' + fmt(p.cantBase) : fmt(p.recibido)}</b></div><div><span>Saldo</span><b>${p.saldo === null ? '—' : fmt(p.saldo) + ' ' + I.u}</b></div><div><span>Stock hoy</span><b>${fmt(x.stock)} ${I.u}</b></div><div><span>Entrega esperada</span><b>${p.entrega ? fFecha(p.entrega) : '—'}</b></div></div>
      ${permiso('pedidos') && p.abierto ? `<form class="form" id="formNov" autocomplete="off"><label class="f full">Novedad<textarea id="nTexto" rows="3" maxlength="1000" required placeholder="Ej.: el proveedor confirma entrega de 1.400 el jueves; demora por transporte…"></textarea></label><label class="f">Nueva entrega estimada (opcional)<input type="date" id="nEnt" value="${p.entrega || ''}"></label><div class="acciones" style="margin:0;align-self:end"><button class="btn pri" type="submit">📨 Guardar y avisar</button></div></form><p class="nota">Se guarda en la app y se envía por mail a los roles configurados en Mails.</p>` : ''}
      <h4 style="margin:14px 0 6px">Historial</h4>${p.novedades.length ? `<div class="mov-lista">${p.novedades.map(n => `<div class="mov"><span class="e">💬</span><div class="t"><b>${esc(n.nombre || n.usuario)}</b><div class="sub">${esc(n.ts.replace('T', ' '))}${n.entrega ? ' · entrega estimada ' + fFecha(n.entrega) : ''}</div><p style="margin:6px 0 0;white-space:pre-wrap">${esc(n.texto)}</p></div></div>`).join('')}</div>` : '<div class="empty">Todavía no hay novedades</div>'}`);
    const f = $('formNov');
    if (f) f.onsubmit = e => { e.preventDefault(); post({ accion: 'novedadPedido', pedidoId: p.id, texto: $('nTexto').value, entrega: $('nEnt').value }, 'Guardando y avisando…'); };
  };
  $('adm').querySelectorAll('[data-nov]').forEach(b => { b.onclick = () => abrirNovedad(b.dataset.nov); });
  if (ST.novPend) { const pid = ST.novPend; ST.novPend = null; setTimeout(() => abrirNovedad(pid), 50); }
  $('adm').querySelectorAll('[data-vinc]').forEach(b => { b.onclick = () => abrirVinculos(todos, M, post, b.dataset.vinc); });
  $('pedVincVarios').onclick = () => abrirVinculos(todos, M, post, null);
}

async function vistaDatos() {
  $('adm').innerHTML = '<div class="card"><div class="empty"><span class="spin"></span> Revisando las planillas…</div></div>';
  let dg;
  try { dg = (await apiPost({ accion: 'diagnostico' })).diag; } catch (err) { $('adm').innerHTML = `<div class="card"><div class="empty">${esc(err.message)}</div></div>`; return; }
  const DS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  const bk = dg.backup, bc = bk.cfg;
  const corr = id => { const c = dg.correccion[id]; if (!c) return ''; return `<div class="corr-ins"><h4>${INSUMOS[id].nombre} ${c.yaCorregida ? '<span class="tag t-ok">ya corregida</span>' : ''}</h4>
    ${c.filas.length ? `<div class="tw"><table><thead><tr><th>Fecha</th><th class="n">Control</th><th class="n">Sist. 6:00 actual</th><th class="n">Sist. 6:00 correcto</th><th class="n">Ajuste actual</th><th class="n">Ajuste correcto</th><th class="n">Efecto en stock</th></tr></thead><tbody>${c.filas.map(f => `<tr><td>${fFecha(f.f)}</td><td class="n">${fmt(f.ctrl)}</td><td class="n">${fmt(f.actual)}</td><td class="n">${fmt(f.correcto)}</td><td class="n">${fmt(f.ajActual)}</td><td class="n">${fmt(f.ajCorrecto)}</td><td class="n">${f.impacto < 0 ? '−' : '+'}${fmt(Math.abs(f.impacto))}</td></tr>`).join('')}</tbody></table></div>
    <p class="nota"><b>Efecto total en el stock actual: ${c.impactoTotal < 0 ? '−' : '+'}${fmt(Math.abs(c.impactoTotal))} ${INSUMOS[id].u}.</b>${c.coincidenConInventario.length ? ' Comparación con la hoja de inventarios anterior: ' + c.coincidenConInventario.map(r => `${fFecha(r.f)} el inventario anotó ${fmt(r.sistemaHoja)} de sistema (fórmula actual ${fmt(r.actual)}, corregida ${fmt(r.correcto)})`).join('; ') + '.' : ''}</p>` : '<p class="nota">Sin controles de 6:00 cargados.</p>'}</div>`; };
  $('adm').innerHTML = `<div class="grid g2">
    <div class="card"><div class="card-h"><div class="t"><h3>💾 Copia de seguridad</h3><span class="sub">Copia completa de la planilla de insumos en Drive. Última: ${bk.ultimo || 'nunca'}${bk.carpeta ? ` · <a href="${esc(bk.carpeta)}" target="_blank" rel="noopener">abrir carpeta</a>` : ''}</span></div></div>
      <label class="switch-fila"><input type="checkbox" id="bkAct" ${bc.activo ? 'checked' : ''}> Copia automática semanal</label>
      <div class="est-grid"><label class="f">Día<select id="bkDia">${DS.map((n, i) => `<option value="${i}" ${i === bc.dia ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
        <label class="f">Hora<select id="bkHora">${Array.from({ length: 24 }, (_, h) => `<option value="${h}" ${h === bc.hora ? 'selected' : ''}>${String(h).padStart(2, '0')}:00</option>`).join('')}</select></label>
        <label class="f">Copias a conservar<input type="number" id="bkCons" min="2" max="52" value="${bc.conservar}"></label></div>
      <p class="nota">La copia automática también archiva en la carpeta los registros del log de más de ${dg.log.dias} días (hoy ${fmt(dg.log.viejos)} de ${fmt(dg.log.total)}), para que la planilla siga liviana.</p>
      <div class="acciones"><button class="btn" id="bkGuardar" type="button">💾 Guardar</button><button class="btn pri" id="bkAhora" type="button">📦 Hacer copia ahora</button></div></div>
    <div class="card"><div class="card-h"><div class="t"><h3>📋 Controles físicos: fuente única</h3><span class="sub">Pasa los controles de 6:00 de las planillas de stock y los inventarios de las hojas anteriores a ControlesFisicos.</span></div></div>
      <div class="aj-res"><div><span>Controles 6:00</span><b>${fmt(dg.controles6)}</b><small class="muted">${fmt(dg.porMigrar6)} por migrar</small></div><div><span>Inventarios anteriores</span><b>${fmt(dg.inventarios)}</b><small class="muted">${fmt(dg.porMigrarInv)} por migrar</small></div></div>
      <p class="nota">No borra nada: la columna «ControlFisico 6:00» sigue generando el ajuste del stock. Los controles migrados quedan con el sistema calculado como stock inicial − consumo del T1. Se puede repetir: no duplica.</p>
      <div class="acciones"><button class="btn pri" id="dMigrar" type="button" ${dg.porMigrar6 + dg.porMigrarInv ? '' : 'disabled'}>📥 Migrar ${fmt(dg.porMigrar6 + dg.porMigrarInv)} controles</button><button class="btn" id="dOrdenar" type="button">🗂️ Ordenar hojas de la app</button></div></div>
  </div>
  <div class="card" style="margin-top:14px"><div class="card-h"><div class="t"><h3>🧮 Corrección de la fórmula «Sist (6:00)»</h3><span class="sub">En tarimas y cal la fórmula es «stock fin − T1»: resta el consumo de todo el día y además el T1. Lo correcto, igual que en stretch, es «stock inicial − T1».</span></div></div>
    ${corr('tarimas')}${corr('cal')}
    <label class="chk" style="margin-top:10px"><input type="checkbox" id="dConf"> Entiendo que cambia los ajustes de esos controles y el stock desde esas fechas hasta hoy. La copia de seguridad se hace antes de aplicar.</label>
    <div class="acciones"><button class="btn dan" id="dCorregir" type="button" ${dg.correccion.tarimas && dg.correccion.tarimas.yaCorregida && dg.correccion.cal && dg.correccion.cal.yaCorregida ? 'disabled' : ''}>Aplicar corrección</button></div></div>
  <div class="grid g2" style="margin-top:14px">
    <div class="card"><div class="card-h"><div class="t"><h3>🏷️ Proveedores escritos de distintas formas</h3><span class="sub">Elegí la forma correcta: se reemplaza en las hojas de movimientos.</span></div></div>
      ${dg.variantes.length ? dg.variantes.map((g, k) => { const formas = Object.entries(g.formas).sort((p, q) => q[1] - p[1]); return `<div class="var-g" data-ins="${g.ins}" data-k="${k}"><b>${INSUMOS[g.ins].nombre}</b>${formas.map(([f, n], i) => `<label><input type="radio" name="var${k}" value="${esc(f)}" ${i === 0 ? 'checked' : ''}> «${esc(f)}» <small class="muted">${n} ${n === 1 ? 'vez' : 'veces'}</small></label>`).join('')}</div>`; }).join('') + '<div class="acciones"><button class="btn pri" id="dProv" type="button">Unificar nombres</button></div>' : '<div class="empty">✅ Sin variantes</div>'}</div>
    <div class="card"><div class="card-h"><div class="t"><h3>🔎 Para revisar a mano</h3><span class="sub">Solo informa: la app no cambia estos registros.</span></div></div>
      <h4 style="margin:6px 0">Posibles ingresos duplicados (misma fecha, cantidad, proveedor y remito)</h4>
      ${dg.duplicados.length ? `<div class="tw"><table><thead><tr><th>Insumo</th><th>Fecha</th><th class="n">Cantidad</th><th>Proveedor</th><th>Remito</th><th>Filas</th></tr></thead><tbody>${dg.duplicados.map(d => `<tr><td>${INSUMOS[d.ins].nombre}</td><td>${fFecha(d.f)}</td><td class="n">${fmt(d.cant)}</td><td>${esc(d.prov)}</td><td>${esc(d.remito)}</td><td>${d.filas.join(' y ')}</td></tr>`).join('')}</tbody></table></div>` : '<p class="nota">✅ Ninguno</p>'}
      <h4 style="margin:12px 0 6px">Filas con fecha inválida en movimientos</h4>
      ${dg.fechasInvalidas.length ? `<div class="tw"><table><thead><tr><th>Insumo</th><th>Fila</th><th>Valor</th></tr></thead><tbody>${dg.fechasInvalidas.map(d => `<tr><td>${INSUMOS[d.ins].nombre}</td><td>${d.fila}</td><td>${esc(d.valor)}</td></tr>`).join('')}</tbody></table></div>` : '<p class="nota">✅ Ninguna</p>'}</div>
  </div>`;
  const post = async (body, txt) => { guardando(true, txt); try { toast(await apiPost(body), 'ok'); guardando(false); await cargar(true); ST.admSec = 'datos'; vistaAdmin(); } catch (err) { toast(err.message, 'bad'); } finally { guardando(false); } };
  $('bkGuardar').onclick = () => post({ accion: 'guardarBackupCfg', cfg: { activo: $('bkAct').checked, dia: +$('bkDia').value, hora: +$('bkHora').value, conservar: +$('bkCons').value } }, 'Guardando…');
  $('bkAhora').onclick = () => post({ accion: 'backupAhora', archivarLog: false }, 'Haciendo la copia (puede tardar un minuto)…');
  $('dMigrar').onclick = () => post({ accion: 'migrarControles' }, 'Migrando controles…');
  $('dOrdenar').onclick = () => post({ accion: 'ordenarHojas' }, 'Ordenando hojas…');
  $('dCorregir').onclick = async () => {
    if (!$('dConf').checked) { toast('Marcá la confirmación primero', 'warn'); return; }
    const ids = ['tarimas', 'cal'].filter(i => dg.correccion[i] && !dg.correccion[i].yaCorregida);
    if (!confirm('Se hará una copia de seguridad y luego se corregirá la fórmula en: ' + ids.join(' y ') + '. ¿Continuar?')) return;
    guardando(true, 'Copia de seguridad previa…');
    try { await apiPost({ accion: 'backupAhora', archivarLog: false }); } catch (err) { guardando(false); toast('No se pudo hacer la copia: ' + err.message, 'bad'); return; }
    guardando(false);
    post({ accion: 'corregirFormula6', insumos: ids, confirmo: true }, 'Corrigiendo fórmula…');
  };
  if ($('dProv')) $('dProv').onclick = () => {
    const elegidos = {};
    $('adm').querySelectorAll('.var-g').forEach(g => {
      const sel = g.querySelector('input:checked');
      g.querySelectorAll('input').forEach(i => { elegidos[g.dataset.ins + '|' + claveProvCli(i.value)] = sel.value; });
    });
    post({ accion: 'normalizarProveedores', elegidos }, 'Unificando nombres…');
  };
}

function vistaAvisar() {
  $('adm').innerHTML = `<div class="card"><div class="card-h"><div class="t"><h3>📣 Avisar al administrador</h3><span class="sub">Informá un problema, un faltante o cualquier novedad sobre un insumo. Solo lo ve el administrador.</span></div></div>
    <form class="form" id="formAviso" autocomplete="off">
      <label class="f">Insumo<select id="avIns">${['General'].concat(ORDEN.map(i => INSUMOS[i].nombre)).map(n => `<option>${n}</option>`).join('')}</select></label>
      <label class="f">Tipo<select id="avTipo"><option>Observación</option><option>Problema</option><option>Faltante</option><option>Urgente</option></select></label>
      <label class="f full">Mensaje<textarea id="avMsg" rows="4" maxlength="1000" required placeholder="Describí qué ocurre, dónde y desde cuándo"></textarea></label>
      <div class="full acciones" style="margin-top:0"><button class="btn pri" type="submit">📨 Enviar aviso</button></div></form></div>`;
  $('formAviso').onsubmit = async e => {
    e.preventDefault();
    const b = e.submitter || e.target.querySelector('button[type=submit]');
    b.disabled = true;
    guardando(true, 'Enviando aviso…');
    try {
      toast(await apiPost({ accion: 'aviso', insumo: $('avIns').value, tipo: $('avTipo').value, mensaje: $('avMsg').value }), 'ok');
      $('avMsg').value = '';
    } catch (err) { toast(err.message, 'bad'); } finally { guardando(false); b.disabled = false; }
  };
}

async function vistaAvisos() {
  $('adm').innerHTML = '<div class="card"><div class="empty"><span class="spin"></span> Cargando avisos…</div></div>';
  let l;
  try { l = await apiPost({ accion: 'listaAvisos' }); } catch (err) { $('adm').innerHTML = `<div class="card"><div class="empty">${esc(err.message)}</div></div>`; return; }
  ST.avisos = l.avisos || l;
  pintarAvisos();
}

function pintarAvisos() {
  const todos = ST.avisos || [];
  const f = ST.avFiltro || 'Pendiente';
  const l = f === 'todos' ? todos : todos.filter(x => x.estado === f);
  const pend = todos.filter(x => x.estado === 'Pendiente').length;
  const ico = { Problema: '🛠️', Faltante: '📉', Urgente: '🚨', 'Observación': '📝' };
  $('adm').innerHTML = `<div class="card"><div class="card-h"><div class="t"><h3>📬 Avisos de supervisores</h3><span class="sub">${pend} pendiente${pend === 1 ? '' : 's'} · ${todos.length} en total (últimos 300)</span></div>
    <div class="seg" id="segAv">${[['Pendiente', 'Pendientes'], ['Resuelto', 'Resueltos'], ['todos', 'Todos']].map(([k, n]) => `<button data-f="${k}" class="${k === f ? 'on' : ''}">${n}</button>`).join('')}</div></div>
    <div class="mov-lista">${l.length ? l.map(x => `<div class="mov"><span class="e">${ico[x.tipo] || '📝'}</span><div class="t"><b>${esc(x.tipo)} · ${esc(x.insumo)}</b><div class="sub">${esc(x.fecha)} · ${esc(x.nombre || x.usuario)}${x.estado === 'Resuelto' ? ' · resuelto por ' + esc(x.resueltoPor) + ' el ' + esc(x.resuelto) : ''}</div><p style="margin:6px 0 0;white-space:pre-wrap">${esc(x.mensaje)}</p></div>
      <button class="btn sm ${x.estado === 'Resuelto' ? '' : 'pri'}" data-av="${x.fila}" data-e="${x.estado === 'Resuelto' ? 'Pendiente' : 'Resuelto'}">${x.estado === 'Resuelto' ? 'Reabrir' : 'Marcar resuelto'}</button></div>`).join('') : '<div class="empty">Sin avisos en esta vista</div>'}</div></div>`;
  $('segAv').querySelectorAll('button').forEach(b => { b.onclick = () => { ST.avFiltro = b.dataset.f; pintarAvisos(); }; });
  requestAnimationFrame(() => moverPill($('segAv')));
  $('adm').querySelectorAll('[data-av]').forEach(b => {
    b.onclick = async () => {
      b.disabled = true;
      try {
        toast(await apiPost({ accion: 'estadoAviso', fila: +b.dataset.av, estado: b.dataset.e }), 'ok');
        const x = ST.avisos.find(y => y.fila === +b.dataset.av);
        if (x) x.estado = b.dataset.e;
        pintarAvisos();
      } catch (err) { toast(err.message, 'bad'); b.disabled = false; }
    };
  });
}

function vistaConexion() {
  const c = conexion();
  const fija = !!CONF.SCRIPT_URL;
  const snippet = `window.APP_CONFIG = {\n  SCRIPT_URL: '${c.url || 'https://script.google.com/macros/s/.../exec'}',\n  API_KEY: '${c.key || ''}',\n  PLANTA: 'Cerámica Marcos Paz · Planta Cevil'\n};`;
  $('adm').innerHTML = (fija ? `<div class="card"><div class="card-h"><div class="t"><h3>🔌 Conexión con la planilla</h3><span class="sub">Fijada en <b>config.js</b> para todos los usuarios y navegadores.</span></div></div>
      <dl class="datos-u"><dt>URL</dt><dd style="word-break:break-all">${esc(c.url)}</dd><dt>Datos</dt><dd>${ST.datos ? 'generados ' + new Date(ST.datos.generado).toLocaleString('es-AR', { hour12: false }) : '—'}</dd></dl>
      <div class="acciones" style="margin-top:0"><button class="btn pri" id="btnFresco">${ICO.refrescar} Releer la planilla ahora</button></div>
      <p class="nota">El servidor guarda los datos en caché y los renueva solo cada 5 minutos y después de cada registro. Este botón fuerza la relectura.</p></div>`
    : `<div class="card"><div class="card-h"><div class="t"><h3>🔌 Conexión con la planilla</h3><span class="sub">Hoy la URL se guarda solo en este navegador. Para que todos entren conectados, pegá este contenido en <b>config.js</b> del repositorio.</span></div></div>
      <form class="form" id="formCx" autocomplete="off"><label class="f w2">URL /exec<input id="cUrl" type="url" value="${esc(c.url || '')}" placeholder="https://script.google.com/macros/s/.../exec"></label><label class="f">Clave de lectura<input id="cKey" type="password" value="${esc(c.key || '')}" placeholder="Opcional"></label>
      <div class="full acciones" style="margin-top:0"><button class="btn pri" type="submit">🔌 Guardar y probar</button></div></form>
      <pre class="snippet" id="cfgSnip">${esc(snippet)}</pre><div class="acciones" style="margin-top:6px"><button class="btn sm" id="btnCopiarCfg" type="button">Copiar config.js</button></div></div>`) +
    `<div class="card"><div class="card-h"><div class="t"><h3>👤 Sesión</h3><span class="sub">Ingresaste como <b>${esc((sesion() || {}).usuario || '')}</b>. La sesión vence a las ${sesion() ? new Date(sesion().vence).toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit', hour12: false }) : '—'}.</span></div></div>
    <button class="btn dan" id="btnSalir2">🚪 Cerrar sesión</button></div>`;
  if (fija) $('btnFresco').onclick = async () => { await cargar(true, true); if (ST.datos) toast('Planilla releída', 'ok'); vistaConexion(); };
  else {
    $('formCx').onsubmit = async e => {
      e.preventDefault();
      LS.set('ic_url', $('cUrl').value.trim());
      LS.set('ic_key', $('cKey').value.trim());
      await cargar(true);
      if (ST.datos) toast('Conexión correcta', 'ok');
      vistaConexion();
    };
    $('btnCopiarCfg').onclick = () => { navigator.clipboard.writeText($('cfgSnip').textContent).then(() => toast('Copiado', 'ok'), () => toast('No se pudo copiar', 'bad')); };
  }
  $('btnSalir2').onclick = salir;
  $('formMail').onsubmit = async e => {
    e.preventDefault();
    guardando(true, 'Guardando correo…');
    try { toast(await apiPost({ accion: 'miEmail', email: $('mMiMail').value.trim() }), 'ok'); const ss = sesion(); ss.email = $('mMiMail').value.trim().toLowerCase(); LS.set('ic_ses', ss); }
    catch (err) { toast(err.message, 'bad'); } finally { guardando(false); }
  };
}

function vistaLogin() {
  app().innerHTML = `<section class="vista login-wrap">
    <div class="card login">
      <span class="logo-tile"><img src="img/logo-cmp.png" alt=""></span>
      <div class="eyebrow">Acceso con usuario validado</div>
      <h2>🔐 Administración</h2>
      <p class="sub">Elegí tu usuario e ingresá tu clave. Los permisos dependen del rol que te asignó el administrador.</p>
      <form id="formLogin" class="login-form" autocomplete="on">
        <label class="f">👤 Usuario<span id="lUsrCampo"></span></label>
        <label class="f">🔑 Clave<input id="lClave" type="password" required autocomplete="current-password"></label>
        <button class="btn pri brillo" type="submit" id="btnLogin">Ingresar</button>
      </form>
      <p class="login-nota" id="lNota">¿No figurás en la lista? Pedile al administrador que te cree un usuario.</p>
    </div></section>`;
  cargarListaUsuarios();
  $('formLogin').onsubmit = async e => {
    e.preventDefault();
    const b = $('btnLogin');
    b.disabled = true;
    b.innerHTML = '<span class="spin"></span> Verificando…';
    try {
      const usuario = String($('lUsuario').value || '').trim().toLowerCase();
      if (!usuario) throw new Error('Elegí tu usuario');
      const r = await apiPost({ accion: 'login', usuario, clave: $('lClave').value });
      LS.set('ic_usuario', usuario);
      LS.set('ic_ses', { token: r.token, vence: r.vence, usuario: r.usuario, nombre: r.nombre, rol: r.rol, verInventario: !!r.verInventario });
      toast('Bienvenido/a, ' + (r.nombre || r.usuario), 'ok');
      if (r.usuarios) LS.set('ic_usrs', r.usuarios);
      pintarSesion();
      render();
      if (r.verInventario) cargar(true);
    } catch (err) {
      toast(err.message, 'bad');
      $('lClave').classList.add('inv');
      b.disabled = false;
      b.textContent = 'Ingresar';
    }
  };
}

function pintarListaUsuarios(l) {
  const previo = LS.get('ic_usuario', '');
  if (!$('lUsrCampo')) return;
  if (!l || !l.length) {
    $('lUsrCampo').innerHTML = `<input id="lUsuario" type="text" maxlength="40" required autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="ej. ezequiel" value="${esc(previo)}">`;
    $('lNota').textContent = 'Primer ingreso: escribí el usuario que vas a usar y la clave maestra (ADMIN_KEY). Ese usuario queda como administrador.';
    return;
  }
  const sel = $('lUsuario') && $('lUsuario').tagName === 'SELECT' ? $('lUsuario').value : '';
  const elegido = sel || previo;
  $('lUsrCampo').innerHTML = `<select id="lUsuario" required autocomplete="username"><option value="">Elegí tu usuario…</option>${l.map(u => `<option value="${esc(u.usuario)}" ${u.usuario === elegido ? 'selected' : ''}>${esc(u.nombre)} (${esc(u.usuario)})</option>`).join('')}</select>`;
  $('lNota').textContent = '¿No figurás en la lista? Pedile al administrador que te cree un usuario.';
  if (elegido && l.find(u => u.usuario === elegido) && document.activeElement !== $('lClave')) $('lClave').focus();
}

async function cargarListaUsuarios() {
  const guardada = LS.get('ic_usrs', null);
  if (guardada && guardada.length) pintarListaUsuarios(guardada);
  else if ($('lUsrCampo')) $('lUsrCampo').innerHTML = '<select id="lUsuario" disabled><option>Cargando usuarios…</option></select>';
  if (guardada && guardada.length && ST.usrsFrescos) return;
  try {
    const r = await apiPost({ accion: 'listaUsuarios' });
    LS.set('ic_usrs', r.usuarios || []);
    ST.usrsFrescos = true;
    pintarListaUsuarios(r.usuarios || []);
  } catch (err) {
    if (!(guardada && guardada.length)) pintarListaUsuarios([]);
  }
}

function vistaAdmin() {
  const s = sesion();
  if (!s) { vistaLogin(); return; }
  const secs = ADMIN_SEC.filter(x => (!x.admin || esAdmin()) && (!x.reg || puedeRegistrar()) && (!x.sup || puedeAvisar()) && (!x.ped || permiso('pedidos')));
  if (!secs.find(x => x.id === ST.admSec)) ST.admSec = puedeRegistrar() ? 'registrar' : puedeAvisar() ? 'avisar' : 'cuenta';
  const rolTxt = rolNombre(s.rol);
  app().innerHTML = `<section class="vista">
    <div class="hero"><div><div class="eyebrow">👤 ${esc(s.nombre || s.usuario)} · ${rolTxt}</div><h1>Admini<span>stración</span></h1><p class="sub">Todo lo que modifica las planillas está acá. Cada acción queda registrada con tu usuario.</p></div>
      <div class="seg" id="segAdm">${secs.map(x => `<button data-sec="${x.id}" class="${x.id === ST.admSec ? 'on' : ''}"><span>${x.e}</span>${x.n}</button>`).join('')}</div></div>
    <div id="adm"></div></section>`;
  $('segAdm').querySelectorAll('button').forEach(b => { b.onclick = () => { ST.admSec = b.dataset.sec; vistaAdmin(); }; });
  requestAnimationFrame(() => moverPill($('segAdm')));
  const v = { registrar: vistaRegistrar, pedidos: vistaPedidos, datos: vistaDatos, mails: vistaMails, pantalla: vistaPantalla, roles: vistaRoles, avisar: vistaAvisar, avisos: vistaAvisos, reposicion: vistaReposicion, usuarios: vistaUsuarios, conexion: vistaConexion, cuenta: vistaCuenta }[ST.admSec];
  v();
}

async function vistaUsuarios() {
  $('adm').innerHTML = `<div class="grid g-21"><div class="card"><div class="card-h"><div class="t"><h3>👥 Usuarios</h3><span class="sub">Hoja «UsuariosApp». Las claves se guardan cifradas (hash con sal); nadie puede leerlas.</span></div><button class="btn sm pri" id="btnNuevoU">➕ Nuevo usuario</button></div><div id="listaU"><div class="empty"><span class="spin"></span> Cargando usuarios…</div></div></div>
    <div class="card" id="formUCard"></div></div>`;
  $('btnNuevoU').onclick = () => formUsuario(null);
  formUsuario(null);
  try {
    const r = await apiPost({ accion: 'usuarios' });
    ST.usuarios = r.usuarios || [];
    pintarUsuarios();
  } catch (err) { $('listaU').innerHTML = `<div class="empty">⚠️ ${esc(err.message)}</div>`; }
}

function pintarUsuarios() {
  const yo = sesion().usuario;
  $('listaU').innerHTML = `<div class="tabla-wrap"><table><thead><tr><th>Usuario</th><th>Rol</th><th>Ver inventarios</th><th>Estado</th><th>Último ingreso</th><th></th></tr></thead><tbody>${ST.usuarios.map((u, i) => `<tr class="${u.activo ? '' : 'inactivo'}">
      <td><b>${esc(u.nombre || u.usuario)}</b><br><small class="muted">${esc(u.usuario)}${u.usuario === yo ? ' · vos' : ''}${u.email ? ' · ✉️ ' + esc(u.email) : ' · <span title="Sin correo: no recibe avisos">sin correo</span>'}</small></td>
      <td><span class="tag ${u.rol === 'admin' ? 't-acc' : 't-info'}">${u.rol === 'admin' ? '🛡️ ' : ''}${esc(rolNombre(u.rol))}</span></td>
      <td>${rolTieneInv(u.rol) ? '<span class="muted">Por su rol</span>' : `<label class="switch"><input type="checkbox" data-inv="${i}" ${u.verInvPropio || u.verInventario ? 'checked' : ''}><span></span></label>`}</td>
      <td>${u.activo ? '🟢 Activo' : '⚪ Inactivo'}</td>
      <td><small>${esc(u.ultimo || '—')}</small></td>
      <td class="n"><button class="btn sm" data-edit="${i}">✏️ Editar</button></td></tr>`).join('')}</tbody></table></div>`;
  $('listaU').querySelectorAll('[data-edit]').forEach(b => { b.onclick = () => formUsuario(ST.usuarios[+b.dataset.edit]); });
  $('listaU').querySelectorAll('[data-inv]').forEach(c => {
    c.onchange = async () => {
      const u = ST.usuarios[+c.dataset.inv];
      c.disabled = true;
      try {
        toast(await apiPost({ accion: 'guardarUsuario', usuarioId: u.usuario, nombre: u.nombre, rol: u.rol, verInventario: c.checked, activo: u.activo }), 'ok');
        u.verInventario = c.checked; u.verInvPropio = c.checked;
      } catch (err) { c.checked = !c.checked; toast(err.message, 'bad'); } finally { c.disabled = false; }
    };
  });
}

function rolTieneInv(id) { const r = rolesLista().find(x => x.id === id); return id === 'admin' || !!(r && r.permisos && r.permisos.inventario); }

function formUsuario(u) {
  const nuevo = !u;
  u = u || { usuario: '', nombre: '', rol: 'operador', verInventario: false, activo: true };
  $('formUCard').innerHTML = `<div class="card-h"><div class="t"><h3>${nuevo ? '➕ Nuevo usuario' : '✏️ ' + esc(u.nombre || u.usuario)}</h3><span class="sub">${nuevo ? 'El usuario ingresa con estos datos; pedile que cambie la clave en «Mi cuenta».' : 'Dejá la clave vacía para no cambiarla.'}</span></div></div>
    <form class="form" id="formU" autocomplete="off">
      <label class="f">Usuario<input id="uId" type="text" maxlength="40" required autocapitalize="none" spellcheck="false" placeholder="ej. jperez" value="${esc(u.usuario)}" ${nuevo ? '' : 'readonly'}></label>
      <label class="f">Nombre y apellido<input id="uNom" type="text" maxlength="60" required value="${esc(u.nombre || '')}"></label>
      <label class="f">Correo (para avisos)<input id="uMail" type="email" maxlength="80" placeholder="nombre@empresa.com" value="${esc(u.email || '')}"></label>
      <label class="f">Rol<select id="uRol">${rolesLista().map(r => `<option value="${esc(r.id)}" ${u.rol === r.id ? 'selected' : ''}>${r.id === 'admin' ? '🛡️ ' : ''}${esc(r.nombre)}</option>`).join('')}</select></label>
      <label class="f">${nuevo ? 'Clave inicial' : 'Nueva clave'}<input id="uClave" type="password" minlength="6" ${nuevo ? 'required' : ''} autocomplete="new-password" placeholder="Mínimo 6 caracteres"></label>
      <label class="chk full"><input type="checkbox" id="uInv" ${u.verInvPropio || u.verInventario ? 'checked' : ''}> <span>📋 Puede ver inventarios físicos vs. sistema (además de lo que permita su rol)</span></label>
      <label class="chk full"><input type="checkbox" id="uAct" ${u.activo ? 'checked' : ''}> <span>🟢 Usuario activo (desmarcá para bloquear el acceso)</span></label>
      <div class="full acciones" style="margin-top:0">${nuevo ? '' : '<button class="btn" type="button" id="uCancel">Cancelar</button>'}<button class="btn pri" type="submit">💾 ${nuevo ? 'Crear usuario' : 'Guardar cambios'}</button></div>
    </form>`;
  const sync = () => { const fijo = rolTieneInv($('uRol').value); $('uInv').disabled = fijo; if (fijo) $('uInv').checked = true; };
  $('uRol').onchange = sync; sync();
  if (!nuevo) $('uCancel').onclick = () => formUsuario(null);
  $('formU').onsubmit = async e => {
    e.preventDefault();
    guardando(true, 'Guardando usuario…');
    try {
      const msg = await apiPost({ accion: 'guardarUsuario', usuarioId: $('uId').value.trim().toLowerCase(), nombre: $('uNom').value.trim(), email: $('uMail').value.trim(), rol: $('uRol').value, verInventario: rolTieneInv($('uRol').value) ? false : $('uInv').checked, activo: $('uAct').checked, clave: $('uClave').value || undefined });
      toast(msg, 'ok');
      vistaUsuarios();
    } catch (err) { toast(err.message, 'bad'); } finally { guardando(false); }
  };
}

function vistaCuenta() {
  const s = sesion();
  $('adm').innerHTML = `<div class="grid g2"><div class="card"><div class="card-h"><div class="t"><h3>👤 Mi sesión</h3><span class="sub">Vence a las ${new Date(s.vence).toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit', hour12: false })}.</span></div></div>
      <dl class="datos-u"><dt>Usuario</dt><dd>${esc(s.usuario)}</dd><dt>Nombre</dt><dd>${esc(s.nombre || '—')}</dd><dt>Rol</dt><dd>${esc(rolNombre(s.rol))}</dd><dt>Inventarios</dt><dd>${s.verInventario ? '📋 Autorizado' : '🚫 Sin autorización'}</dd></dl>
      <form class="form" id="formMail" autocomplete="off" style="margin:12px 0"><label class="f full">Correo para recibir avisos<input id="mMiMail" type="email" maxlength="80" placeholder="nombre@empresa.com" value="${esc(s.email || '')}"></label><div class="full acciones" style="margin-top:0"><button class="btn" type="submit">✉️ Guardar correo</button></div></form>
      <button class="btn dan" id="btnSalir2">🚪 Cerrar sesión</button></div>
    <div class="card"><div class="card-h"><div class="t"><h3>🔑 Cambiar clave</h3><span class="sub">Mínimo 6 caracteres.</span></div></div>
      <form class="form" id="formClave" autocomplete="off"><label class="f full">Clave actual<input id="cAct" type="password" required autocomplete="current-password"></label><label class="f">Nueva clave<input id="cNue" type="password" minlength="6" required autocomplete="new-password"></label><label class="f">Repetir nueva clave<input id="cRep" type="password" minlength="6" required autocomplete="new-password"></label>
      <div class="full acciones" style="margin-top:0"><button class="btn pri" type="submit">💾 Cambiar clave</button></div></form></div></div>`;
  $('btnSalir2').onclick = salir;
  $('formMail').onsubmit = async e => {
    e.preventDefault();
    guardando(true, 'Guardando correo…');
    try { toast(await apiPost({ accion: 'miEmail', email: $('mMiMail').value.trim() }), 'ok'); const ss = sesion(); ss.email = $('mMiMail').value.trim().toLowerCase(); LS.set('ic_ses', ss); }
    catch (err) { toast(err.message, 'bad'); } finally { guardando(false); }
  };
  $('formClave').onsubmit = async e => {
    e.preventDefault();
    if ($('cNue').value !== $('cRep').value) { $('cRep').classList.add('inv'); toast('Las claves nuevas no coinciden', 'bad'); return; }
    guardando(true, 'Cambiando clave…');
    try { toast(await apiPost({ accion: 'cambiarClave', actual: $('cAct').value, nueva: $('cNue').value }), 'ok'); $('formClave').reset(); }
    catch (err) { toast(err.message, 'bad'); } finally { guardando(false); }
  };
}

async function salir() {
  const s = sesion();
  LS.set('ic_ses', null);
  LS.set('ic_cache', null);
  pintarSesion();
  toast('Sesión cerrada', 'ok');
  if (s) { try { await apiPost({ accion: 'logout', token: s.token }); } catch (e) {} }
  if (ST.modelo) { ST.datos.tarimas.inventario = null; ST.datos.stretch.inventario = null; ST.modelo = construirModelo(ST.datos); }
  render();
  cargar(true);
}

function pintarSesion() {
  const s = sesion();
  const b = $('btnSesion');
  b.innerHTML = s ? `${ICO.usuario}<span>${esc((s.nombre || s.usuario).split(' ')[0])}</span>` : `${ICO.candado}<span>Ingresar</span>`;
  b.title = s ? `Sesión de ${s.nombre || s.usuario} · clic para ver tu cuenta` : 'Ingresar con usuario y clave';
  b.classList.toggle('pri', !s);
}

const PER_INF = [
  { id: 'rango', e: '📆', n: 'Rango' },
  { id: 'u30', e: '🗓️', n: 'Últimos 30 días' },
  { id: 'trim', e: '📊', n: 'Último trimestre' },
  { id: 'ytd', e: '📅', n: 'Año en curso' },
  { id: 'u365', e: '📆', n: 'Últimos 365 días' },
  { id: 'hist', e: '📚', n: 'Histórico' }
];
const ALCANCES = [{ id: 'general', e: ICO.fabrica, n: 'General' }].concat(ORDEN.map(id => ({ id, e: INSUMOS[id].ico, n: INSUMOS[id].nombre })));

function periodoInforme(id, pid) {
  const P = periodos(ST.modelo.fin, ST.modelo[id].inicio);
  const p = Object.assign({}, P[pid] || P.u30);
  if (pid === 'u30') { p.cmp = 'p30'; p.nombre = 'Últimos 30 días'; }
  if (pid === 'hist') p.nombre = 'Histórico';
  return { P, p };
}

function cabeceraInforme(titulo, p0, P) {
  const ses = sesion();
  const ahora = new Date();
  return `<header class="inf-cab"><img src="img/logo-cmp.png" alt=""><div><div class="inf-emp">Cerámica Marcos Paz · Planta Cevil</div><h2>${esc(titulo)}</h2><div class="inf-sub">Control de insumos críticos</div></div>
    <dl><dt>Período</dt><dd>${esc(p0.nombre)}: ${fFecha(p0.a)} al ${fFecha(p0.b)}</dd><dt>${p0.cmpTxt ? 'Períodos' : 'Comparado con'}</dt><dd>${p0.cmpTxt ? esc(p0.cmpTxt) : p0.cmp ? esc(P[p0.cmp].nombre) + ' (' + fFecha(P[p0.cmp].a) + ' al ' + fFecha(P[p0.cmp].b) + ')' : '—'}</dd><dt>Emitido</dt><dd>${ahora.toLocaleDateString('es-AR')} ${ahora.toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit', hour12: false })}</dd><dt>Emitido por</dt><dd>${esc(ses ? ses.nombre || ses.usuario : '—')}</dd></dl></header>`;
}

function glosarioInforme(claves) {
  const l = GLOSARIO.filter(g => claves.indexOf(g[0]) >= 0);
  return `<div class="inf-glos-wrap"><h3 class="inf-h">Abreviaturas y criterios</h3><dl class="inf-glos">${l.map(g => `<dt>${esc(g[0])}</dt><dd>${esc(g[1])}</dd>`).join('')}</dl></div>`;
}

const LBL2K = { 'consumo diario': 'lDia', 'por día operativo': 'lDiaOp', 'consumo total': 'cons', 'ingresos netos': 'ing', 'stock promedio': 'stockProm', 'días bajo ss': 'diasSS', 'consumo / ingresos por semana': 'sem', 'descarte': 'descarte', 'inventario vs. sistema': 'difInv', 'stretch por pallet': 'grPallet', 'bobinas por día': 'bobDia', 'kg por bobina recibida': 'kgBob', 'despachos': 'despachos', 'unidades con consumo': 'unidades' };
function infKpi(l, v, sub, cls) { const kk = LBL2K[normCol(l)]; return `<div class="inf-kpi ${cls || ''}"${kk ? ` data-vk="k:${kk}"` : ''}><span>${l}</span><b>${v}</b><small>${sub || '&nbsp;'}</small></div>`; }

function graficoStockInf(cid, id, p) {
  const x = ST.modelo[id], ci = colorIns(id);
  const sr = x.serie.filter(r => r.f >= p.a && r.f <= p.b && r.stock !== null && r.stock !== undefined);
  grafico(cid, {
    type: 'line',
    plugins: [pluginPedidos(id, sr.map(r => r.f))],
    data: { labels: sr.map(r => fFecha(r.f).slice(0, 5) + (p.b.slice(0, 4) !== p.a.slice(0, 4) ? '/' + r.f.slice(2, 4) : '')), datasets: [
      { label: 'Stock', data: sr.map(r => r.stock), borderColor: ci, backgroundColor: alfa(ci, .18), fill: true, pointRadius: 0, borderWidth: 1.6 },
      { label: 'PP', data: sr.map(() => x.pp), borderColor: cv('--warn'), borderDash: [5, 3], pointRadius: 0, borderWidth: 1.2 },
      { label: 'SS', data: sr.map(() => x.ss), borderColor: cv('--bad'), borderDash: [2, 2], pointRadius: 0, borderWidth: 1.2 }
    ] },
    options: { animation: false, devicePixelRatio: 2, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { enabled: false } }, scales: { x: Object.assign(ejeX(), { ticks: { maxTicksLimit: 6, maxRotation: 0, font: { size: 8.5 } } }), y: Object.assign(ejeY(0), { ticks: { callback: v => fmt(v), font: { size: 8.5 } } }) } }
  });
}

function grPalletMeses() {
  const tar = {};
  ST.modelo.tarimas.serie.forEach(r => { tar[r.f] = r.cons; });
  const g = {};
  ST.modelo.stretch.serie.filter(r => r.f <= ST.modelo.fin && r.cons > 0 && tar[r.f] > 0).forEach(r => { const m = r.f.slice(0, 7); g[m] = g[m] || { kg: 0, p: 0, d: 0 }; g[m].kg += r.cons; g[m].p += tar[r.f]; g[m].d += 1; });
  return g;
}

function grPalletInf(p, pre) {
  const tar = {};
  ST.modelo.tarimas.serie.forEach(r => { tar[r.f] = r.cons; });
  const s = ST.modelo.stretch.serie.filter(r => r.f >= p.a && r.f <= p.b && r.cons > 0 && tar[r.f] > 0);
  const kg = sumar(s, 'cons'), pal = sumar(s.map(r => tar[r.f]));
  const gp = s.map(r => 1000 * r.cons / tar[r.f]).sort((a, b) => a - b);
  const prom = pal ? 1000 * kg / pal : null;
  const med = gp.length ? gp[Math.floor((gp.length - 1) / 2)] : null;
  const sd = gp.length > 1 ? Math.sqrt(sumar(gp.map(v => (v - sumar(gp) / gp.length) ** 2)) / (gp.length - 1)) : null;
  const g = grPalletMeses();
  const ms = Object.keys(g).sort().slice(-12);
  const tabla = ms.length ? `<div class="tw"><table><thead><tr><th>Mes</th><th class="n">Stretch [kg]</th><th class="n">Pallets</th><th class="n">g/pallet</th><th class="n">Var. vs. mes ant.</th></tr></thead><tbody>${ms.map((m, i) => { const v = 1000 * g[m].kg / g[m].p, ant = i ? 1000 * g[ms[i - 1]].kg / g[ms[i - 1]].p : null; return `<tr><td>${fMes(m)}</td><td class="n">${fmt(g[m].kg, 1)}</td><td class="n">${fmt(g[m].p)}</td><td class="n"><b>${fmt(v)}</b></td><td class="n">${ant ? pct(100 * (v - ant) / ant) : '—'}</td></tr>`; }).join('')}</tbody></table></div>` : '<div class="empty">Sin días con consumo de stretch y pallets producidos</div>';
  return `<div class="inf-sec"><h3 class="inf-h">6 · Consumo de stretch por pallet</h3>
    <div class="inf-kpis">${infKpi('Promedio del período', fmt(prom) + ' g/pallet', `${fmt(kg, 1)} kg ÷ ${fmt(pal)} pallets`)}${infKpi('Mediana diaria', fmt(med) + ' g', `${fmt(gp.length)} días con datos`)}${infKpi('Dispersión diaria (σ)', fmt(sd) + ' g', 'variación entre días')}${infKpi('Rango diario', gp.length ? `${fmt(gp[0])} – ${fmt(gp[gp.length - 1])} g` : '—', 'mínimo – máximo')}</div>
    <div class="inf-2"><div><h4>g/pallet por mes · últimos 12 meses</h4><div class="inf-chart medio"><canvas id="${pre}-gp"></canvas></div></div><div>${tabla}</div></div>
    <p class="nota">Se consideran solo los días con consumo de stretch y pallets (tarimas) producidos. g/pallet = kg de stretch × 1000 ÷ pallets.</p></div>`;
}

function graficoGrPalletInf(cid, p) {
  const g = grPalletMeses(), ms = Object.keys(g).sort().slice(-12), ci = colorIns('stretch');
  grafico(cid, {
    type: 'bar',
    data: { labels: ms.map(fMes), datasets: [{ data: ms.map(m => 1000 * g[m].kg / g[m].p), borderRadius: 3, backgroundColor: ms.map(m => (m >= p.a.slice(0, 7) && m <= p.b.slice(0, 7)) ? ci : alfa(ci, .3)) }] },
    options: { animation: false, devicePixelRatio: 2, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { enabled: false } }, scales: { x: Object.assign(ejeX(), { ticks: { maxTicksLimit: 12, maxRotation: 0, font: { size: 8.5 } } }), y: Object.assign(ejeY(0), { beginAtZero: false, ticks: { font: { size: 8.5 } } }) } }
  });
}

function graficoMensualInf(cid, id, p) {
  const ci = colorIns(id), men = mensual(id).slice(-24);
  grafico(cid, {
    type: 'bar',
    data: { labels: men.map(r => fMes(r.mes)), datasets: [{ data: men.map(r => r.v), borderRadius: 3, backgroundColor: men.map(r => (r.mes >= p.a.slice(0, 7) && r.mes <= p.b.slice(0, 7)) ? ci : alfa(ci, .3)) }] },
    options: { animation: false, devicePixelRatio: 2, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { enabled: false } }, scales: { x: Object.assign(ejeX(), { ticks: { maxTicksLimit: 8, maxRotation: 0, font: { size: 8.5 } } }), y: Object.assign(ejeY(0), { ticks: { callback: v => fmt(v), font: { size: 8.5 } } }) } }
  });
}

function informeGeneral(pid, pre) {
  const M = ST.modelo;
  const base = periodoInforme('gasoil', pid);
  const p0 = base.p;
  const filas = ORDEN.map(id => {
    const { P, p } = periodoInforme(id, pid);
    const k = kpis(id, p), kc = p.cmp ? kpis(id, P[p.cmp]) : null;
    return { id, k, d: compara(k, kc) };
  });
  const tarjetas = ORDEN.map(id => {
    const x = M[id], I = INSUMOS[id];
    return `<div class="inf-est ${x.estado}" style="--c:var(--c-${id});--c2:var(--c-${id}-2)">${ilus(id, x.stock, x)}<div><div class="inf-nom">${I.ico} ${I.nombre}</div><div class="inf-stock">${fmt(x.stock)} <small>${I.u}</small></div><div class="inf-cob">⏳ ${fmt(x.cobertura, 1)} días · <span class="est-tag tag">${ESTADO[x.estado]}</span></div><div class="inf-pp">PP ${fmt(x.pp)} · SS ${fmt(x.ss)} ${I.u}</div></div></div>`;
  }).join('');
  const tabla = `<table class="inf-tabla"><thead><tr><th>Insumo</th><th class="n">Consumo/día</th><th class="n">Var.</th><th class="n">Consumo total</th><th class="n">Ingresos</th><th class="n">Stock prom.</th><th class="n">Cobertura prom.</th><th class="n">Días bajo SS</th></tr></thead><tbody>${filas.map(f => { const I = INSUMOS[f.id]; return `<tr><td>${I.ico} ${I.nombre}</td><td class="n"><b>${fmt(f.k.lDia, I.dec)}</b> ${I.u}</td><td class="n"><span class="${dClase(f.d)}">${delta(f.d)}</span></td><td class="n">${fmt(f.k.cons)} ${I.u}</td><td class="n">${fmt(f.k.ingTotal)} ${I.u}</td><td class="n">${fmt(f.k.stockProm)} ${I.u}</td><td class="n">${fmt(f.k.coberturaProm, 1)} d</td><td class="n">${fmt(f.k.diasBajoSS)}</td></tr>`; }).join('')}</tbody></table>`;
  const vi = verInventario();
  const claves = id => {
    const k = filas.find(f => f.id === id).k, I = INSUMOS[id];
    const sem = semanal(id, 12);
    const l = [['Consumo diario', fmt(k.lDia, I.dec) + ' ' + I.u], ['Consumo por semana', fmt(sem.cons, I.dec) + ' ' + I.u], ['Ingresos por semana', fmt(sem.ing, I.dec) + ' ' + I.u], ['Día pico', fmt(k.pico) + ' (' + (k.fechaPico ? fFecha(k.fechaPico).slice(0, 5) : '—') + ')']];
    if (id === 'tarimas') { l.push(['Descarte', pct(k.descartePct)]); if (vi) l.push(['Inventario vs. sistema', pct(k.difInv)]); }
    if (id === 'stretch') { l.push(['Stretch por pallet', fmt(k.grPallet) + ' g']); if (vi) l.push(['Inventario vs. sistema', pct(k.difInv)]); }
    if (id === 'gasoil') l.push(['Despachos', fmt(k.despachos)], ['3 unidades principales', pct(k.top3) + ' del consumo']);
    return l.map(x => `<div><span>${x[0]}</span><b>${x[1]}</b></div>`).join('');
  };
  const bloques = ORDEN.map(id => `<div class="inf-bloque" style="--c:var(--c-${id})"><h4>${INSUMOS[id].ico} ${INSUMOS[id].nombre}</h4><div class="inf-claves">${claves(id)}</div><div class="inf-chart"><canvas id="${pre}-st-${id}"></canvas></div></div>`).join('');
  const al = alertas();
  const html = `<article class="informe">${cabeceraInforme('Informe general de insumos críticos', p0, base.P)}
      <h3 class="inf-h">1 · Estado actual del stock</h3><div class="inf-estado">${tarjetas}</div>
      <h3 class="inf-h">2 · Indicadores del período</h3>${tabla}
      <h3 class="inf-h">3 · Alertas y acciones</h3><ul class="inf-alertas">${al.map(a => `<li class="${a[0]}"><span>${a[1]}</span>${esc(a[2])}</li>`).join('')}</ul>
      <h3 class="inf-h">4 · Evolución del stock por insumo</h3><div class="inf-bloques">${bloques}</div>
      <div class="inf-sec"><h3 class="inf-h">5 · Gasoil por departamento</h3><div class="inf-gas"><div>${tablaDeptosGasoil(p0, base.P)}</div><div class="inf-chart alto"><canvas id="${pre}-dep"></canvas></div></div></div>
      <div class="inf-sec"><h3 class="inf-h">6 · Unidades de mayor consumo de gasoil</h3>${tablaUnidadesGasoil(p0, base.P, { top: 3 })}</div>
      ${glosarioInforme(['SS', 'PP', 'Cobertura', 'Consumo medio', 'u', 'kg', 'L', 'L/día', 'L/h', 'km/L', 'Part.', 'Var.', 'Comp.'])}
      <footer class="inf-pie">Fuente: planillas «Stock Insumos Criticos CEVIL» y «Combustible CMP». Consumo diario = consumo ÷ días calendario. Datos al ${fFecha(M.fin)}.</footer></article>`;
  return { html, dibujar: () => { ORDEN.forEach(id => graficoStockInf(`${pre}-st-${id}`, id, periodoInforme(id, pid).p)); graficoDeptosMes(`${pre}-dep`, false); } };
}

function informeInsumo(id, pid, pre) {
  const M = ST.modelo, x = M[id], I = INSUMOS[id], u = I.u, dec = I.dec;
  const { P, p } = periodoInforme(id, pid);
  const k = kpis(id, p);
  const kc = p.cmp ? kpis(id, P[p.cmp]) : null, kc2 = p.cmp2 ? kpis(id, P[p.cmp2]) : null;
  const d1 = compara(k, kc), d2 = compara(k, kc2);
  const vi = verInventario();
  const ult = (x.movs || []).filter(m => (m.tipo === 'Ingreso' && m.cant > 0) || m.tipo === 'Carga cisterna').slice(-1)[0];
  const ctrl = ultimoControl(x);
  const varTxt = [d1 !== null ? `<span class="${dClase(d1)}">${delta(d1)}</span> vs. ${esc(P[p.cmp].nombre)}` : '', d2 !== null ? `<span class="${dClase(d2)}">${delta(d2)}</span> vs. ${esc(P[p.cmp2].nombre)}` : ''].filter(Boolean).join(' · ');
  const ks = [
    infKpi(`Consumo diario [${u}/día]`, fmt(k.lDia, dec), varTxt || 'Consumo ÷ días calendario'),
    infKpi(`Por día operativo [${u}/día]`, fmt(k.lDiaOp, dec), `${fmt(k.diasConsumo)} días con consumo`),
    infKpi(`Consumo total [${u}]`, fmt(k.cons), `Pico ${fmt(k.pico, dec)}${k.fechaPico ? ' (' + fFecha(k.fechaPico).slice(0, 5) + ')' : ''}`),
    infKpi(`Ingresos netos [${u}]`, fmt(k.ingTotal), `${fmt(k.entregas)} entregas${k.ingDevuelto ? ' · ' + fmt(k.ingDevuelto, dec) + ' devuelto' : ''}`),
    infKpi(`Stock promedio [${u}]`, fmt(k.stockProm), `Cobertura promedio ${fmt(k.coberturaProm, 1)} días · mín. ${fmt(k.stockMin)}`),
    infKpi('Días bajo SS', fmt(k.diasBajoSS), `de ${fmt(k.diasConStock)} días`, k.diasBajoSS > 0 ? 'bad' : '')
  ];
  const sem = semanal(id, 12);
  ks.splice(4, 0, infKpi(`Consumo / ingresos por semana [${u}]`, `${fmt(sem.cons, dec)} / ${fmt(sem.ing, dec)}`, sem.dias < 84 ? `últimos ${sem.dias} días` : 'últimas 12 semanas'));
  if (id === 'tarimas') { ks.push(infKpi('Descarte [u]', fmt(k.descarte), pct(k.descartePct) + ' de las usadas')); if (vi) ks.push(infKpi('Inventario vs. sistema', pct(k.difInv), `${fmt(k.inventarios)} inventarios`)); }
  if (id === 'stretch') { ks.push(infKpi('Stretch por pallet', fmt(k.grPallet) + ' g', 'Kg ÷ tarimas consumidas'), infKpi('Bobinas por día', fmt(k.bobDia, 1), ''), infKpi('Kg por bobina recibida', fmt(k.kgBobina, 1), '')); if (vi) ks.push(infKpi('Inventario vs. sistema', pct(k.difInv), `${fmt(k.inventarios)} inventarios`)); }
  if (id === 'gasoil') ks.push(infKpi('Despachos', fmt(k.despachos), `${fmt(k.lDespacho, 1)} L por despacho`), infKpi('Unidades con consumo', fmt(k.unidades), `las 3 que más cargaron: ${pct(k.top3)} del total`));
  let esp = '';
  if (id === 'tarimas') {
    esp = `<div class="inf-sec"><h3 class="inf-h">5 · Ingresos por proveedor</h3>${tablaProveedores(movsPeriodo(x, p).filter(m => m.tipo === 'Ingreso' || m.tipo === 'Devolución'), 'u', 0)}</div>`;
    if (vi) esp += tablaInventarioInf(x, p, 'u');
  } else if (id === 'stretch') {
    esp = `<div class="inf-sec"><h3 class="inf-h">5 · Ingresos por proveedor</h3>${tablaProveedores(movsPeriodo(x, p).filter(m => m.tipo !== 'Envío'), 'kg', 1, true)}</div>` + grPalletInf(p, pre);
    if (vi) esp += tablaInventarioInf(x, p, 'bobinas');
  } else if (id === 'gasoil') {
    esp = `<div class="inf-sec"><h3 class="inf-h">5 · Consumo por departamento</h3><div class="inf-gas"><div>${tablaDeptosGasoil(p, P)}</div><div class="inf-chart alto"><canvas id="${pre}-dep"></canvas></div></div></div>
      <h3 class="inf-h">6 · Consumo diario promedio por unidad</h3>${tablaUnidadesGasoil(p, P, { top: 99 })}`;
  } else {
    esp = `<div class="inf-sec"><h3 class="inf-h">5 · Ingresos</h3>${tablaProveedores(movsPeriodo(x, p), 'bolsas', 0)}</div>`;
  }
  const claves = ['SS', 'PP', 'Cobertura', 'Consumo medio', 'CV', 'Día operativo', '2025* · 2026*', 'T1 a T4 (trimestres)', 'Var.', 'Comp.', 'Part.', u === 'u' ? 'u' : u === 'kg' ? 'kg' : u === 'L' ? 'L' : ''];
  if (id === 'stretch') claves.push('bob.');
  if (id === 'gasoil') claves.push('L/día', 'L/h', 'km/L', 'Reserva', 'Cintelink');
  const html = `<article class="informe">${cabeceraInforme('Informe de ' + I.nombre.toLowerCase(), p, P)}
      <h3 class="inf-h">1 · Estado actual</h3>
      <div class="inf-est-1 ${x.estado}" style="--c:var(--c-${id});--c2:var(--c-${id}-2)">${ilus(id, x.stock, x)}
        <div><div class="inf-nom">${I.ico} ${I.nombre} · ${I.desc}</div><div class="inf-stock">${fmt(x.stock)} <small>${u}</small>${id === 'stretch' && x.ultimo ? ` <small>(≈ ${fmt(x.ultimo.stockBob)} bobinas)</small>` : ''}</div><div class="inf-cob">⏳ ${fmt(x.cobertura, 1)} días de cobertura · <span class="est-tag tag">${ESTADO[x.estado]}</span></div></div>
        <dl><dt>Consumo medio</dt><dd>${fmt(x.medio, dec)} ${u}/día</dd><dt>Punto de pedido (${x.diasPP} d)</dt><dd>${fmt(x.pp)} ${u}</dd><dt>Stock de seguridad (${x.diasSS} d)</dt><dd>${fmt(x.ss)} ${u}</dd><dt>Último ingreso</dt><dd>${ult ? fFecha(ult.f) + ' · ' + fmt(ult.neto !== undefined ? ult.neto : ult.cant) + ' ' + u + (ult.devuelto ? ' (recibido ' + fmt(ult.cant) + ', devuelto ' + fmt(ult.devuelto) + ')' : '') : '—'}</dd><dt>Último control</dt><dd>${ctrl ? fFecha(ctrl.f) : '—'}</dd></dl></div>
      <h3 class="inf-h">2 · Indicadores del período</h3><div class="inf-kpis">${ks.join('')}</div>
      <div class="inf-sec"><h3 class="inf-h">3 · Stock y consumo</h3><div class="inf-2"><div><h4>Evolución del stock [${u}]</h4><div class="inf-chart medio"><canvas id="${pre}-st"></canvas></div></div><div><h4>Consumo diario por mes [${u}/día]</h4><div class="inf-chart medio"><canvas id="${pre}-men"></canvas></div></div></div></div>
      <h3 class="inf-h">4 · Comparativa de períodos</h3>${tablaComparativa(id)}
      ${esp}
      ${glosarioInforme(claves)}
      <footer class="inf-pie">Fuente: ${id === 'gasoil' ? 'planilla «Combustible CMP» (DetalleCevil, Control_Diaro, Cargas_y_Ajustes)' : 'planilla «Stock Insumos Criticos CEVIL»'}. Datos al ${fFecha(M.fin)}.</footer></article>`;
  return { html, dibujar: () => { graficoStockInf(`${pre}-st`, id, p); graficoMensualInf(`${pre}-men`, id, p); if (id === 'gasoil') graficoDeptosMes(`${pre}-dep`, false); if (id === 'stretch') graficoGrPalletInf(`${pre}-gp`, p); } };
}

function tablaInventarioInf(x, p, u) {
  const inv = x.inventario.filter(r => r.f >= p.a && r.f <= p.b && r.sis).slice(-10);
  if (!inv.length) return '';
  return `<div class="inf-sec"><h3 class="inf-h">Inventario físico contra sistema [${u}] · uso interno</h3><table><thead><tr><th>Fecha</th><th class="n">Físico</th><th class="n">Sistema</th><th class="n">Diferencia</th></tr></thead><tbody>${inv.map(r => { const d = 100 * (r.sis - r.fis) / r.sis; return `<tr><td>${fFecha(r.f)}</td><td class="n">${fmt(r.fis)}</td><td class="n">${fmt(r.sis)}</td><td class="n"><span class="${Math.abs(d) > 5 ? 'up' : 'dn'}">${pct(d)}</span></td></tr>`; }).join('')}</tbody></table></div>`;
}

const GRAN = [{ id: 'semana', n: 'Semanas', max: 13 }, { id: 'mes', n: 'Meses', max: 13 }, { id: 'trim', n: 'Trimestres', max: 12 }, { id: 'sem', n: 'Semestres', max: 10 }];

function lunes(iso) { return isoDn(dn(iso) - ((new Date(iso + 'T12:00:00Z').getUTCDay() + 6) % 7)); }

function semIso(iso) {
  const d = new Date(lunes(iso) + 'T12:00:00Z');
  d.setUTCDate(d.getUTCDate() + 3);
  const y = d.getUTCFullYear();
  return { y, w: 1 + Math.floor((dn(d.toISOString().slice(0, 10)) - dn(lunes(y + '-01-04'))) / 7) };
}

function idPeriodo(g, iso) {
  const y = iso.slice(0, 4), m = +iso.slice(5, 7);
  if (g === 'semana') return lunes(iso);
  if (g === 'mes') return iso.slice(0, 7);
  if (g === 'trim') return y + '-T' + (Math.floor((m - 1) / 3) + 1);
  return y + '-S' + (m <= 6 ? 1 : 2);
}

function rangoPeriodo(g, id) {
  if (g === 'semana') { const s = semIso(id); return { id, a: id, b: isoDn(dn(id) + 6), nombre: `Sem ${s.w} · ${fFecha(id).slice(0, 5)}`, largo: `Semana ${s.w} (${fFecha(id).slice(0, 5)} al ${fFecha(isoDn(dn(id) + 6)).slice(0, 5)}/${id.slice(2, 4)})` }; }
  const y = +id.slice(0, 4);
  if (g === 'mes') { const m = +id.slice(5, 7); return { id, a: id + '-01', b: isoDn(Date.UTC(y, m, 1) / 864e5 - 1), nombre: fMes(id), largo: MESES[m - 1] + ' ' + y }; }
  const n = +id.slice(-1), k = g === 'trim' ? 3 : 6;
  return { id, a: isoDn(Date.UTC(y, (n - 1) * k, 1) / 864e5), b: isoDn(Date.UTC(y, n * k, 1) / 864e5 - 1), nombre: (g === 'trim' ? 'T' + n : 'S' + n) + ' ' + y, largo: (g === 'trim' ? n + 'º trimestre ' : (n === 1 ? '1er' : '2do') + ' semestre ') + y };
}

function sigPeriodo(g, id) { return idPeriodo(g, isoDn(dn(rangoPeriodo(g, id).b) + 1)); }
function antPeriodo(g, id) { return idPeriodo(g, isoDn(dn(rangoPeriodo(g, id).a) - 1)); }
function anioAntPeriodo(g, id) { return g === 'semana' ? lunes(isoDn(dn(id) - 364)) : (+id.slice(0, 4) - 1) + id.slice(4); }

function listaPeriodos(g) {
  const M = ST.modelo;
  const ini = ORDEN.map(i => M[i].inicio).filter(Boolean).sort()[0] || M.fin;
  const out = [];
  let id = idPeriodo(g, ini);
  const ult = idPeriodo(g, M.fin);
  for (let i = 0; i < 600 && id <= ult; i++) { out.push(id); id = sigPeriodo(g, id); }
  return out;
}

function cfgCmp() {
  const c = Object.assign({ g: 'mes', desde: '', hasta: '', extra: [] }, LS.get('ic_cmp', {}));
  if (!GRAN.find(x => x.id === c.g)) c.g = 'mes';
  const lista = listaPeriodos(c.g);
  const def = { semana: 8, mes: 6, trim: 4, sem: 4 }[c.g];
  if (lista.indexOf(c.hasta) < 0) c.hasta = lista[lista.length - 1];
  if (lista.indexOf(c.desde) < 0 || c.desde > c.hasta) c.desde = lista[Math.max(lista.indexOf(c.hasta) - def + 1, 0)];
  c.extra = (c.extra || []).filter(x => lista.indexOf(x) >= 0);
  return { c, lista };
}

function periodosElegidos(c, lista) {
  const max = GRAN.find(x => x.id === c.g).max;
  const ids = Array.from(new Set(lista.filter(x => x >= c.desde && x <= c.hasta).concat(c.extra))).sort();
  return { ids: ids.slice(-max), cortados: Math.max(ids.length - max, 0) };
}

function kpisCmp(id, r) {
  const M = ST.modelo, x = M[id];
  const b = r.b > M.fin ? M.fin : r.b;
  if (r.a > M.fin || b < x.inicio) return null;
  const k = kpis(id, { a: r.a, b });
  if (k.sinDatos) return null;
  const st = x.serie.filter(s => s.f >= r.a && s.f <= b && s.stock !== null && s.stock !== undefined);
  k.stockFin = st.length ? st[st.length - 1].stock : null;
  k.parcial = r.b > M.fin || r.a < x.inicio;
  k.bReal = b;
  return k;
}

function controlCmpHtml(c, lista) {
  const op = (sel) => lista.slice().reverse().map(id => `<option value="${id}" ${id === sel ? 'selected' : ''}>${esc(rangoPeriodo(c.g, id).largo)}</option>`).join('');
  const { ids, cortados } = periodosElegidos(c, lista);
  return `<div class="card no-print cmp-ctrl">
    <div class="cmp-fila"><div class="seg" id="segGran">${GRAN.map(x => `<button data-g="${x.id}" class="${x.id === c.g ? 'on' : ''}">${x.n}</button>`).join('')}</div>
      <label class="f">Desde<select id="cmpDesde">${op(c.desde)}</select></label>
      <label class="f">Hasta<select id="cmpHasta">${op(c.hasta)}</select></label>
      <label class="f">Agregar un período suelto<select id="cmpExtra"><option value="">Elegir…</option>${op('')}</select></label>
      <button class="btn" id="cmpAnioAnt" type="button" title="Agrega los mismos períodos del año anterior">＋ Mismo período del año anterior</button></div>
    <div class="cmp-chips">${ids.map(id => `<span class="chip-per ${c.extra.indexOf(id) >= 0 && !(id >= c.desde && id <= c.hasta) ? 'suelto' : ''}">${esc(rangoPeriodo(c.g, id).nombre)}${c.extra.indexOf(id) >= 0 ? ` <button type="button" data-qx="${id}" aria-label="Quitar">✕</button>` : ''}</span>`).join('')}${c.extra.length ? '<button class="btn sm" id="cmpLimpiar" type="button">Quitar sueltos</button>' : ''}</div>
    ${cortados ? `<p class="nota">Se muestran los últimos ${ids.length} períodos (máximo para que entre en A4); quedaron ${cortados} afuera.</p>` : ''}</div>`;
}

function ligarCmp(c) {
  const guardar = () => { LS.set('ic_cmp', c); vistaInforme(); };
  $('segGran').querySelectorAll('button').forEach(b => { b.onclick = () => { c.g = b.dataset.g; c.desde = ''; c.hasta = ''; c.extra = []; guardar(); }; });
  requestAnimationFrame(() => moverPill($('segGran')));
  $('cmpDesde').onchange = ev => { c.desde = ev.target.value; if (c.desde > c.hasta) c.hasta = c.desde; guardar(); };
  $('cmpHasta').onchange = ev => { c.hasta = ev.target.value; if (c.desde > c.hasta) c.desde = c.hasta; guardar(); };
  $('cmpExtra').onchange = ev => { if (ev.target.value && c.extra.indexOf(ev.target.value) < 0) c.extra.push(ev.target.value); guardar(); };
  $('cmpAnioAnt').onclick = () => { const l = listaPeriodos(c.g); listaPeriodos(c.g).filter(x => x >= c.desde && x <= c.hasta).forEach(x => { const y = anioAntPeriodo(c.g, x); if (l.indexOf(y) >= 0 && c.extra.indexOf(y) < 0) c.extra.push(y); }); guardar(); };
  document.querySelectorAll('[data-qx]').forEach(b => { b.onclick = () => { c.extra = c.extra.filter(x => x !== b.dataset.qx); guardar(); }; });
  if ($('cmpLimpiar')) $('cmpLimpiar').onclick = () => { c.extra = []; guardar(); };
}

function informeComparativo(scope, pre) {
  const M = ST.modelo;
  const { c, lista } = cfgCmp();
  const { ids } = periodosElegidos(c, lista);
  const R = ids.map(id => rangoPeriodo(c.g, id));
  const insL = scope === 'general' ? ORDEN : [scope];
  const gN = { semana: 'semanal', mes: 'mensual', trim: 'trimestral', sem: 'semestral' }[c.g];
  const K = {};
  insL.forEach(id => { K[id] = R.map(r => kpisCmp(id, r)); });
  const vr = (a, b) => (a === null || a === undefined || !b) ? null : 100 * (a - b) / b;
  const consecutivo = i => i > 0 && antPeriodo(c.g, ids[i]) === ids[i - 1];
  const encab = R.map((r, i) => `<th class="n">${esc(r.nombre)}${insL.some(id => K[id][i] && K[id][i].parcial) ? '<sup>p</sup>' : ''}</th>`).join('');
  const resumen = `<table class="inf-tabla cmp-tab"><thead><tr><th>Consumo diario</th>${encab}</tr></thead><tbody>${insL.map(id => { const I = INSUMOS[id]; return `<tr><td>${I.ico} ${I.nombre} <small>[${I.u}/día]</small></td>${K[id].map((k, i) => { if (!k) return '<td class="n">—</td>'; const ant = i ? K[id][i - 1] : null; const d = ant ? vr(k.lDia, ant.lDia) : null; return `<td class="n"><b>${fmt(k.lDia, I.dec)}</b>${d !== null ? `<br><small class="${dClase(d)}">${delta(d)}</small>` : ''}</td>`; }).join('')}</tr>`; }).join('')}</tbody></table>`;
  const filasDe = id => {
    const I = INSUMOS[id], u = I.u, dec = I.dec;
    const f = [
      ['Días con datos', 'diasDatos', 0], [`Consumo total [${u}]`, 'cons', 0, true], [`Consumo diario [${u}/día]`, 'lDia', dec, true], [`Por día operativo [${u}/día]`, 'lDiaOp', dec],
      ['Días con consumo', 'diasConsumo', 0], [`Día pico [${u}]`, 'pico', 0], [`${id === 'gasoil' ? 'Cargas de cisterna' : 'Ingresos netos'} [${u}]`, 'ingTotal', 0, true], ['Entregas', 'entregas', 0],
      [`Stock promedio [${u}]`, 'stockProm', 0, true], [`Stock al cierre [${u}]`, 'stockFin', 0], ['Cobertura promedio [días]', 'coberturaProm', 1], ['Días bajo SS', 'diasBajoSS', 0]
    ];
    if (id === 'tarimas') f.push(['Descarte [u]', 'descarte', 0], ['Descarte [%]', 'descartePct', 1]);
    if (id === 'stretch') f.push(['Stretch por pallet [g]', 'grPallet', 0, true]);
    if (id === 'gasoil') f.push(['Despachos', 'despachos', 0], ['Litros por despacho', 'lDespacho', 1]);
    return f;
  };
  const tablaIns = id => `<table class="inf-tabla cmp-tab"><thead><tr><th>Indicador</th>${encab}<th class="n">Var. últ. / 1º</th></tr></thead><tbody>${filasDe(id).map(([n, key, dec, conVar]) => { const v = K[id].map(k => (k ? k[key] : null)); const comp = v.filter((x, i) => x !== null && x !== undefined && K[id][i] && !K[id][i].parcial); const pri = comp[0], ul = comp[comp.length - 1]; const tot = conVar && key !== 'cons' && key !== 'ingTotal' ? vr(ul, pri) : (conVar ? null : null); return `<tr><td>${n}</td>${v.map((x, i) => { const d = conVar && i && consecutivo(i) && key !== 'cons' && key !== 'ingTotal' ? vr(x, v[i - 1]) : null; return `<td class="n">${fmt(x, dec)}${d !== null ? `<br><small class="${dClase(d)}">${delta(d)}</small>` : ''}</td>`; }).join('')}<td class="n">${tot !== null ? `<span class="${dClase(tot)}">${delta(tot)}</span>` : ''}</td></tr>`; }).join('')}</tbody></table>`;
  const bloques = insL.map((id, n) => `<div class="inf-sec"><h3 class="inf-h">${n + 2} · ${INSUMOS[id].ico} ${INSUMOS[id].nombre}</h3><div class="inf-chart medio"><canvas id="${pre}-cmp-${id}"></canvas></div>${tablaIns(id)}</div>`).join('');
  const parc = R.some((r, i) => insL.some(id => K[id][i] && K[id][i].parcial));
  const hayHueco = ids.some((x, i) => i && !consecutivo(i));
  const p0 = { nombre: 'Comparativo ' + gN, a: R.length ? R[0].a : M.fin, b: R.length ? (R[R.length - 1].b > M.fin ? M.fin : R[R.length - 1].b) : M.fin, cmpTxt: R.length + ' períodos: ' + R.map(r => r.nombre).join(', ') };
  const html = `<article class="informe">${cabeceraInforme('Informe comparativo ' + gN + (scope === 'general' ? ' de insumos críticos' : ' de ' + INSUMOS[scope].nombre.toLowerCase()), p0, {})}
    ${R.length ? `<h3 class="inf-h">1 · Consumo diario por período</h3>${resumen}${bloques}` : '<div class="empty">Elegí al menos un período</div>'}
    <div class="inf-sec"><p class="nota">Consumo diario = consumo ÷ días con datos del período, por eso se puede comparar entre períodos de distinta duración. Debajo de cada valor, variación contra la columna anterior${hayHueco ? ' (solo cuando son períodos consecutivos)' : ''}. «Var. últ. / 1º»: último período contra el primero. Los totales (consumo e ingresos) no se comparan en % porque dependen de la cantidad de días.${parc ? ' <sup>p</sup> Período parcial: todavía en curso o con datos desde una fecha posterior a su inicio.' : ''}</p></div>
    ${glosarioInforme(['SS', 'Cobertura', 'Día operativo', 'Var.', 'u', 'kg', 'L'])}
    <footer class="inf-pie">Fuente: planillas «Stock Insumos Criticos CEVIL» y «Combustible CMP». Datos al ${fFecha(M.fin)}.</footer></article>`;
  const dibujar = () => insL.forEach(id => {
    const ci = colorIns(id), I = INSUMOS[id];
    grafico(`${pre}-cmp-${id}`, {
      type: 'bar',
      data: { labels: R.map(r => r.nombre), datasets: [
        { label: `Consumo diario [${I.u}/día]`, data: K[id].map(k => (k ? k.lDia : null)), backgroundColor: K[id].map(k => (k && k.parcial ? alfa(ci, .4) : ci)), borderRadius: 3, yAxisID: 'y' },
        { label: `Ingresos diarios [${I.u}/día]`, data: K[id].map(k => (k && k.diasDatos ? k.ingTotal / k.diasDatos : null)), backgroundColor: alfa(cv('--muted'), .35), borderRadius: 3, yAxisID: 'y' }
      ] },
      options: { animation: false, devicePixelRatio: 2, maintainAspectRatio: false, plugins: { legend: { display: true, position: 'bottom', labels: { boxWidth: 10, font: { size: 8.5 } } }, tooltip: { callbacks: { label: t => t.dataset.label + ': ' + fmt(t.raw, I.dec) } } }, scales: { x: Object.assign(ejeX(), { ticks: { maxRotation: 0, autoSkip: false, font: { size: 8.5 } } }), y: Object.assign(ejeY(0), { ticks: { callback: v => fmt(v), font: { size: 8.5 } } }) } }
    });
  });
  return { html, dibujar };
}

function construirInforme(scope, pid, pre, tipo) {
  const r = tipo === 'cmp' ? informeComparativo(scope, pre) : scope === 'general' ? informeGeneral(pid, pre) : informeInsumo(scope, pid, pre);
  r.html = `<div data-vkscope="${scope}">${r.html}</div>`;
  return r;
}

function imprimir(scope, pid, tipo) {
  if (!ST.modelo) return;
  const cont = $('print');
  Object.keys(ST.charts).filter(k => k.startsWith('pr-')).forEach(destruir);
  const r = construirInforme(scope, pid, 'pr', tipo);
  cont.innerHTML = r.html;
  ST.cvEl = cont.querySelector('.informe');
  r.dibujar();
  ST.cvEl = null;
  document.body.classList.add('imprimiendo');
  guardando(true, 'Preparando el informe…');
  setTimeout(() => { guardando(false); window.print(); }, 450);
}

function finImpresion() {
  document.body.classList.remove('imprimiendo');
  Object.keys(ST.charts).filter(k => k.startsWith('pr-')).forEach(destruir);
  $('print').innerHTML = '';
}

function vistaInforme() {
  if (!ALCANCES.find(x => x.id === ST.infScope)) ST.infScope = 'general';
  if (!PER_INF.find(x => x.id === ST.perInf)) ST.perInf = 'rango';
  const tipo = ST.infTipo === 'cmp' ? 'cmp' : 'per';
  const cc = tipo === 'cmp' ? cfgCmp() : null;
  const r = construirInforme(ST.infScope, ST.perInf, 'pv', tipo);
  app().innerHTML = `<section class="vista">
    <div class="hero no-print"><div><div class="eyebrow">Reportes para producción</div><h1>Informes <span>imprimibles</span></h1><p class="sub">${tipo === 'cmp' ? 'Compará semanas, meses, trimestres o semestres entre sí; la vista previa es lo que sale impreso en A4.' : 'Elegí el alcance y el período; la vista previa es lo que sale impreso en A4.'}</p></div>
      <div class="hero-acc">${btnGlosario()}<button class="btn pri" id="btnImprimir">🖨️ Imprimir o guardar PDF</button></div></div>
    <div class="inf-ctrl no-print"><div class="seg" id="segTipo"><button data-t="per" class="${tipo === 'per' ? 'on' : ''}"><span>📄</span>De un período</button><button data-t="cmp" class="${tipo === 'cmp' ? 'on' : ''}"><span>📊</span>Comparativo</button></div>
      <div class="seg" id="segScope">${ALCANCES.map(x => `<button data-s="${x.id}" class="${x.id === ST.infScope ? 'on' : ''}"><span>${x.e}</span>${x.n}</button>`).join('')}</div>
      ${tipo === 'per' ? `<div class="seg" id="segInf">${PER_INF.map(x => `<button data-per="${x.id}" class="${x.id === ST.perInf ? 'on' : ''}"><span>${x.e}</span>${x.n}</button>`).join('')}</div>` : ''}</div>
    ${tipo === 'cmp' ? controlCmpHtml(cc.c, cc.lista) : (ST.perInf === 'rango' ? controlRangoHtml() : '')}
    <div id="inf">${r.html}</div></section>`;
  $('segTipo').querySelectorAll('button').forEach(b => { b.onclick = () => { ST.infTipo = b.dataset.t; vistaInforme(); }; });
  $('segScope').querySelectorAll('button').forEach(b => { b.onclick = () => { ST.infScope = b.dataset.s; vistaInforme(); }; });
  if ($('segInf')) $('segInf').querySelectorAll('button').forEach(b => { b.onclick = () => { ST.perInf = b.dataset.per; vistaInforme(); }; });
  requestAnimationFrame(() => { moverPill($('segTipo')); moverPill($('segScope')); if ($('segInf')) moverPill($('segInf')); });
  $('btnImprimir').onclick = () => imprimir(ST.infScope, ST.perInf, tipo);
  if (tipo === 'cmp') ligarCmp(cc.c); else ligarRango(vistaInforme);
  ST.cvEl = $('inf').querySelector('.informe');
  r.dibujar();
  ST.cvEl = null;
}

function vistaSinDatos() {
  const c = conexion();
  if (CONF.SCRIPT_URL) {
    app().innerHTML = `<section class="vista login-wrap"><div class="card login"><span class="logo-tile"><img src="img/logo-cmp.png" alt=""></span><div class="eyebrow">Sin datos</div><h2>No se pudo leer la planilla</h2><p class="sub">Revisá la conexión a internet y volvé a intentar. Si persiste, avisale al administrador.</p><button class="btn pri" id="btnReint">${ICO.refrescar} Reintentar</button></div></section>`;
    $('btnReint').onclick = () => cargar(true);
    return;
  }
  app().innerHTML = `<section class="vista"><div class="hero"><div><div class="eyebrow">Primer uso</div><h1>Conectar con la <span>planilla</span></h1><p class="sub">Pegá la URL /exec de la aplicación web de Apps Script.</p></div></div>
    <div class="card"><form class="form" id="formCx0"><label class="f w2">URL /exec<input id="cUrl0" type="url" value="${esc(c.url || '')}" required></label><label class="f">Clave<input id="cKey0" type="password" value="${esc(c.key || '')}"></label><div class="full acciones" style="margin-top:0"><button class="btn pri" type="submit">🔌 Conectar</button></div></form></div></section>`;
  $('formCx0').onsubmit = async e => { e.preventDefault(); LS.set('ic_url', $('cUrl0').value.trim()); LS.set('ic_key', $('cKey0').value.trim()); await cargar(true); };
}

function vistaRestringida(v) {
  app().innerHTML = `<section class="vista login-wrap"><div class="card login">
    <span class="logo-tile"><img src="img/logo-cmp.png" alt=""></span>
    <div class="eyebrow">Acceso con usuario</div><h2>${ICO.candado} ${{ informe: 'Informes', movimientos: 'Movimientos', inventario: 'Inventarios', control: 'Control físico' }[v] || 'Sección restringida'}</h2>
    <p class="sub">${sesion() ? 'Tu usuario no tiene permiso para esta sección. Pedíselo al administrador.' : 'Esta sección necesita un usuario con permiso. Ingresá para verla.'}</p>
    <a class="btn pri" href="#/admin">Ingresar</a></div></section>`;
}

function leerRuta() {
  const h = location.hash.replace(/^#\/?/, '') || 'resumen';
  const mN = h.match(/^novedad\/(.+)$/);
  if (mN) { ST.novPend = decodeURIComponent(mN[1]); ST.admSec = 'pedidos'; history.replaceState(null, '', '#/admin'); return 'admin'; }
  if (soloCarga() && h !== 'control' && h !== 'admin') { history.replaceState(null, '', '#/control'); return 'control'; }
  return VISTAS.find(v => v.id === h) ? h : 'resumen';
}

function render() {
  ST.vista = leerRuta();
  if (INSUMOS[ST.vista]) ST.insumo = ST.vista;
  pintarNav();
  destruirTodos();
  if (!ST.modelo) { if (!conexion().url) vistaSinDatos(); else esqueleto(); return; }
  const v = ST.vista;
  if (v === 'resumen') vistaResumen();
  else if (INSUMOS[v]) vistaInsumo(v);
  else if ((v === 'informe' && !verInformes()) || (v === 'movimientos' && !verMovimientos())) vistaRestringida(v);
  else if (v === 'informe') vistaInforme();
  else if (v === 'movimientos') vistaMovimientos();
  else if (v === 'inventario') { if (verInventario()) vistaInventario(); else vistaRestringida(v); }
  else if (v === 'control') { if (permiso('controlCarga') || verInventario()) vistaControlCarga(); else vistaRestringida(v); }
  else if (v === 'admin') vistaAdmin();
}

function ocultarSplash() {
  const s = $('splash');
  if (s && !s.classList.contains('fuera')) { s.classList.add('fuera'); clearInterval(ocultarSplash._t); }
}

async function cargar(forzar, fresco) {
  if (!forzar) {
    const cache = LS.get('ic_cache', null);
    if (cache) { aplicar(cache, true); ocultarSplash(); }
  }
  if (!conexion().url) { ocultarSplash(); estadoRed('off', 'Sin conexión'); render(); return; }
  loader(true);
  $('btnRefrescar').classList.add('girando');
  estadoRed('cache', 'Actualizando');
  try {
    const d = await apiGet(fresco);
    LS.set('ic_cache', d);
    aplicar(d, false);
  } catch (err) {
    estadoRed(ST.datos ? 'cache' : 'off', ST.datos ? 'Datos guardados' : 'Sin conexión');
    toast(err.message, 'bad');
    if (!ST.datos) render();
  } finally {
    loader(false);
    $('btnRefrescar').classList.remove('girando');
    ocultarSplash();
  }
}

function aplicar(d, desdeCache) {
  ST.datos = d;
  ST.modelo = construirModelo(d);
  const t = new Date(d.generado);
  const hh = t.toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit', hour12: false });
  estadoRed(desdeCache ? 'cache' : 'ok', (desdeCache ? 'Guardado ' : 'En línea · ') + hh);
  render();
}

function pintarCola(enviados) {
  const c = LS.get('ic_cola', []);
  let el = $('colaBadge');
  if (!el) { el = document.createElement('button'); el.id = 'colaBadge'; el.type = 'button'; el.className = 'cola-badge'; document.body.appendChild(el); el.onclick = verCola; }
  const err = c.filter(x => x.error).length;
  el.hidden = !c.length;
  el.innerHTML = `⏳ ${c.length} sin enviar${err ? ` · <b>${err} con error</b>` : ''}`;
  if (enviados) { toast(`${enviados} registro${enviados === 1 ? '' : 's'} guardado${enviados === 1 ? '' : 's'} sin señal ya ${enviados === 1 ? 'se envió' : 'se enviaron'}`, 'ok'); cargar(true); }
}

function verCola() {
  const c = LS.get('ic_cola', []);
  const nombreOp = id => { for (const k of Object.keys(OPS)) { const o = OPS[k].find(x => x.id === id); if (o) return INSUMOS[k].nombre + ' · ' + o.nombre; } return id === 'controlInv' ? 'Control físico' : id; };
  verTodos('⏳ Registros guardados sin señal', c.length ? `<div class="tw"><table><thead><tr><th>Guardado</th><th>Registro</th><th>Fecha</th><th class="n">Cantidad</th><th>Estado</th><th></th></tr></thead><tbody>${c.map(x => `<tr><td>${esc(x.ts.slice(0, 16).replace('T', ' '))}</td><td>${esc(nombreOp(x.payload.accion))}${x.payload.insumo ? ' · ' + esc(x.payload.insumo) : ''}</td><td>${esc(x.payload.fecha || '')} ${esc(x.payload.hora || '')}</td><td class="n">${esc(String(x.payload.cantidad || x.payload.kg || x.payload.valor || ''))}</td><td>${x.error ? `<span class="tag t-bad" title="${esc(x.error)}">error</span> <small>${esc(x.error)}</small>` : '<span class="tag t-warn">pendiente</span>'}</td><td class="n"><button class="btn sm dan" data-desc="${esc(x.cid)}" type="button">Descartar</button></td></tr>`).join('')}</tbody></table></div><div class="acciones"><button class="btn pri" id="colaEnviar" type="button">📤 Enviar ahora</button></div><p class="nota">Se envían solos al volver la conexión. Cada registro lleva un código único, así que reintentar no lo duplica.</p>` : '<div class="empty">No hay registros pendientes</div>');
  document.querySelectorAll('[data-desc]').forEach(b => { b.onclick = () => { if (!confirm('¿Descartar este registro? No se va a enviar.')) return; LS.set('ic_cola', LS.get('ic_cola', []).filter(x => x.cid !== b.dataset.desc)); pintarCola(); verCola(); }; });
  if ($('colaEnviar')) $('colaEnviar').onclick = async () => { LS.set('ic_cola', LS.get('ic_cola', []).map(x => Object.assign({}, x, { error: '' }))); const n = await enviarCola(); verCola(); if (!n && navigator.onLine === false) toast('Todavía no hay conexión', 'warn'); };
}

function init() {
  aplicarUiCss();
  window.onCola = pintarCola;
  pintarCola();
  window.addEventListener('online', () => enviarCola());
  setInterval(() => enviarCola(), 60000);
  setTimeout(() => enviarCola(), 4000);
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
  ST.per = LS.get('ic_per2', 'rango');
  $('btnTema').innerHTML = icoTema(); $('btnRefrescar').innerHTML = ICO.refrescar;
  $('btnTema').onclick = alternarTema;
  $('btnRefrescar').onclick = () => cargar(true, true);
  $('btnSesion').onclick = () => { if (sesion()) ST.admSec = 'cuenta'; location.hash = '#/admin'; if (ST.vista === 'admin') render(); };
  document.addEventListener('click', e => {
    if (document.body.classList.contains('modo-ayuda') && !e.target.closest('#btnModoAyuda, #pop, .top, .bottom-nav, dialog')) {
      const z = e.target.closest('[data-ak]');
      if (z) { e.preventDefault(); e.stopPropagation(); ST.akEl = z; ayudaEn(z); return; }
    }
    const a = e.target.closest('[data-ayuda]');
    if (a) { e.preventDefault(); e.stopPropagation(); if ($('pop').classList.contains('on') && ST.ayudaAct === a) { cerrarAyuda(); ST.ayudaAct = null; } else { ST.ayudaAct = a; abrirAyuda(a); } return; }
    const g = e.target.closest('[data-glosario]');
    if (g) { e.preventDefault(); abrirGlosario(); return; }
    const p = e.target.closest('[data-imprimir]');
    if (p) { e.preventDefault(); const sc = p.dataset.imprimir; imprimir(sc, sc === 'general' ? (ST.perInf || 'rango') : ST.per); return; }
    if (!e.target.closest('#pop')) cerrarAyuda();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { cerrarAyuda(); if (document.body.classList.contains('modo-ayuda')) alternarModoAyuda(false); } });
  const hoverFino = window.matchMedia && window.matchMedia('(hover: hover)').matches;
  let tCierre = null;
  document.addEventListener('mouseover', e => {
    if (!hoverFino) return;
    if (document.body.classList.contains('modo-ayuda')) {
      const z = e.target.closest('[data-ak]');
      if (z && z !== ST.akEl) { ST.akEl = z; ayudaEn(z); }
      return;
    }
    const b = e.target.closest('.ayuda-btn');
    if (b) { clearTimeout(tCierre); ST.ayudaAct = b; abrirAyuda(b); return; }
    if (e.target.closest('#pop')) { clearTimeout(tCierre); return; }
    if ($('pop').classList.contains('on') && ST.ayudaAct) { clearTimeout(tCierre); tCierre = setTimeout(() => { cerrarAyuda(); ST.ayudaAct = null; }, 350); }
  });
  $('btnModoAyuda').onclick = () => alternarModoAyuda();
  $('btnModoAyuda').innerHTML = ICO.ayuda + '<span>Ayuda</span>';
  $('detCerrar').onclick = () => $('dlgDetalle').close();
  $('dlgDetalle').addEventListener('click', e => { if (e.target === $('dlgDetalle')) $('dlgDetalle').close(); });
  window.addEventListener('scroll', () => { cerrarAyuda(); ST.akEl = null; document.querySelectorAll('.ak-on').forEach(x => x.classList.remove('ak-on')); }, { passive: true });
  $('glosCerrar').onclick = () => $('dlgGlosario').close();
  $('dlgGlosario').addEventListener('click', e => { if (e.target === $('dlgGlosario')) $('dlgGlosario').close(); });
  window.addEventListener('afterprint', finImpresion);
  window.onSesionVencida = () => { pintarSesion(); toast('La sesión venció: volvé a ingresar', 'warn'); };
  pintarSesion();
  setInterval(() => { if (!sesion() && $('btnSesion').querySelector('span') && $('btnSesion').querySelector('span').textContent !== 'Ingresar') { pintarSesion(); if (ST.vista === 'admin') render(); } }, 60000);
  let i = 0;
  ocultarSplash._t = setInterval(() => { $('splashTxt').textContent = FRASES[++i % FRASES.length]; }, 900);
  reloj();
  setInterval(reloj, 30000);
  window.addEventListener('hashchange', () => { render(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
  window.addEventListener('resize', () => { moverPill($('nav')); document.querySelectorAll('main .seg').forEach(moverPill); });
  if (window.matchMedia) window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { if (!document.documentElement.getAttribute('data-theme')) render(); });
  if (!location.hash) history.replaceState(null, '', '#/resumen');
  render();
  cargar(false);
}

document.addEventListener('DOMContentLoaded', init);
