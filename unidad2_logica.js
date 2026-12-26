/* ==================== NAVEGACIÓN PRINCIPAL ==================== */
let pestanaActual = 0;
const totalPestanas = 4;

function cambiarPestana(indice) {
  pestanaActual = indice;
  document.querySelectorAll('.escena').forEach((el, i) => {
    el.classList.toggle('activa', i === indice);
  });
  document.querySelectorAll('.btn-nav').forEach((btn, i) => {
    if (btn.tagName === 'BUTTON') {
      btn.classList.toggle('activo', i === indice);
    }
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') cambiarPestana((pestanaActual + 1) % totalPestanas);
  if (e.key === 'ArrowLeft') cambiarPestana((pestanaActual - 1 + totalPestanas) % totalPestanas);
});

function resaltarGuia(el) {
  el.parentElement.querySelectorAll('.tarjeta-guia').forEach(t => t.classList.remove('resaltada'));
  el.classList.add('resaltada');
}

/* ==================== PESTAÑA 1: 2.1 PROCESOS Y 2.2 HILOS ==================== */
function cambiarVistaP1(modo, btn) {
  btn.parentElement.querySelectorAll('.btn-accion').forEach(b => b.classList.remove('seleccionado'));
  btn.classList.add('seleccionado');
  document.getElementById('svg-vista-pcb').style.display = modo === 'pcb' ? 'block' : 'none';
  document.getElementById('svg-vista-hilos').style.display = modo === 'hilos' ? 'block' : 'none';

  const badge = document.getElementById('badge-p1');
  const txt = document.getElementById('texto-p1');
  if (modo === 'pcb') {
    badge.textContent = '2.1 ESTRUCTURA';
    txt.textContent = 'Un proceso tiene su propio espacio en memoria y su ficha de control (PCB) con su estado y turno.';
  } else {
    badge.textContent = '2.2 HILOS';
    txt.textContent = 'Varios hilos comparten la memoria del mismo proceso para hacer tareas en paralelo más rápido.';
  }
}

/* ==================== PESTAÑA 2: 2.3 ESTADOS, 2.4 PAUSAS, 2.5 CONCURRENCIA ==================== */
function cambiarSubTabP2(indice, btn) {
  document.querySelectorAll('#escena-1 .sub-tab').forEach(b => b.classList.remove('activo'));
  btn.classList.add('activo');
  document.querySelectorAll('#escena-1 .contenido-subtab').forEach((c, i) => {
    c.classList.toggle('activo', i === indice);
  });
}

const infoEstados = {
  nuevo: {
    titulo: '1. Estado: Nuevo',
    desc: 'El programa acaba de abrirse. El sistema operativo crea su ficha PCB y prepara su espacio en memoria.'
  },
  listo: {
    titulo: '2. Estado: Listo',
    desc: 'Ya está cargado en memoria y espera en la fila a que el procesador (CPU) le dé un turno.'
  },
  ejecucion: {
    titulo: '3. Estado: En Ejecución',
    desc: 'Sus instrucciones están corriendo activamente dentro del procesador en este instante.'
  },
  bloqueado: {
    titulo: '4. Estado: Bloqueado (Espera)',
    desc: 'Se detiene temporalmente porque espera un archivo del disco, un clic o datos de internet.'
  },
  terminado: {
    titulo: '5. Estado: Terminado',
    desc: 'Concluyó su trabajo y el sistema operativo libera toda su memoria y recursos.'
  }
};

function cambiarEstado(clave, btn) {
  btn.parentElement.querySelectorAll('.btn-accion').forEach(b => b.classList.remove('seleccionado'));
  btn.classList.add('seleccionado');

  const colores = {
    nuevo: '#1e3a8a',
    listo: '#0369a1',
    ejecucion: '#14532d',
    bloqueado: '#78350f',
    terminado: '#7f1d1d'
  };

  Object.keys(infoEstados).forEach(k => {
    const caja = document.getElementById('est-' + k);
    caja.setAttribute('fill', k === clave ? colores[k] : '#16213b');
    caja.setAttribute('stroke', k === clave ? '#fbbf24' : '#334155');
    caja.setAttribute('stroke-width', k === clave ? '3' : '2');
  });

  document.getElementById('tarjeta-estado-actual').innerHTML = `
    <h4>${infoEstados[clave].titulo}</h4>
    <p>${infoEstados[clave].desc}</p>`;
}

function simularPausa(tipo, btn) {
  btn.parentElement.querySelectorAll('.btn-accion').forEach(b => b.classList.remove('seleccionado'));
  btn.classList.add('seleccionado');

  const caja = document.getElementById('caja-pausa-visual');
  if (tipo === 'interrupcion') {
    caja.innerHTML = `
      <p style="color:#fbbf24; font-weight:700; margin-bottom:8px;">⚡ Interrupción (Pausa rápida de CPU)</p>
      <p style="font-size:13.5px; color:#e2e8f0; line-height:1.55;">
        Ocurre cuando llega un aviso urgente (como presionar una tecla, terminar el tiempo de turno o recibir un dato de red).
        El sistema guarda el avance exacto en el PCB, atiende el aviso en milisegundos y luego retoma el proceso.
      </p>`;
  } else {
    caja.innerHTML = `
      <p style="color:#c084fc; font-weight:700; margin-bottom:8px;">⏸️ Suspensión (Pausa prolongada / Swap)</p>
      <p style="font-size:13.5px; color:#e2e8f0; line-height:1.55;">
        Si la memoria RAM se llena o el usuario pausa una tarea pesada, el sistema operativo saca temporalmente el proceso
        hacia el disco duro para liberar espacio y lo vuelve a cargar cuando haya lugar.
      </p>`;
  }
}

function simularConcurrencia(modo, btn) {
  btn.parentElement.querySelectorAll('.btn-accion').forEach(b => b.classList.remove('seleccionado'));
  btn.classList.add('seleccionado');

  const rec = document.getElementById('recurso-compartido');
  const txtRec = document.getElementById('txt-recurso-comp');
  const estado = document.getElementById('txt-estado-concurrencia');

  if (modo === 'carrera') {
    rec.setAttribute('fill', '#7f1d1d');
    rec.setAttribute('stroke', '#f87171');
    txtRec.textContent = '✖ DATO CORRUPTO (Choque A y B)';
    estado.innerHTML = '<h4>Sin Control (Condición de Carrera)</h4><p>El Proceso A y el Proceso B escriben al mismo tiempo sobre el mismo dato, causando errores o resultados mezclados.</p>';
  } else {
    rec.setAttribute('fill', '#14532d');
    rec.setAttribute('stroke', '#4ade80');
    txtRec.textContent = '🔒 PROTEGIDO (Turno A → luego B)';
    estado.innerHTML = '<h4>Con Sincronización (Mutex / Semáforo)</h4><p>Un candado lógico deja pasar primero al Proceso A; mientras trabaja, B espera en orden y el dato queda intacto.</p>';
  }
}

/* ==================== PESTAÑA 3: 2.6 Y 2.7 MEMORIA Y MEMORIA VIRTUAL ==================== */
let bloquesRAM = ['SO (Sistema)', 'Libre', 'Libre', 'Libre', 'Libre', 'Libre'];
let bloquesSwap = ['Libre', 'Libre', 'Libre', 'Libre'];
let contadorApps = 1;

function renderizarMemorias() {
  const contRam = document.getElementById('grid-ram');
  const contSwap = document.getElementById('grid-swap');
  if (!contRam || !contSwap) return;

  contRam.innerHTML = bloquesRAM.map((b, i) => {
    const cls = b === 'Libre' ? '' : (b.startsWith('SO') ? 'ocupado-so' : 'ocupado-app');
    return `<div class="bloque-mem ${cls}"><span>RAM ${i}</span><span>${b}</span></div>`;
  }).join('');

  contSwap.innerHTML = bloquesSwap.map((b, i) => {
    const cls = b === 'Libre' ? '' : 'ocupado-swap';
    return `<div class="bloque-mem ${cls}"><span>Disco ${i}</span><span>${b}</span></div>`;
  }).join('');

  const usadosRam = bloquesRAM.filter(x => x !== 'Libre').length;
  const usadosSwap = bloquesSwap.filter(x => x !== 'Libre').length;
  document.getElementById('lbl-ram-uso').textContent = `${usadosRam} / ${bloquesRAM.length} bloques`;
  document.getElementById('lbl-swap-uso').textContent = `${usadosSwap} / ${bloquesSwap.length} bloques`;
}

function cargarAppMemoria() {
  const nombre = `App ${contadorApps}`;
  const idxLibre = bloquesRAM.indexOf('Libre');

  if (idxLibre !== -1) {
    bloquesRAM[idxLibre] = nombre;
    contadorApps++;
    document.getElementById('badge-mem').textContent = 'ASIGNACIÓN RAM';
    document.getElementById('texto-mem').textContent = `Se asignó un bloque libre en la Memoria RAM física para "${nombre}".`;
  } else {
    // RAM llena -> usar Memoria Virtual (Swap)
    const idxSwap = bloquesSwap.indexOf('Libre');
    if (idxSwap !== -1) {
      const appMovida = bloquesRAM[1]; // Mueve la app más vieja (índice 1, respetando SO en 0)
      bloquesSwap[idxSwap] = appMovida + ' (Swap)';
      bloquesRAM[1] = nombre;
      contadorApps++;
      document.getElementById('badge-mem').textContent = 'MEMORIA VIRTUAL';
      document.getElementById('texto-mem').textContent = `RAM llena: el SO movió "${appMovida}" al Disco (Memoria Virtual) para abrir "${nombre}" sin cerrar nada.`;
    } else {
      document.getElementById('badge-mem').textContent = 'MEMORIA LLENA';
      document.getElementById('texto-mem').textContent = 'Tanto la RAM como la Memoria Virtual están llenas. Cierra una aplicación para liberar espacio.';
    }
  }
  renderizarMemorias();
}

function liberarAppMemoria() {
  let liberado = false;
  for (let i = bloquesSwap.length - 1; i >= 0; i--) {
    if (bloquesSwap[i] !== 'Libre') {
      bloquesSwap[i] = 'Libre';
      liberado = true;
      document.getElementById('badge-mem').textContent = 'LIBERADO';
      document.getElementById('texto-mem').textContent = 'Se liberó espacio en la Memoria Virtual (Disco).';
      break;
    }
  }
  if (!liberado) {
    for (let i = bloquesRAM.length - 1; i >= 1; i--) {
      if (bloquesRAM[i] !== 'Libre') {
        bloquesRAM[i] = 'Libre';
        liberado = true;
        document.getElementById('badge-mem').textContent = 'LIBERADO';
        document.getElementById('texto-mem').textContent = 'Se cerró la última aplicación y su bloque de RAM quedó disponible.';
        break;
      }
    }
  }
  renderizarMemorias();
}

/* ==================== PESTAÑA 4: 2.8 PAGINACIÓN Y SEGMENTACIÓN ==================== */
let modoEsquema = 'paginacion';

function cambiarEsquemaMemoria(tipo, btn) {
  modoEsquema = tipo;
  btn.parentElement.querySelectorAll('.btn-accion').forEach(b => {
    if (!b.classList.contains('btn-verde')) b.classList.remove('seleccionado');
  });
  btn.classList.add('seleccionado');

  document.getElementById('svg-paginacion').style.display = tipo === 'paginacion' ? 'block' : 'none';
  document.getElementById('svg-segmentacion').style.display = tipo === 'segmentacion' ? 'block' : 'none';

  const panel = document.getElementById('panel-guia-28');
  if (tipo === 'paginacion') {
    panel.innerHTML = `
      <h3>¿Cómo funciona la Paginación?</h3>
      <div class="tarjeta-guia resaltada">
        <h4>Bloques del Mismo Tamaño</h4>
        <p>Divide el programa en "páginas" iguales y la RAM en "marcos" del mismo tamaño.</p>
      </div>
      <div class="tarjeta-guia">
        <h4>Sin Huecos Desperdiciados</h4>
        <p>Las páginas pueden guardarse en cualquier marco libre; la Tabla de Páginas recuerda dónde quedó cada una.</p>
      </div>`;
  } else {
    panel.innerHTML = `
      <h3>¿Cómo funciona la Segmentación?</h3>
      <div class="tarjeta-guia resaltada">
        <h4>Bloques con Sentido Lógico</h4>
        <p>Divide el programa según su función real: Código, Datos y Pila, cada uno con el tamaño que necesita.</p>
      </div>
      <div class="tarjeta-guia">
        <h4>Tabla de Segmentos (Base + Límite)</h4>
        <p>Guarda dónde empieza cada segmento y cuánto mide para evitar que un proceso invada la memoria de otro.</p>
      </div>`;
  }
}

function simularTraduccion28() {
  if (modoEsquema === 'paginacion') {
    const p = document.getElementById('pag-resaltada');
    const t = document.getElementById('tab-pag-resaltada');
    const m = document.getElementById('marco-resaltado');
    p.setAttribute('stroke', '#fbbf24');
    t.setAttribute('stroke', '#fbbf24');
    m.setAttribute('stroke', '#4ade80');
    m.setAttribute('fill', '#14532d');
    document.getElementById('badge-28').textContent = 'TRADUCCIÓN OK';
    document.getElementById('texto-28').textContent = 'La Tabla de Páginas tradujo Página 1 directamente al Marco 3 físico en la RAM.';
  } else {
    const s = document.getElementById('seg-resaltado');
    const ts = document.getElementById('tab-seg-resaltada');
    const mr = document.getElementById('ram-seg-resaltado');
    s.setAttribute('stroke', '#fbbf24');
    ts.setAttribute('stroke', '#fbbf24');
    mr.setAttribute('stroke', '#4ade80');
    mr.setAttribute('fill', '#14532d');
    document.getElementById('badge-28').textContent = 'PROTECCIÓN OK';
    document.getElementById('texto-28').textContent = 'El segmento "Datos" fue ubicado en su dirección Base validando que no rebase su Límite.';
  }
}

/* Inicialización */
renderizarMemorias();