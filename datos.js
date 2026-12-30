'use strict';

const CONF = Object.assign({ SCRIPT_URL: '', API_KEY: '', PLANTA: '' }, window.APP_CONFIG || {});

const LS = {
  get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};

const conexion = () => ({ url: CONF.SCRIPT_URL || LS.get('ic_url', ''), key: CONF.SCRIPT_URL ? CONF.API_KEY : (LS.get('ic_key', '') || CONF.API_KEY) });

const INSUMOS = {
  tarimas: { ico: '<svg class="ic ic-tarimas" viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="6.5" width="19" height="3" rx=".6"/><rect x="4" y="9.5" width="3" height="4.5"/><rect x="10.5" y="9.5" width="3" height="4.5"/><rect x="17" y="9.5" width="3" height="4.5"/><rect x="2.5" y="14" width="19" height="3" rx=".6"/></svg>', emoji: '🪵', desc: 'Pallets de madera', nombre: 'Tarimas', u: 'u', uLarga: 'tarimas', dec: 0, color: '#a0522d', medio: { metodo: 'mediana', dias: 120 }, defSS: 7, defPP: 21, necesidad: 'Tarimas' },
  stretch: { ico: '<svg class="ic ic-stretch" viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="7.5" cy="5.5" rx="3.2" ry="1.7"/><ellipse cx="7.5" cy="5.5" rx="1" ry=".5"/><path d="M4.3 5.5v12.5c0 .95 1.4 1.7 3.2 1.7s3.2-.75 3.2-1.7V5.5"/><path d="M10.7 8c3.2 0 6.3.5 9 1.5v8.3c-2.7-1-5.8-1.5-9-1.5"/></svg>', emoji: '🧻', desc: 'Film de embalaje', nombre: 'Stretch', u: 'kg', uLarga: 'kg', dec: 1, color: '#0270ba', medio: { metodo: 'mediana', dias: 120 }, defSS: 12, defPP: 25, necesidad: 'Stretch' },
  gasoil: { ico: '<svg class="ic ic-gasoil" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 20.5V5a1.5 1.5 0 0 1 1.5-1.5h6.5A1.5 1.5 0 0 1 14 5v15.5M3 20.5h12.5"/><rect x="6.5" y="6" width="5.5" height="4" rx=".6"/><path d="M14 9.5h1.5A1.5 1.5 0 0 1 17 11v5a1.25 1.25 0 0 0 2.5 0V8.5L17.5 6"/></svg>', emoji: '⛽', desc: 'Cisterna de planta', nombre: 'Gasoil', u: 'L', uLarga: 'litros', dec: 0, color: '#3d8b37', medio: { metodo: 'promedio', dias: 90 }, defSS: 3, defPP: 7, necesidad: 'Gasoil' },
  cal: { ico: '<svg class="ic ic-cal" viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 4.5c1.6.9 7.4.9 9 0l-1.2 3c2 1.7 3.2 4.6 3.2 7.6 0 3.1-2.9 4.4-6.5 4.4s-6.5-1.3-6.5-4.4c0-3 1.2-5.9 3.2-7.6z"/><path d="M8.6 7.5h6.8"/><path d="M9.5 13.5h5M10.5 16h3"/></svg>', emoji: '🪣', desc: 'Bolsas para molienda', nombre: 'Cal', u: 'bolsas', uLarga: 'bolsas', dec: 0, color: '#7a8592', medio: { metodo: 'promedio', dias: 21 }, defSS: 3, defPP: 7, necesidad: 'Cal' }
};
const ORDEN = ['tarimas', 'stretch', 'gasoil', 'cal'];
const PALETA = ['--s1', '--s3', '--s4', '--s8', '--s7', '--s2', '--s5', '--s6'];

const ST = { datos: null, modelo: null, vista: 'resumen', insumo: 'tarimas', per: 'hist', charts: {}, regIns: 'tarimas', regOp: null, movIns: 'tarimas' };

const nf = {};
function fmt(v, dec = 0) {
  if (v === null || v === undefined || !isFinite(v)) return '—';
  const k = 'd' + dec;
  if (!nf[k]) nf[k] = new Intl.NumberFormat('es-AR', { minimumFractionDigits: dec, maximumFractionDigits: dec });
  return nf[k].format(v);
}
const pct = v => (v === null || v === undefined || !isFinite(v)) ? '—' : fmt(v, 1) + ' %';
const delta = v => (v === null || v === undefined || !isFinite(v)) ? '—' : (v > 0 ? '+' : '') + fmt(v, 1) + ' %';
const dClase = v => (v === null || !isFinite(v)) ? '' : (v > 0 ? 'up' : 'dn');
const fFecha = s => s ? s.slice(8, 10) + '/' + s.slice(5, 7) + '/' + s.slice(0, 4) : '—';
const dn = s => Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10)) / 864e5;
const isoDn = d => new Date(d * 864e5).toISOString().slice(0, 10);
const sumar = (a, k) => a.reduce((s, r) => s + (Number(k ? r[k] : r) || 0), 0);
const mediana = a => { if (!a.length) return null; const s = a.slice().sort((x, y) => x - y), m = Math.floor(s.length / 2); return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const percentil = (a, p) => { if (!a.length) return null; const s = a.slice().sort((x, y) => x - y); return s[Math.min(s.length - 1, Math.floor(p * (s.length - 1)))]; };
const esc = s => String(s === null || s === undefined ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = id => document.getElementById(id);
const hoyLocal = () => { const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); };
const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const fMes = m => MESES[+m.slice(5, 7) - 1] + ' ' + m.slice(2, 4);

async function apiGet(fresco) {
  const { url, key } = conexion();
  if (!url) throw new Error('Configurá la URL de Apps Script en Administración → Conexión');
  const ses = sesion();
  const r = await fetch(url + (url.includes('?') ? '&' : '?') + 'key=' + encodeURIComponent(key || '') + (ses ? '&token=' + encodeURIComponent(ses.token) : '') + (fresco ? '&fresh=1' : '') + '&t=' + Date.now());
  const j = await r.json();
  if (!j.ok) throw new Error(j.error || 'Error al leer los datos');
  if (j.usuarios) { LS.set('ic_usrs', j.usuarios); ST.usrsFrescos = true; }
  if (j.roles) LS.set('ic_roles', j.roles);
  if (j.feriados) LS.set('ic_feriados', j.feriados);
  if (j.agendaControl) LS.set('ic_agenda', j.agendaControl);
  if (j.ui) { LS.set('ic_ui', j.ui); aplicarUi(); }
  if (ses) {
    if (!j.perfil) { LS.set('ic_ses', null); if (window.onSesionVencida) window.onSesionVencida(); }
    else LS.set('ic_ses', Object.assign({}, ses, j.perfil));
  }
  return j.data;
}

function sesion() {
  const s = LS.get('ic_ses', null);
  return s && s.token && s.vence > Date.now() ? s : null;
}
const ROL_TXT = { admin: 'Administrador', operador: 'Operador', compras: 'Responsable de Compras', supervisor: 'Supervisor', resp_insumos: 'Responsable de Insumos' };
const PERM_DEF = { operador: { registrar: true, informes: true, movimientos: true }, compras: { inventario: true, pedidos: true, informes: true, movimientos: true }, supervisor: { informes: true, movimientos: true, avisar: true }, resp_insumos: { controlCarga: true } };
const PERM_TXT = { registrar: ['Registrar movimientos', 'Cargar ingresos, envíos, consumos, descartes, controles 6:00 y gasoil'], inventario: ['Inventarios y controles', 'Ver y cargar controles físicos y su comparación con el sistema'], controlCarga: ['Solo cargar control físico', 'Cargar conteos físicos sin ver stock, gráficos ni comparaciones'], pedidos: ['Pedidos Finnegans', 'Registrar el día y el número de pedido cargado en Finnegans y marcarlo como recibido'], informes: ['Informes', 'Ver, imprimir y descargar informes'], movimientos: ['Movimientos', 'Ver el listado de movimientos'], avisar: ['Avisos al administrador', 'Enviar observaciones o problemas que solo ve el administrador'] };
const rolesLista = () => LS.get('ic_roles', null) || [{ id: 'admin', nombre: 'Administrador', fijo: true, permisos: {} }].concat(Object.keys(PERM_DEF).map(k => ({ id: k, nombre: ROL_TXT[k], permisos: PERM_DEF[k] })));
const rolNombre = id => { const r = rolesLista().find(x => x.id === id); return r ? r.nombre : (ROL_TXT[id] || id); };
const permiso = k => { const s = sesion(); if (!s) return false; if (s.rol === 'admin') return true; const p = s.permisos || PERM_DEF[s.rol] || {}; return !!p[k]; };
const esAdmin = () => { const s = sesion(); return !!(s && s.rol === 'admin'); };
const puedeRegistrar = () => permiso('registrar');
const verInventario = () => { const s = sesion(); return !!(s && (permiso('inventario') || s.verInventario)); };
const verInformes = () => permiso('informes');
const verMovimientos = () => permiso('movimientos');
const verReportes = () => verInformes() || verMovimientos();
const soloCarga = () => { const s = sesion(); return !!(s && s.rol !== 'admin' && permiso('controlCarga') && !verInventario() && !verReportes() && !puedeRegistrar() && !permiso('pedidos')); };
const puedeAvisar = () => { const s = sesion(); return !!(s && s.rol !== 'admin' && permiso('avisar')); };

const uiCfg = () => LS.get('ic_ui', null) || { ocultos: [] };
const oculto = (vk, ins) => { const o = uiCfg().ocultos; return o.indexOf((ins || ST.vkIns || '*') + ':' + vk) >= 0 || o.indexOf('*:' + vk) >= 0; };
function aplicarUi() { if (typeof aplicarUiCss === 'function' && typeof document !== 'undefined' && document.head) aplicarUiCss(); }

const ACC_OFFLINE = () => new Set(['controlInv'].concat(Object.values(OPS).flat().map(o => o.id).filter(i => i !== 'inventario')));

function encolar(payload) {
  const c = LS.get('ic_cola', []);
  const s = sesion();
  c.push({ cid: payload.cid, payload, ts: new Date().toISOString(), usuario: s ? s.usuario : '', error: '' });
  LS.set('ic_cola', c);
  if (window.onCola) window.onCola();
  return 'Sin señal: el registro quedó guardado en este dispositivo y se envía solo cuando vuelva la conexión';
}

async function apiPost(payload, directo) {
  const { url, key } = conexion();
  if (!url) throw new Error('Configurá la URL de Apps Script en Administración › Conexión');
  const ses = sesion();
  const offOk = !directo && ACC_OFFLINE().has(payload.accion);
  if (offOk && !payload.cid) payload = Object.assign({ cid: Date.now().toString(36) + Math.random().toString(36).slice(2, 10) }, payload);
  if (offOk && typeof navigator !== 'undefined' && navigator.onLine === false) return encolar(payload);
  let r;
  try { r = await fetch(url, { method: 'POST', body: JSON.stringify(Object.assign({ key, token: ses ? ses.token : null }, payload)) }); }
  catch (e) { if (offOk) return encolar(payload); const er = new Error('Sin conexión con el servidor'); er.red = true; throw er; }
  const j = await r.json();
  if (!j.ok) {
    if (/Sesión vencida|Sesión .*requerida/i.test(j.error || '')) { LS.set('ic_ses', null); if (window.onSesionVencida) window.onSesionVencida(); }
    throw new Error(j.error || 'No se pudo guardar');
  }
  return j.msg !== undefined ? j.msg : j;
}

let enviandoCola = false;
async function enviarCola() {
  if (enviandoCola || (typeof navigator !== 'undefined' && navigator.onLine === false)) return 0;
  const c = LS.get('ic_cola', []);
  if (!c.length || !sesion()) return 0;
  enviandoCola = true;
  let ok = 0;
  try {
    for (const it of c.slice()) {
      try {
        await apiPost(it.payload, true);
        ok++;
        LS.set('ic_cola', LS.get('ic_cola', []).filter(x => x.cid !== it.cid));
      } catch (e) {
        if (e.red) break;
        LS.set('ic_cola', LS.get('ic_cola', []).map(x => (x.cid === it.cid ? Object.assign({}, x, { error: e.message }) : x)));
      }
    }
  } finally { enviandoCola = false; }
  if (window.onCola) window.onCola(ok);
  return ok;
}

function construirModelo(D) {
  const M = {};
  const hoy = D.hoy;
  const fin = isoDn(dn(hoy) - 1);
  M.hoy = hoy;
  M.conInventario = !!(D.tarimas.inventario || D.stretch.inventario);
  M.fin = fin;

  M.tarimas = {
    serie: D.tarimas.diario.map(r => ({ f: r[0], ini: r[1], ing: r[2] || 0, env: r[3] || 0, cons: r[4] || 0, desc: r[5] || 0, sist: r[6], ctrl: r[7], consT1: r[8], aj: r[9], stock: r[10] })),
    movs: D.tarimas.movs.map(r => ({ hoja: 'movTarimas', fila: r[0], f: r[1], cant: r[2], prov: r[3], remito: r[4], obs: r[5], tipo: r[3] === 'Envío' ? 'Envío' : (r[2] < 0 ? 'Devolución' : 'Ingreso') })),
    descarte: D.tarimas.descarte.map(r => ({ hoja: 'descarteTarimas', fila: r[0], f: r[1], cant: r[2], prov: r[3], obs: r[4], tipo: 'Descarte' })),
    inventario: (D.tarimas.inventario || []).map(r => ({ f: r[0], fis: r[1], sis: r[2] }))
  };

  M.stretch = {
    serie: D.stretch.diario.map(r => ({ f: r[0], ini: r[1], ing: r[2] || 0, ingBob: r[3] || 0, env: r[4] || 0, envBob: r[5] || 0, cons: r[6] || 0, consBob: r[7] || 0, sist: r[8], ctrl: r[9], consT1: r[10], aj: r[11], stock: r[12], stockBob: r[13], consCargado: r[6] !== null })),
    movs: D.stretch.movs.map(r => ({ hoja: 'movStretch', fila: r[0], f: r[1], cant: r[2], bob: r[3], prov: r[4], remito: r[5], obs: r[6], tipo: r[4] === 'Envío' ? 'Envío' : (r[2] < 0 ? 'Devolución' : 'Ingreso') })),
    inventario: (D.stretch.inventario || []).map(r => ({ f: r[0], fis: r[1], sis: r[2] }))
  };

  M.cal = {
    serie: D.cal.diario.map(r => ({ f: r[0], ini: r[1], ing: r[2] || 0, env: 0, cons: r[3] || 0, sist: r[4], ctrl: r[5], consT1: r[6], aj: r[7], stock: r[8] })),
    movs: D.cal.movs.map(r => ({ hoja: 'movCal', fila: r[0], f: r[1], cant: r[2], prov: r.length > 4 ? r[3] : '', obs: r.length > 4 ? r[4] : r[3], tipo: r[2] < 0 ? 'Devolución' : 'Ingreso' }))
  };

  const ultDep = {};
  D.gasoil.tx.forEach(t => { ultDep[t[2]] = t[3]; });
  const nomU = u => (u === '#' ? 'Sin identificar (#)' : u);
  const nomD = d => (d === 'Maquinas cargadoras' ? 'Máquinas cargadoras' : (!d || /^RECUPERADO/i.test(d) ? 'Otros' : d));
  const tx = D.gasoil.tx.map(t => ({ f: t[0], hora: t[1], u: nomU(t[2]), d: nomD(ultDep[t[2]]), l: t[4], op: t[5] || '(sin operador)', odo: t[6] }));
  const porDia = {};
  tx.forEach(t => { porDia[t.f] = (porDia[t.f] || 0) + t.l; });
  const cd = {};
  D.gasoil.diario.forEach(r => { cd[r[0]] = r; });
  const fechas = tx.map(t => t.f).concat(Object.keys(cd)).sort();
  const serieG = [];
  if (fechas.length) {
    for (let d = dn(fechas[0]); d <= dn(hoy); d++) {
      const f = isoDn(d), r = cd[f];
      serieG.push({ f, cons: porDia[f] || 0, ing: r ? (r[2] || 0) : 0, env: 0, sonda: r ? r[3] : null, stock: r ? r[6] : null, stockTot: r ? r[5] : null, aj: r && r[3] !== null && r[4] !== null ? r[3] - r[4] - (r[2] || 0) : null, ctrl: r ? r[3] : null });
    }
  }
  M.gasoil = {
    serie: serieG,
    tx,
    movs: D.gasoil.movs.map(r => ({ hoja: 'cargasAjustes', fila: r[0], f: r[1], hora: r[2], tipo: r[3] === 'Carga Gasoil' ? 'Carga cisterna' : (r[3] === 'Medición Sonda' ? 'Medición sonda' : r[3]), valor: r[4], cant: r[3] === 'Carga Gasoil' ? r[4] : r[5], litros: r[5], prov: '', obs: r[6] }))
  };

  ORDEN.forEach(id => {
    const ins = M[id];
    ins.inicio = ins.serie.length ? ins.serie[0].f : hoy;
    const conStock = ins.serie.filter(r => r.stock !== null && r.stock !== undefined);
    ins.ultimo = conStock.length ? conStock[conStock.length - 1] : null;
    ins.medio = consumoMedio(id, ins, hoy);
    const nec = (D.necesidades || []).find(n => n.insumo.toLowerCase() === INSUMOS[id].necesidad.toLowerCase());
    ins.diasSS = nec && nec.diasSS ? nec.diasSS : INSUMOS[id].defSS;
    ins.diasPP = nec && nec.diasPP ? nec.diasPP : INSUMOS[id].defPP;
    ins.paramGuardado = !!(nec && nec.diasSS && nec.diasPP);
    ins.stockMax = nec && nec.stockMax ? nec.stockMax : null;
    const uopc = unidadesPedido(id);
    const ud = uopc.find(o => o.id === (nec && nec.unidadPedido)) || uopc.find(o => o.def) || uopc[0];
    ins.lote = { unidad: ud.id, multiplo: nec && nec.multiplo ? nec.multiplo : ud.mult };
    ins.baseConsumo = nec && nec.baseConsumo === 'plan' ? 'plan' : 'historico';
    ins.politica = { tipo: nec && nec.tipoPedido === 'fijo' ? 'fijo' : 'max', fija: nec && nec.cantFija ? nec.cantFija : null };
    if (id !== 'gasoil') ingresosNetos(ins.movs);
    ins.est = { ltN: nec && nec.ltNormal ? nec.ltNormal : null, ltMax: nec && nec.ltMax ? nec.ltMax : null, nivel: nec && nec.nivelServicio ? nec.nivelServicio : 95, ciclo: nec && nec.ciclo ? nec.ciclo : 7, guardado: !!(nec && nec.ltNormal && nec.ltMax) };
    ins.sigma = sigmaConsumo(id, ins, hoy);
    ins.ss = ins.medio !== null ? Math.ceil(ins.diasSS * ins.medio) : null;
    ins.pp = ins.medio !== null ? Math.ceil(ins.diasPP * ins.medio) : null;
    ins.stock = ins.ultimo ? ins.ultimo.stock : null;
    ins.cobertura = ins.stock !== null && ins.medio ? ins.stock / ins.medio : null;
    ins.estado = ins.stock === null || ins.ss === null ? 'na' : (ins.stock < ins.ss ? 'bad' : (ins.stock < ins.pp ? 'warn' : 'ok'));
  });
  M.plan = planProduccion(D, M);
  ORDEN.forEach(id => {
    const x = M[id];
    x.medioHist = x.medio;
    x.medioPlan = M.plan.ok && id !== 'gasoil' ? medioPlan(M.plan, id, M.hoy, 30) : null;
    if (x.baseConsumo === 'plan' && x.medioPlan) {
      x.medio = x.medioPlan;
      x.ss = Math.ceil(x.diasSS * x.medio);
      x.pp = Math.ceil(x.diasPP * x.medio);
      x.cobertura = x.stock !== null && x.medio ? x.stock / x.medio : null;
      x.estado = x.stock === null || x.ss === null ? 'na' : (x.stock < x.ss ? 'bad' : (x.stock < x.pp ? 'warn' : 'ok'));
    }
  });
  ['tarimas', 'stretch', 'cal'].forEach(id => {
    M[id].controlesInv = (D.controlesInv || []).filter(r => r[1] === id && r[14] !== 'Anulado').map(r => ({ id: r[0], f: r[2], hora: r[3], fis: r[4], unidad: r[5], sistSnap: r[6], metodo: r[7], consTurno: r[8], ingInc: r[9] !== false, resp: r[10], obs: r[11], usuario: r[12], registrado: r[13] }));
  });
  const recs = (D.recepciones || []).filter(r => r[10] !== 'Anulado').map(r => ({ id: r[0], pedidoId: r[1], numero: r[2], insumo: r[3], f: r[4], cant: r[5], hoja: r[6], fila: r[7], usuario: r[8], registrado: r[9] }));
  ORDEN.forEach(id => {
    M[id].recepciones = recs.filter(r => r.insumo === id);
    M[id].pedidos = (D.pedidos || []).filter(r => r[1] === id).map(r => {
      const p = { id: r[0], f: r[2], numero: r[3], cant: r[4], unidad: r[5], prov: r[6], obs: r[7], estado: r[8] || 'Pendiente', usuario: r[9], registrado: r[10], fEstado: r[11], periodo: r[12] || '', entrega: r[13] || '', cantBase: r[14] !== undefined && r[14] !== null && r[14] !== '' ? r[14] : null };
      if (p.cantBase === null && p.cant) { const o = unidadesPedido(id).find(u => u.n === p.unidad || u.id === p.unidad); p.cantBase = p.cant * (o ? o.f : 1); }
      p.recs = M[id].recepciones.filter(x => x.pedidoId === p.id).sort((a, b) => (a.f < b.f ? -1 : 1));
      p.novedades = (D.novedades || []).filter(n => n[1] === p.id).map(n => ({ id: n[0], ts: n[4], usuario: n[5], nombre: n[6], texto: n[7], entrega: n[8] })).sort((a, b) => (a.ts < b.ts ? 1 : -1));
      p.recibido = sumar(p.recs, 'cant');
      p.saldo = p.cantBase ? Math.max(p.cantBase - p.recibido, 0) : null;
      p.primera = p.recs.length ? p.recs[0].f : null;
      p.ultima = p.recs.length ? p.recs[p.recs.length - 1].f : null;
      p.ltPrimera = p.primera ? dn(p.primera) - dn(p.f) : null;
      p.ltTotal = p.ultima && (p.estado === 'Recibido' || (p.cantBase && p.recibido >= p.cantBase)) ? dn(p.ultima) - dn(p.f) : null;
      p.abierto = p.estado === 'Pendiente' || p.estado === 'Parcial';
      return p;
    });
    const asig = {};
    M[id].recepciones.forEach(r => { const k = r.hoja + ':' + r.fila; asig[k] = (asig[k] || 0) + (r.cant || 0); });
    (M[id].movs || []).forEach(m => { m.asig = asig[m.hoja + ':' + m.fila] || 0; m.libre = m.cant > 0 ? Math.max(Math.round((m.cant - m.asig) * 1000) / 1000, 0) : 0; });
  });
  return M;
}

function repartoIngreso(pedidos, saldo, m, pedidoId, repartir) {
  const pi = pedidos.find(p => p.id === pedidoId);
  let resto = m.libre !== undefined ? m.libre : m.cant;
  const partes = [];
  if (!pi || !(resto > 0)) return { partes, resto };
  const kp = claveProvCli(m.prov);
  const tope = isoDn(dn(m.f) + 3);
  const sig = repartir ? pedidos.filter(p => p !== pi && p.ins === pi.ins && p.abierto && (saldo[p.id] > 0) && p.f <= tope && (!kp || !p.prov || claveProvCli(p.prov) === kp)).sort((a, b) => (a.f < b.f ? -1 : a.f > b.f ? 1 : Number(a.numero) - Number(b.numero))) : [];
  [pi].concat(sig).forEach(p => {
    if (resto <= 0) return;
    const q = Math.round(Math.min(resto, saldo[p.id]) * 1000) / 1000;
    if (!(q > 0)) return;
    partes.push({ p, q, completa: saldo[p.id] - q <= 0 });
    saldo[p.id] -= q;
    resto = Math.round((resto - q) * 1000) / 1000;
  });
  return { partes, resto };
}

function saldosPedidos(pedidos) {
  const s = {};
  pedidos.forEach(p => { s[p.id] = p.saldo === null ? Infinity : p.saldo; });
  return s;
}

function claveProvCli(s) {
  return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
}

function consumoMedio(id, ins, hoy) {
  const cfg = INSUMOS[id].medio;
  const desde = isoDn(dn(hoy) - cfg.dias);
  const s = ins.serie.filter(r => r.f > desde && r.f < hoy);
  if (!s.length) return null;
  if (cfg.metodo === 'promedio') return sumar(s, 'cons') / s.length;
  return mediana(s.map(r => r.cons).filter(v => v > 0));
}

const RG_OPC = [{ id: '7', n: '7 días' }, { id: '14', n: '14 días' }, { id: '30', n: '30 días' }, { id: '90', n: '90 días' }, { id: 'mes', n: 'Mes en curso' }, { id: 'todo', n: 'Todo' }];
let RANGO = (() => { const r = LS.get('ic_rango', null); return r && r.modo ? r : { modo: '7' }; })();
function rangoGuardar(r) { RANGO = r; LS.set('ic_rango', r); }

function rangoCalc(fin, inicio) {
  const r = RANGO;
  let a, b = fin, nombre;
  if (r.modo === 'custom' && /^\d{4}-\d{2}-\d{2}$/.test(r.a || '') && /^\d{4}-\d{2}-\d{2}$/.test(r.b || '')) {
    a = r.a; b = r.b > fin ? fin : r.b; if (a > b) a = b; nombre = 'Rango personalizado';
  } else if (r.modo === 'mes') { a = fin.slice(0, 8) + '01'; nombre = 'Mes en curso'; }
  else if (r.modo === 'todo') { a = inicio; nombre = 'Todo el historial'; }
  else { const n = Math.max(+r.modo || 7, 1); a = isoDn(dn(fin) - (n - 1)); nombre = 'Últimos ' + n + ' días'; }
  return { a, b, nombre };
}

function unidadesPedido(id) {
  const kb = (ST.datos && ST.datos.params && ST.datos.params.kgPorBobina) || 15;
  return {
    tarimas: [{ id: 'u', n: 'unidades', f: 1, mult: 10, def: true }],
    stretch: [{ id: 'kg', n: 'kg', f: 1, mult: 1 }, { id: 'bob', n: 'bobinas', f: kb, mult: 1 }, { id: 'pallet', n: 'pallets (69 bobinas)', f: 69 * kb, mult: 1, def: true }],
    gasoil: [{ id: 'L', n: 'litros', f: 1, mult: 5000, def: true }],
    cal: [{ id: 'bolsas', n: 'bolsas', f: 1, mult: 1 }, { id: 'pallet', n: 'pallets (75 bolsas)', f: 75, mult: 1, def: true }]
  }[id];
}

function redondearPedido(id, cant, unidad, multiplo) {
  if (cant === null || cant === undefined || !(cant > 0)) return { base: 0, q: 0, txt: '0' };
  const o = unidadesPedido(id).find(x => x.id === unidad) || unidadesPedido(id)[0];
  const m = multiplo > 0 ? multiplo : 1;
  const q = Math.ceil(cant / o.f / m - 1e-9) * m;
  return { base: q * o.f, q, o, txt: fmt(q, q % 1 ? 1 : 0) + ' ' + o.n };
}

function ingresosNetos(movs) {
  const ing = movs.filter(m => m.tipo === 'Ingreso' && m.cant > 0).sort((a, b) => (a.f < b.f ? -1 : a.f > b.f ? 1 : 0));
  ing.forEach(m => { m.neto = m.cant; m.devuelto = 0; });
  movs.filter(m => m.tipo === 'Devolución').sort((a, b) => (a.f < b.f ? -1 : 1)).forEach(dv => {
    let resto = -dv.cant;
    const previos = ing.filter(m => m.f <= dv.f);
    const mismos = previos.filter(m => dv.prov && m.prov === dv.prov);
    const orden = (mismos.length ? mismos : previos).slice().reverse();
    for (let i = 0; i < orden.length && resto > 0; i++) { const q = Math.min(orden[i].neto, resto); orden[i].neto -= q; orden[i].devuelto += q; resto -= q; }
    dv.sinAsignar = resto;
  });
  return ing;
}

function ingresoNetoPeriodo(ins, a, b) {
  const l = (ins.movs || []).filter(m => m.tipo === 'Ingreso' && m.cant > 0 && m.f >= a && m.f <= b);
  return { neto: sumar(l.map(m => m.neto !== undefined ? m.neto : m.cant)), bruto: sumar(l, 'cant'), entregas: l.length, devuelto: sumar(l.map(m => m.devuelto || 0)) };
}

function factorUnidad(id, unidad) {
  const o = unidadesPedido(id).find(x => x.id === unidad);
  return o ? o.f : 1;
}

function cantidadPedido(id, ins, pp, maxN, stock, tipo, fija, unidad, multiplo) {
  if (stock === null || stock === undefined || pp === null || pp === undefined) return null;
  const base = tipo === 'fijo' ? (fija > 0 ? fija : 0) : Math.max(0, (maxN || 0) - stock);
  const r = redondearPedido(id, base, unidad, multiplo);
  r.exacto = base;
  r.bajoPP = stock <= pp;
  return r;
}

function normCdf(x) {
  const t = 1 / (1 + 0.2316419 * Math.abs(x));
  const y = 1 - 0.3989422804014327 * Math.exp(-x * x / 2) * t * (0.319381530 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
  return x >= 0 ? y : 1 - y;
}

function proyeccion(stock, medio, sigma, horizonte, nivel) {
  if (stock === null || stock === undefined || !(medio > 0)) return null;
  const z = zNormal((nivel || 95) / 100) || 1.645;
  const s = sigma || 0;
  const x = (-z * s + Math.sqrt(z * z * s * s + 4 * medio * Math.max(stock, 0))) / (2 * medio);
  const h = horizonte > 0 ? horizonte : 7;
  const pq = s > 0 ? 1 - normCdf((stock - medio * h) / (s * Math.sqrt(h))) : (stock < medio * h ? 1 : 0);
  return { diasEsperados: stock / medio, diasPesimista: x * x, horizonte: h, stockFin: stock - medio * h, probQuiebre: 100 * pq, z };
}

const diaSem = iso => ((dn(iso) % 7) + 11) % 7;

function proximaCompra(desde, feriados) {
  const fer = new Set(feriados || []);
  let d = dn(desde) + 1, vioFinde = false;
  for (let i = 0; i < 30; i++, d++) {
    const iso = isoDn(d), w = diaSem(iso);
    if (w === 0 || w === 6) { vioFinde = true; continue; }
    if (fer.has(iso)) continue;
    if (vioFinde) return iso;
  }
  return isoDn(dn(desde) + 7);
}

function perfilSemanal(ins, fin, semanas) {
  const desde = isoDn(dn(fin) - 7 * (semanas || 12) + 1);
  const v = ins.serie.filter(r => r.f >= desde && r.f <= fin && r.cons !== null && r.cons !== undefined);
  const todos = v.map(r => r.cons);
  const mG = todos.length ? sumar(todos) / todos.length : 0;
  const vG = todos.length > 1 ? sumar(todos.map(x => (x - mG) * (x - mG))) / (todos.length - 1) : 0;
  const p = [];
  for (let w = 0; w < 7; w++) {
    const l = v.filter(r => diaSem(r.f) === w).map(r => r.cons);
    if (l.length >= 3) { const m = sumar(l) / l.length; p.push({ m, v: sumar(l.map(x => (x - m) * (x - m))) / (l.length - 1), n: l.length }); }
    else p.push({ m: mG, v: vG, n: l.length });
  }
  return p;
}

function proyeccionFinde(ins, fin, hoy, feriados, nivel) {
  if (ins.stock === null || ins.stock === undefined || ins.pp === null || ins.pp === undefined) return null;
  const reabre = proximaCompra(hoy, feriados);
  const perfil = perfilSemanal(ins, fin, 12);
  const z = zNormal((nivel || 95) / 100) || 1.645;
  const margen = ins.stock - ins.pp;
  let mu = 0, va = 0, fechaEsp = null, fechaPes = null;
  const dias = [];
  for (let d = dn(fin) + 1; d < dn(reabre); d++) {
    const iso = isoDn(d), q = perfil[diaSem(iso)];
    mu += q.m; va += q.v;
    dias.push(iso);
    if (!fechaEsp && mu >= margen) fechaEsp = iso;
    if (!fechaPes && mu + z * Math.sqrt(va) >= margen) fechaPes = iso;
  }
  const sd = Math.sqrt(va);
  const prob = margen <= 0 ? 100 : (sd > 0 ? 100 * (1 - normCdf((margen - mu) / sd)) : (mu >= margen ? 100 : 0));
  return { reabre, dias: dias.length, desde: dias[0] || null, mu, sd, z, stockEsp: ins.stock - mu, stockPes: ins.stock - mu - z * sd, ya: margen <= 0, cruza: margen > 0 && mu + z * sd >= margen, fechaEsp, fechaPes, prob };
}

const HORA_RX = /^([01]?\d|2[0-3]):([0-5]\d)$/;

function diaProductivo(fecha, hora) {
  const m = HORA_RX.exec(hora || '');
  if (!m) return null;
  const h = +m[1] + +m[2] / 60;
  const dia = h >= 22 ? isoDn(dn(fecha) + 1) : fecha;
  const desde22 = h >= 22 ? h - 22 : h + 2;
  const turno = desde22 < 8 ? 'T1' : (desde22 < 16 ? 'T2' : 'T3');
  return { dia, h, desde22, turno, avanceTurno: (desde22 % 8) / 8 };
}

function factorBase(id) { return id === 'stretch' ? ((ST.datos && ST.datos.params && ST.datos.params.kgPorBobina) || 15) : 1; }

function estimarSistema(id, ins, fecha, hora, opts) {
  const o = opts || {};
  const dp = diaProductivo(fecha, hora);
  if (!dp) return null;
  const fb = factorBase(id);
  const fila = ins.serie.find(r => r.f === dp.dia);
  const prev = ins.serie.filter(r => r.f < dp.dia && r.stock !== null && r.stock !== undefined).slice(-1)[0];
  const ini = fila && fila.ini !== null && fila.ini !== undefined ? fila.ini : (prev ? prev.stock : null);
  if (ini === null || ini === undefined) return null;
  const desdeDatos = ins.serie.filter(r => r.f >= isoDn(dn(dp.dia) - 60) && r.f < dp.dia && r.cons > 0);
  const ultCons = (ins.serie.filter(r => r.cons > 0).slice(-1)[0] || {}).f || '';
  const cargado = !!fila && (fila.cons > 0 || fila.f < ultCons);
  let consDia = cargado ? (fila.cons || 0) : null, t1 = null, estimado = false;
  if (consDia !== null) t1 = consDia === 0 ? 0 : (fila.consT1 !== null && fila.consT1 !== undefined && fila.consT1 > 0 ? fila.consT1 * fb : null);
  if (consDia === null) {
    const perfil = perfilSemanal(ins, ins.serie.length ? ins.serie[ins.serie.length - 1].f : dp.dia, 12);
    consDia = perfil[diaSem(dp.dia)].m;
    estimado = true;
  }
  if (t1 === null) {
    const conT1 = desdeDatos.filter(r => r.consT1 > 0);
    const share = conT1.length >= 5 ? sumar(conT1.map(r => r.consT1 * fb)) / sumar(conT1, 'cons') : 1 / 3;
    t1 = consDia * Math.min(Math.max(share, 0), 1);
  }
  const resto = Math.max(consDia - t1, 0);
  const turnos = { T1: t1, T2: resto / 2, T3: resto / 2 };
  if (o.consTurno !== null && o.consTurno !== undefined && o.consTurno !== '' && isFinite(+o.consTurno)) turnos[dp.turno] = +o.consTurno;
  const orden = ['T1', 'T2', 'T3'];
  const iT = orden.indexOf(dp.turno);
  let usado = 0;
  orden.forEach((t, i) => { if (i < iT) usado += turnos[t]; else if (i === iT) usado += turnos[t] * dp.avanceTurno; });
  const desc = fila && fila.desc ? fila.desc * dp.desde22 / 24 : 0;
  const incl = o.ingInc !== false;
  const ing = incl && fila ? (fila.ing || 0) : 0, env = incl && fila ? (fila.env || 0) : 0;
  const sist = ini + ing - env - usado - desc;
  return { dia: dp.dia, turno: dp.turno, avance: dp.avanceTurno, ini, ing, env, turnos, usado, desc, sist, estimado, fb, exacto6: dp.desde22 === 8 };
}

function controlesUnificados(id, x) {
  const fb = factorBase(id), l = [];
  (x.controlesInv || []).forEach(c => {
    const est = estimarSistema(id, x, c.f, c.hora, { consTurno: c.consTurno, ingInc: c.ingInc });
    const fisB = c.fis * (c.unidad === 'bob' ? fb : 1);
    const sis = est ? est.sist : (c.sistSnap !== null && c.sistSnap !== undefined ? c.sistSnap : null);
    l.push({ origen: 'nuevo', id: c.id, f: c.f, hora: c.hora, turno: est ? est.turno : '', fis: fisB, sis, dif: sis !== null ? fisB - sis : null, difPct: sis ? 100 * (fisB - sis) / sis : null, estimado: est ? est.estimado : true, est, resp: c.resp, obs: c.obs, usuario: c.usuario, unidad: c.unidad, fisOrig: c.fis, consTurno: c.consTurno });
  });
  x.serie.filter(r => r.ctrl !== null && r.ctrl !== undefined && r.aj !== null && r.aj !== undefined).forEach(r => {
    const fis = r.ctrl * fb, sis = (r.ctrl - r.aj) * fb;
    if (l.some(c => c.origen === 'nuevo' && c.f === r.f && c.hora === '06:00')) return;
    l.push({ origen: 'control 6:00', f: r.f, hora: '06:00', turno: 'T1', fis, sis, dif: fis - sis, difPct: sis ? 100 * (fis - sis) / sis : null, estimado: false });
  });
  (x.inventario || []).filter(r => r.sis).forEach(r => {
    const fis = r.fis * fb, sis = r.sis * fb;
    l.push({ origen: 'inventario anterior', f: r.f, hora: '', turno: '', fis, sis, dif: fis - sis, difPct: 100 * (fis - sis) / sis, estimado: false });
  });
  return l.sort((a, b) => (a.f + (a.hora || '') < b.f + (b.hora || '') ? 1 : -1));
}

function diasMes(m) { const [y, mo] = m.split('-').map(Number); return new Date(Date.UTC(y, mo, 0)).getUTCDate(); }

function planProduccion(D, M) {
  const meses = {};
  (D.plan || []).forEach(r => { meses[r[0]] = (meses[r[0]] || 0) + (+r[2] || 0); });
  const tar = M.tarimas;
  const consMes = {};
  tar.serie.forEach(r => { const m = r.f.slice(0, 7); consMes[m] = (consMes[m] || 0) + (r.cons || 0); });
  const mesAct = M.hoy.slice(0, 7);
  const cal = Object.keys(meses).filter(m => m < mesAct && consMes[m] > 0).sort();
  const factores = cal.map(m => ({ mes: m, plan: meses[m], real: consMes[m], factor: consMes[m] / meses[m] }));
  const factor = factores.length ? sumar(factores.map(f => f.real)) / sumar(factores.map(f => f.plan)) : 1;
  const perfil = perfilSemanal(tar, M.fin, 12);
  const mP = sumar(perfil.map(p => p.m)) / 7;
  const peso = perfil.map(p => (mP > 0 ? p.m / mP : 1));
  const desde = isoDn(dn(M.fin) - 90);
  const tD = {};
  tar.serie.filter(r => r.f > desde && r.f <= M.fin).forEach(r => { tD[r.f] = r; });
  const sumT = sumar(Object.values(tD).map(r => r.cons || 0));
  const ratio = { tarimas: sumT ? (sumT + sumar(Object.values(tD).map(r => r.desc || 0))) / sumT : 1 };
  ['stretch', 'cal'].forEach(id => {
    const l = M[id].serie.filter(r => r.f > desde && r.f <= M.fin && r.cons > 0 && tD[r.f] && tD[r.f].cons > 0);
    const t = sumar(l.map(r => tD[r.f].cons));
    ratio[id] = t ? sumar(l, 'cons') / t : null;
  });
  return { ok: Object.keys(meses).length > 0, meses, factor, factores, peso, ratio, mesesFuturos: Object.keys(meses).filter(m => m >= mesAct).sort() };
}

function consumoPlanDia(plan, id, iso) {
  const m = iso.slice(0, 7);
  if (!plan.ok || !plan.meses[m] || !plan.ratio[id]) return null;
  return plan.meses[m] * plan.factor / diasMes(m) * plan.peso[diaSem(iso)] * plan.ratio[id];
}

function medioPlan(plan, id, hoy, dias) {
  let t = 0, n = 0;
  for (let k = 0; k < dias; k++) { const v = consumoPlanDia(plan, id, isoDn(dn(hoy) + k)); if (v !== null) { t += v; n++; } }
  return n >= Math.min(7, dias) ? t / n : null;
}

function pronosticoPlan(plan, id, x, desde, dias) {
  let acc = 0, cub = 0, fechaPP = null, fechaSS = null;
  const serie = [];
  for (let k = 0; k < dias; k++) {
    const iso = isoDn(dn(desde) + k);
    const v = consumoPlanDia(plan, id, iso);
    const c = v !== null ? v : (x.medioHist || 0);
    if (v !== null) cub++;
    acc += c;
    const st = x.stock - acc;
    serie.push({ f: iso, cons: c, stock: st, plan: v !== null });
    if (!fechaPP && x.pp !== null && st <= x.pp) fechaPP = iso;
    if (!fechaSS && x.ss !== null && st <= x.ss) fechaSS = iso;
  }
  return { total: acc, cubiertos: cub, dias, serie, fechaPP, fechaSS };
}

function pedidosPendientes(x) { return (x.pedidos || []).filter(p => p.estado === 'Pendiente' || p.estado === 'Parcial'); }

function enPedido(x) { return sumar(pedidosPendientes(x).map(p => p.saldo || 0)); }

function posicionInv(x) { return x.stock === null || x.stock === undefined ? null : x.stock + enPedido(x); }

function percInterp(l, q) { if (!l.length) return null; const s = l.slice().sort((a, b) => a - b), i = (s.length - 1) * q, lo = Math.floor(i), hi = Math.ceil(i); return s[lo] + (s[hi] - s[lo]) * (i - lo); }

function statsAbastecimiento(x) {
  const ps = (x.pedidos || []).filter(p => p.estado !== 'Anulado');
  const con = ps.filter(p => p.recs.length);
  const lt1 = con.map(p => p.ltPrimera).filter(v => v !== null && v >= 0);
  const ltT = ps.map(p => p.ltTotal).filter(v => v !== null && v >= 0);
  const media = l => l.length ? sumar(l) / l.length : null;
  const sd = l => { if (l.length < 2) return null; const m = media(l); return Math.sqrt(sumar(l.map(v => (v - m) * (v - m))) / (l.length - 1)); };
  const recs = con.flatMap(p => p.recs);
  const inter = [];
  con.forEach(p => { for (let i = 1; i < p.recs.length; i++) inter.push(dn(p.recs[i].f) - dn(p.recs[i - 1].f)); });
  const cerr = ps.filter(p => p.estado === 'Recibido' && p.cantBase);
  const ingTot = (x.movs || []).filter(m => (m.tipo === 'Ingreso' || m.tipo === 'Carga cisterna') && m.cant > 0);
  const totIng = sumar(ingTot, 'cant');
  return {
    pedidos: ps.length, conRecepcion: con.length, abiertos: ps.filter(p => p.abierto).length,
    lt1: { n: lt1.length, media: media(lt1), sd: sd(lt1), mediana: percInterp(lt1, 0.5), p90: percInterp(lt1, 0.9), max: lt1.length ? Math.max.apply(null, lt1) : null },
    ltT: { n: ltT.length, media: media(ltT), max: ltT.length ? Math.max.apply(null, ltT) : null },
    entregasPorPedido: con.length ? recs.length / con.length : null,
    tamEntrega: recs.length ? sumar(recs, 'cant') / recs.length : null,
    intervalo: media(inter),
    cumplimiento: cerr.length ? 100 * sumar(cerr.map(p => Math.min(p.recibido / p.cantBase, 1.5))) / cerr.length : null,
    cantMedia: ps.filter(p => p.cantBase).length ? sumar(ps.filter(p => p.cantBase), 'cantBase') / ps.filter(p => p.cantBase).length : null,
    vinculados: totIng ? 100 * sumar(ingTot.map(m => Math.min(m.asig || 0, m.cant))) / totIng : null
  };
}

function sigmaConsumo(id, ins, hoy) {
  const cfg = INSUMOS[id].medio;
  const desde = isoDn(dn(hoy) - cfg.dias);
  let v = ins.serie.filter(r => r.f > desde && r.f < hoy).map(r => r.cons);
  if (cfg.metodo !== 'promedio') v = v.filter(x => x > 0);
  if (v.length < 2) return null;
  const m = sumar(v) / v.length;
  return Math.sqrt(sumar(v.map(x => (x - m) * (x - m))) / (v.length - 1));
}

function zNormal(p) {
  const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716, 2.506628277459239];
  const b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572];
  const c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783];
  const d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416];
  const pl = 0.02425;
  if (p <= 0 || p >= 1) return null;
  if (p < pl) { const q = Math.sqrt(-2 * Math.log(p)); return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
  if (p > 1 - pl) { const q = Math.sqrt(-2 * Math.log(1 - p)); return -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
  const q = p - 0.5, r = q * q;
  return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
}

function teorico(medio, sigma, ltN, ltMax, nivel, ciclo, stock, stockMax) {
  if (!(medio > 0) || sigma === null || !(ltN > 0) || !(ltMax >= ltN) || !(nivel >= 50 && nivel < 100) || !(ciclo > 0)) return null;
  const z = zNormal(nivel / 100);
  const ssVar = z * sigma * Math.sqrt(ltN);
  const ssDem = medio * (ltMax - ltN);
  const ss = ssVar + ssDem;
  const pp = medio * ltN + ss;
  const maxT = pp + medio * ciclo;
  const maxN = stockMax && stockMax > 0 ? stockMax : maxT;
  const pedir = stock === null || stock === undefined ? null : Math.max(0, maxN - stock);
  return { z, ssVar, ssDem, ss, pp, maxN, maxT, maxDef: !!(stockMax && stockMax > 0), pedir, diasSS: ss / medio, diasPP: pp / medio };
}

function periodos(fin, inicio) {
  const y = +fin.slice(0, 4), m = +fin.slice(5, 7), d = +fin.slice(8, 10);
  const sig = isoDn(dn(fin) + 1);
  let qy = +sig.slice(0, 4), qn = Math.floor((+sig.slice(5, 7) - 1) / 3) - 1;
  if (qn < 0) { qn = 3; qy -= 1; }
  const trim = (yy, n) => { while (n < 0) { n += 4; yy -= 1; } const a = isoDn(Date.UTC(yy, n * 3, 1) / 864e5); const b = isoDn(Date.UTC(yy, n * 3 + 3, 1) / 864e5 - 1); return { a, b, nombre: 'T' + (n + 1) + ' ' + yy }; };
  const t = trim(qy, qn), tp = trim(qy, qn - 1), ty = trim(qy - 1, qn);
  const finAnt = isoDn(Math.min(Date.UTC(y - 1, m - 1, d), Date.UTC(y - 1, m, 1) - 864e5) / 864e5);
  const rg = rangoCalc(fin, inicio);
  const rn = dn(rg.b) - dn(rg.a) + 1;
  return {
    rango: Object.assign(rg, { cmp: 'rango_ant' }),
    rango_ant: { a: isoDn(dn(rg.a) - rn), b: isoDn(dn(rg.a) - 1), nombre: 'los ' + rn + ' días previos' },
    hist: { a: inicio, b: fin, nombre: 'Histórico' },
    u365: { a: isoDn(dn(fin) - 364), b: fin, nombre: 'Últimos 365 días' },
    ytd: { a: y + '-01-01', b: fin, nombre: y + ' (año en curso)', cmp: 'ytd_ant' },
    ytd_ant: { a: (y - 1) + '-01-01', b: finAnt, nombre: 'mismo tramo de ' + (y - 1) },
    trim: { a: t.a, b: t.b, nombre: t.nombre, cmp: 'trim_yoy', cmp2: 'trim_ant' },
    trim_yoy: Object.assign(ty, {}),
    trim_ant: Object.assign(tp, {}),
    u30: { a: isoDn(dn(fin) - 29), b: fin, nombre: 'Últimos 30 días' },
    p30: { a: isoDn(dn(fin) - 59), b: isoDn(dn(fin) - 30), nombre: '30 días previos' }
  };
}

function movsPeriodo(ins, p) { return (ins.movs || []).filter(m => m.f >= p.a && m.f <= p.b); }

function kpis(id, p) {
  const ins = ST.modelo[id];
  const a = p.a < ins.inicio ? ins.inicio : p.a;
  const dias = dn(p.b) - dn(p.a) + 1;
  const diasDatos = Math.max(dn(p.b) - dn(a) + 1, 0);
  if (diasDatos <= 0) return { dias, diasDatos: 0, sinDatos: true };
  const s = ins.serie.filter(r => r.f >= p.a && r.f <= p.b);
  const cons = sumar(s, 'cons');
  const consDias = s.map(r => r.cons);
  while (consDias.length < diasDatos) consDias.push(0);
  const pos = consDias.filter(v => v > 0);
  const stocks = s.map(r => r.stock).filter(v => v !== null && v !== undefined);
  const stockProm = stocks.length ? sumar(stocks) / stocks.length : null;
  const mv = movsPeriodo(ins, p);
  const ingresos = id === 'gasoil' ? mv.filter(m => m.tipo === 'Carga cisterna') : mv.filter(m => m.tipo === 'Ingreso' || m.tipo === 'Devolución');
  const ingNet = id === 'gasoil' ? null : ingresoNetoPeriodo(ins, p.a, p.b);
  const ingTotal = id === 'gasoil' ? sumar(ingresos, 'cant') : ingNet.neto;
  const entregas = id === 'gasoil' ? ingresos.filter(m => m.cant > 0).length : ingNet.entregas;
  const env = sumar(s, 'env');
  const ctrls = s.filter(r => r.ctrl !== null && r.ctrl !== undefined);
  const ajustes = s.filter(r => r.aj !== null && r.aj !== undefined);
  const k = {
    dias, diasDatos, cons, lDia: diasDatos ? cons / diasDatos : null, lDiaOp: pos.length ? sumar(pos) / pos.length : null,
    diasConsumo: pos.length, p90: percentil(consDias, 0.9), pico: consDias.length ? Math.max.apply(null, consDias) : null,
    ingTotal, ingBruto: ingNet ? ingNet.bruto : ingTotal, ingDevuelto: ingNet ? ingNet.devuelto : 0, entregas, entregaProm: entregas ? ingTotal / entregas : null, env,
    stockProm, stockMin: stocks.length ? Math.min.apply(null, stocks) : null,
    diasBajoSS: ins.ss !== null ? s.filter(r => r.stock !== null && r.stock !== undefined && r.stock < ins.ss).length : null,
    diasConStock: stocks.length,
    coberturaProm: stockProm !== null && diasDatos && cons ? stockProm / (cons / diasDatos) : null,
    controles: ctrls.length, ajusteTotal: ajustes.length ? sumar(ajustes, 'aj') : null,
    ajusteAbsProm: ajustes.length ? sumar(ajustes.map(r => Math.abs(r.aj))) / ajustes.length : null
  };
  const sDias = s.filter(r => r.f >= a);
  const iPico = sDias.reduce((im, r, i) => (r.cons > (sDias[im] ? sDias[im].cons : -1) ? i : im), 0);
  k.fechaPico = sDias.length ? sDias[iPico].f : null;
  const hab = [], fde = [];
  sDias.forEach(r => { const wd = new Date(r.f + 'T12:00:00Z').getUTCDay(); (wd === 0 || wd === 6 ? fde : hab).push(r.cons); });
  k.lHabil = hab.length ? sumar(hab) / hab.length : null;
  k.lFinde = fde.length ? sumar(fde) / fde.length : null;
  k.diasSin = consDias.filter(v => !(v > 0)).length;
  const media = consDias.length ? sumar(consDias) / consDias.length : 0;
  k.cv = media > 0 && consDias.length > 1 ? Math.sqrt(sumar(consDias.map(v => (v - media) * (v - media))) / (consDias.length - 1)) / media : null;
  if (id === 'tarimas') {
    const desc = sumar(s, 'desc');
    k.descarte = desc;
    k.descartePct = k.cons ? 100 * desc / (k.cons + desc) : null;
    const inv = ins.inventario.filter(r => r.f >= p.a && r.f <= p.b && r.sis);
    k.difInv = inv.length ? 100 * sumar(inv.map(r => r.sis - r.fis)) / sumar(inv, 'sis') : null;
    k.inventarios = inv.length;
  }
  if (id === 'stretch') {
    const tar = {};
    ST.modelo.tarimas.serie.forEach(r => { tar[r.f] = r.cons; });
    const par = s.filter(r => r.cons > 0 && tar[r.f] > 0);
    k.kgPallet = par.length ? sumar(par, 'cons') / sumar(par.map(r => tar[r.f])) : null;
    k.grPallet = k.kgPallet !== null ? k.kgPallet * 1000 : null;
    k.bobDia = k.lDia !== null ? k.lDia / ST.datos.params.kgPorBobina : null;
    const inv = ins.inventario.filter(r => r.f >= p.a && r.f <= p.b && r.sis);
    k.difInv = inv.length ? 100 * sumar(inv.map(r => r.sis - r.fis)) / sumar(inv, 'sis') : null;
    k.inventarios = inv.length;
    const conKg = ingresos.filter(m => m.cant > 0 && m.bob > 0);
    k.kgBobina = conKg.length ? sumar(conKg, 'cant') / sumar(conKg, 'bob') : null;
    k.diasSinConsumoCargado = s.filter(r => !r.consCargado && tar[r.f] > 0).length;
  }
  if (id === 'gasoil') {
    const tx = ins.tx.filter(t => t.f >= p.a && t.f <= p.b);
    k.despachos = tx.length;
    k.lDespacho = tx.length ? sumar(tx, 'l') / tx.length : null;
    k.unidades = new Set(tx.map(t => t.u)).size;
    k.sinOdo = tx.length ? 100 * tx.filter(t => t.odo === null || t.odo <= 0 || t.odo === 9999 || t.odo === 99999).length / tx.length : null;
    const noct = sumar(tx.filter(t => { const h = +String(t.hora).slice(0, 2); return h >= 22 || h < 6; }), 'l');
    k.nocturno = k.cons ? 100 * noct / k.cons : null;
    const son = s.filter(r => r.aj !== null);
    k.mediciones = son.length;
    const porU = {};
    tx.forEach(t => { porU[t.u] = (porU[t.u] || 0) + t.l; });
    const top = Object.entries(porU).sort((x, y) => y[1] - x[1]).slice(0, 3);
    k.top3 = k.cons ? 100 * sumar(top.map(t => t[1])) / k.cons : null;
    k.top3Nombres = top.map(t => t[0]);
    k.difSonda = son.length ? sumar(son, 'aj') / son.length : null;
  }
  return k;
}

function compara(k, kc) { return k && k.lDia !== null && k.lDia !== undefined && kc && kc.lDia ? 100 * (k.lDia - kc.lDia) / kc.lDia : null; }

function ultimoControl(x) {
  const c = x.serie.filter(r => r.ctrl !== null && r.ctrl !== undefined).map(r => r.f).concat((x.inventario || []).map(r => r.f)).sort();
  return c.length ? { f: c[c.length - 1] } : null;
}

function semanal(id, semanas) {
  const ins = ST.modelo[id], fin = ST.modelo.fin;
  const a0 = isoDn(dn(fin) - 7 * (semanas || 12) + 1);
  const a = a0 < ins.inicio ? ins.inicio : a0;
  const dias = dn(fin) - dn(a) + 1;
  if (dias <= 0) return { cons: null, ing: null, dias: 0, a };
  const s = ins.serie.filter(r => r.f >= a && r.f <= fin);
  const ing = id === 'gasoil' ? sumar(ins.movs.filter(m => m.tipo === 'Carga cisterna' && m.f >= a && m.f <= fin), 'cant') : ingresoNetoPeriodo(ins, a, fin).neto;
  return { cons: 7 * sumar(s, 'cons') / dias, ing: 7 * ing / dias, dias, a };
}

function mensual(id) {
  const ins = ST.modelo[id], fin = ST.modelo.fin;
  const acc = {}, dias = {};
  ins.serie.forEach(r => { if (r.f > fin || r.f < ins.inicio) return; const m = r.f.slice(0, 7); acc[m] = (acc[m] || 0) + r.cons; dias[m] = (dias[m] || 0) + 1; });
  return Object.keys(acc).sort().map(m => ({ mes: m, v: acc[m] / dias[m] }));
}

function agruparGasoil(p, P) {
  const ins = ST.modelo.gasoil;
  const dias = Math.max(dn(p.b) - dn(p.a < ins.inicio ? ins.inicio : p.a) + 1, 1);
  const tx = ins.tx.filter(t => t.f >= p.a && t.f <= p.b);
  const c = p.cmp ? P[p.cmp] : null;
  const diasC = c ? Math.max(dn(c.b) - dn(c.a < ins.inicio ? ins.inicio : c.a) + 1, 1) : 1;
  const txc = c ? ins.tx.filter(t => t.f >= c.a && t.f <= c.b) : [];
  const tot = sumar(tx, 'l');
  const dep = {}, uni = {}, depC = {}, uniC = {};
  tx.forEach(t => {
    dep[t.d] = dep[t.d] || { l: 0, u: new Set(), n: 0 }; dep[t.d].l += t.l; dep[t.d].u.add(t.u); dep[t.d].n++;
    uni[t.u] = uni[t.u] || { l: 0, n: 0, d: t.d }; uni[t.u].l += t.l; uni[t.u].n++;
  });
  txc.forEach(t => { depC[t.d] = (depC[t.d] || 0) + t.l; uniC[t.u] = (uniC[t.u] || 0) + t.l; });
  return { dias, diasC, tot, dep, uni, depC, uniC, c };
}

function litrosSonda(cm) {
  if (!(cm > 0)) return 0;
  const r = 109.5, L = 10.55;
  if (cm >= 219) return L * Math.PI * r * r / 10;
  const h = Math.min(cm + 10.5, 2 * r);
  return L * (r * r * Math.acos((r - h) / r) - (r - h) * Math.sqrt(2 * r * h - h * h)) / 10;
}

const OPS = {
  tarimas: [
    { id: 'ingresoTarimas', emoji: '📥', nombre: 'Ingreso de proveedor', campos: ['fecha', 'cantidad', 'proveedor', 'remito', 'pedido', 'obs'], ayuda: 'Se agrega a MovimientosTarimas; suma al stock del día.' },
    { id: 'envioTarimas', emoji: '🚚', nombre: 'Envío a otra planta', campos: ['fecha', 'cantidad', 'remito', 'obs'], ayuda: 'Se registra con proveedor «Envío» y descuenta del stock.' },
    { id: 'descarteTarimas', emoji: '🗑️', nombre: 'Descarte', campos: ['fecha', 'cantidad', 'proveedor', 'obs'], ayuda: 'Tarimas rotas o no aptas; descuenta del stock.', provOpcional: true },
    { id: 'controlFisico', emoji: '🔍', nombre: 'Control físico 6:00', campos: ['fecha', 'cantidad'], ayuda: 'Conteo a las 6:00. El ajuste se calcula contra el stock del sistema a esa hora.', etiqueta: 'Tarimas contadas' },
    { id: 'inventario', emoji: '📋', nombre: 'Inventario físico', campos: ['fecha', 'cantidad'], ayuda: 'Se agrega a «InventarioVsSistema»; no ajusta el stock.', etiqueta: 'Tarimas contadas' }
  ],
  stretch: [
    { id: 'ingresoStretch', emoji: '📥', nombre: 'Ingreso de proveedor', campos: ['fecha', 'kg', 'bobinas', 'proveedor', 'remito', 'pedido', 'obs'], ayuda: 'Si dejás vacías las bobinas se calculan como kg ÷ 15. Para devoluciones al proveedor cargá kg negativos.' },
    { id: 'envioStretch', emoji: '🚚', nombre: 'Envío a otra planta', campos: ['fecha', 'kg', 'bobinas', 'remito', 'obs'], ayuda: 'Se registra con proveedor «Envío» y descuenta del stock.' },
    { id: 'consumoStretch', emoji: '🧮', nombre: 'Consumo del día', campos: ['fecha', 'kg', 'sobrescribir'], ayuda: 'Se escribe en StockDiarioStretch (columna Consumo Stretch [Kg]).' },
    { id: 'controlFisico', emoji: '🔍', nombre: 'Control físico 6:00', campos: ['fecha', 'cantidad'], ayuda: 'Conteo de bobinas a las 6:00.', etiqueta: 'Bobinas contadas' },
    { id: 'inventario', emoji: '📋', nombre: 'Inventario físico', campos: ['fecha', 'cantidad'], ayuda: 'Se agrega a «StretchInventarioVsSistema»; no ajusta el stock.', etiqueta: 'Bobinas contadas' }
  ],
  gasoil: [
    { id: 'cargaGasoil', emoji: '🛢️', nombre: 'Carga de cisterna', campos: ['fecha', 'hora', 'valor', 'pedido', 'obs'], ayuda: 'Litros descargados por el proveedor en la cisterna (Cargas_y_Ajustes).', etiqueta: 'Litros cargados' },
    { id: 'sondaGasoil', emoji: '📏', nombre: 'Medición de sonda', campos: ['fecha', 'hora', 'valor', 'obs'], ayuda: 'Altura en cm (0 a 219). Reemplaza el stock teórico de ese día.', etiqueta: 'Altura de sonda [cm]' }
  ],
  cal: [
    { id: 'ingresoCal', emoji: '📥', nombre: 'Ingreso de proveedor', campos: ['fecha', 'cantidad', 'provTexto', 'remito', 'pedido', 'obs'], ayuda: 'Se agrega a MovimientosCal.', etiqueta: 'Bolsas' },
    { id: 'controlFisico', emoji: '🔍', nombre: 'Control físico 6:00', campos: ['fecha', 'cantidad'], ayuda: 'Conteo de bolsas a las 6:00.', etiqueta: 'Bolsas contadas' }
  ]
};

function listaMovimientos(ins) {
  const M = ST.modelo;
  if (!M) return [];
  const x = M[ins], u = INSUMOS[ins].u;
  let l = [];
  if (ins === 'gasoil') {
    l = x.movs.map(m => ({ f: m.f, tipo: m.tipo, det: m.tipo === 'Medición sonda' ? `${fmt(m.valor, 1)} cm → ${fmt(m.litros, 0)} L` : `${fmt(m.cant, 0)} L`, q: m.tipo === 'Medición sonda' ? m.valor : m.cant, prov: m.hora || '', obs: m.obs, hoja: m.hoja, fila: m.fila }));
  } else {
    l = x.movs.map(m => ({ f: m.f, tipo: m.tipo, det: `${fmt(m.cant, INSUMOS[ins].dec)} ${u}` + (m.bob ? ` · ${fmt(m.bob, 0)} bob.` : ''), q: m.cant, prov: m.prov, remito: m.remito, obs: m.obs, hoja: m.hoja, fila: m.fila }));
    if (x.descarte) l = l.concat(x.descarte.map(m => ({ f: m.f, tipo: 'Descarte', det: `${fmt(m.cant)} ${u}`, q: m.cant, prov: m.prov, obs: m.obs, hoja: m.hoja, fila: m.fila })));
    l = l.concat(x.serie.filter(r => r.ctrl !== null && r.ctrl !== undefined).map(r => ({ f: r.f, tipo: 'Control físico', det: `${fmt(r.ctrl, 0)} ${ins === 'stretch' ? 'bob.' : u}` + (r.aj !== null ? ` · ajuste ${fmt(r.aj, 0)}` : ''), prov: '', obs: '' })));
    if (x.inventario) l = l.concat(x.inventario.map(r => ({ f: r.f, tipo: 'Inventario', det: `${fmt(r.fis, 0)} vs. ${fmt(r.sis, 0)} sistema`, prov: '', obs: '' })));
  }
  return l.sort((a, b) => (a.f < b.f ? 1 : a.f > b.f ? -1 : (b.fila || 0) - (a.fila || 0)));
}

const EMOJI_TIPO = { 'Ingreso': '📥', 'Envío': '🚚', 'Descarte': '🗑️', 'Devolución': '↩️', 'Control físico': '🔍', 'Inventario': '📋', 'Carga cisterna': '🛢️', 'Medición sonda': '📏' };

const TURNOS = [{ t: 'T1', ini: 22, fin: 6, txt: '22:00 – 06:00' }, { t: 'T2', ini: 6, fin: 14, txt: '06:00 – 14:00' }, { t: 'T3', ini: 14, fin: 22, txt: '14:00 – 22:00' }];
function turnoActual(d) {
  const h = d.getHours() + d.getMinutes() / 60;
  if (h >= 22 || h < 6) return { t: 'T1', txt: '22:00 – 06:00', avance: ((h >= 22 ? h - 22 : h + 2)) / 8 };
  if (h < 14) return { t: 'T2', txt: '06:00 – 14:00', avance: (h - 6) / 8 };
  return { t: 'T3', txt: '14:00 – 22:00', avance: (h - 14) / 8 };
}

function eficiencia(tx, dep) {
  const v = tx.filter(t => t.odo !== null && t.odo > 0 && t.odo !== 9999 && t.odo !== 99999).sort((a, b) => (a.f + a.hora < b.f + b.hora ? -1 : 1));
  if (v.length < 6) return {};
  const med = v.map((t, i) => { const w = v.slice(Math.max(0, i - 3), i + 4).map(x => x.odo).sort((a, b) => a - b); return w[Math.floor(w.length / 2)]; });
  const k = v.filter((t, i) => Math.abs(t.odo - med[i]) <= 0.05 * Math.abs(med[i]) + 50);
  const dif = [];
  for (let i = 1; i < k.length; i++) dif.push({ d: k[i].odo - k[i - 1].odo, l: k[i].l });
  const pos = dif.filter(x => x.d > 0).map(x => x.d).sort((a, b) => a - b);
  if (!pos.length) return {};
  const lim = 5 * pos[Math.floor(pos.length / 2)];
  const ok = dif.filter(x => x.d > 0 && x.d < lim);
  if (ok.length < 4) return {};
  const L = sumar(ok, 'l'), D = sumar(ok, 'd');
  if (dep === 'Máquinas cargadoras' || dep === 'Autoelevadores') { const r = L / D; return r >= 1 && r <= 25 ? { lh: r } : {}; }
  if (dep === 'Camiones' || dep === 'Camionetas') { const r = D / L; return r >= 1 && r <= 12 ? { kml: r } : {}; }
  return {};
}

function gasoilUnidades(p, P) {
  const ins = ST.modelo.gasoil, fin = ST.modelo.fin;
  const dias = Math.max(dn(p.b) - dn(p.a < ins.inicio ? ins.inicio : p.a) + 1, 1);
  const vida = {};
  ins.tx.forEach(t => { if (t.f > fin) return; const v = (vida[t.u] = vida[t.u] || { a: t.f, b: t.f }); if (t.f < v.a) v.a = t.f; if (t.f > v.b) v.b = t.f; });
  const tx = ins.tx.filter(t => t.f >= p.a && t.f <= p.b);
  const tot = sumar(tx, 'l');
  const c = p.cmp ? P[p.cmp] : null;
  const diasC = c ? Math.max(dn(c.b) - dn(c.a < ins.inicio ? ins.inicio : c.a) + 1, 1) : 1;
  const lc = {};
  if (c) ins.tx.filter(t => t.f >= c.a && t.f <= c.b).forEach(t => { lc[t.u] = (lc[t.u] || 0) + t.l; });
  const g = {};
  tx.forEach(t => { (g[t.u] = g[t.u] || []).push(t); });
  return Object.keys(g).map(u => {
    const arr = g[u], v = vida[u] || { a: p.a, b: p.b };
    const s0 = Math.max(dn(p.a), dn(v.a));
    const e0 = dn(v.b) >= dn(fin) - 45 ? dn(p.b) : Math.min(dn(p.b), dn(v.b));
    const act = Math.max(e0 - s0 + 1, 1);
    const L = sumar(arr, 'l');
    const ef = eficiencia(arr, arr[0].d);
    const ldc = c ? (lc[u] || 0) / diasC : null;
    return { u, d: arr[0].d, l: L, lDia: L / dias, lDiaAct: L / act, diasAct: act, part: tot ? 100 * L / tot : null, n: arr.length, lDesp: L / arr.length, intervalo: act / arr.length, lh: ef.lh || null, kml: ef.kml || null, lDiaCmp: ldc, delta: ldc ? 100 * (L / dias - ldc) / ldc : null, nueva: c ? !lc[u] : false };
  }).sort((a, b) => b.l - a.l);
}

function gasoilOperadores(p) {
  const tx = ST.modelo.gasoil.tx.filter(t => t.f >= p.a && t.f <= p.b);
  const tot = sumar(tx, 'l'), g = {};
  tx.forEach(t => { g[t.op] = g[t.op] || { l: 0, n: 0 }; g[t.op].l += t.l; g[t.op].n++; });
  return Object.entries(g).map(([op, x]) => ({ op, l: x.l, n: x.n, part: tot ? 100 * x.l / tot : null })).sort((a, b) => b.l - a.l);
}
