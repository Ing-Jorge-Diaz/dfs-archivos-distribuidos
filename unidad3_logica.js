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

function cambiarSubTab(idContenedor, indice, btn) {
  const seccion = document.getElementById(idContenedor);
  seccion.querySelectorAll('.sub-tab').forEach(b => b.classList.remove('activo'));
  btn.classList.add('activo');
  seccion.querySelectorAll('.contenido-subtab').forEach((c, i) => {
    c.classList.toggle('activo', i === indice);
  });
}

/* ==================== PESTAÑA 1: 3.1 TIPOS Y 3.2 ACCESO ==================== */
const datosTiposArchivo = {
  regular: {
    titulo: 'Archivos Regulares (Texto y Binarios)',
    desc: 'Contienen los datos del usuario: documentos (.pdf, .docx), código fuente, fotos o ejecutables. El sistema los guarda como secuencias de bytes.'
  },
  directorio: {
    titulo: 'Directorios (Carpetas)',
    desc: 'Son archivos especiales del sistema cuya función es organizar y apuntar a otros archivos y subcarpetas.'
  },
  dispositivo: {
    titulo: 'Archivos Especiales de Dispositivo',
    desc: 'Representan hardware físico (impresora, teclado, discos) como si fueran archivos para leer o escribir en ellos fácilmente.'
  }
};

function mostrarTipoArchivo(clave, btn) {
  btn.parentElement.querySelectorAll('.btn-accion').forEach(b => b.classList.remove('seleccionado'));
  btn.classList.add('seleccionado');

  ['regular', 'directorio', 'dispositivo'].forEach(k => {
    const el = document.getElementById('tipo-' + k);
    el.setAttribute('stroke', k === clave ? '#fbbf24' : '#334155');
    el.setAttribute('stroke-width', k === clave ? '3' : '2');
  });

  const info = datosTiposArchivo[clave];
  document.getElementById('tarjeta-tipo-actual').innerHTML = `<h4>${info.titulo}</h4><p>${info.desc}</p>`;
}

let temporizadorAcceso = null;

function simularAccesoArchivo(modo, btn) {
  if (temporizadorAcceso) clearInterval(temporizadorAcceso);
  btn.parentElement.querySelectorAll('.btn-accion').forEach(b => b.classList.remove('seleccionado'));
  btn.classList.add('seleccionado');

  for (let i = 1; i <= 4; i++) {
    const b = document.getElementById('reg-' + i);
    b.setAttribute('fill', '#16213b');
    b.setAttribute('stroke', '#334155');
  }

  const badge = document.getElementById('badge-acceso');
  const txt = document.getElementById('texto-acceso');

  if (modo === 'secuencial') {
    badge.textContent = 'SECUENCIAL';
    txt.textContent = 'Buscando Registro 4: debe leer obligatoriamente en orden desde el 1, pasando por 2 y 3.';
    let paso = 1;
    temporizadorAcceso = setInterval(() => {
      const b = document.getElementById('reg-' + paso);
      b.setAttribute('fill', paso === 4 ? '#14532d' : '#78350f');
      b.setAttribute('stroke', paso === 4 ? '#4ade80' : '#fbbf24');
      paso++;
      if (paso > 4) clearInterval(temporizadorAcceso);
    }, 650);
  } else {
    badge.textContent = 'DIRECTO / INDEXADO';
    txt.textContent = 'Buscando Registro 4: consulta el índice en memoria y salta directo al bloque 4 sin recorrer los anteriores.';
    const b4 = document.getElementById('reg-4');
    b4.setAttribute('fill', '#14532d');
    b4.setAttribute('stroke', '#4ade80');
  }
}

/* ==================== PESTAÑA 2: 3.3 DIRECTORIOS Y 3.4 ESPACIO LIBRE ==================== */
function seleccionarRutaDir(ruta, tipo, ubicacion, el) {
  document.querySelectorAll('.item-ruta').forEach(i => i.classList.remove('activo'));
  el.classList.add('activo');
  document.getElementById('detalle-dir').innerHTML = `
    <h4>Ruta Absoluta: ${ruta}</h4>
    <p><b>Tipo:</b> ${tipo}<br/><b>Ubicación Física:</b> ${ubicacion}</p>`;
}

let mapaSectores = [1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];

function renderizarSectores() {
  const cont = document.getElementById('grid-sectores');
  if (!cont) return;

  cont.innerHTML = mapaSectores.map((val, i) => {
    const cls = val === 0 ? '' : (val === 1 ? 'ocupado-so' : 'ocupado-usr');
    const etiqueta = val === 0 ? '0 (Libre)' : (val === 1 ? '1 (SO)' : '1 (App)');
    return `<div class="sector-disco ${cls}"><span>S${i}</span><span>${etiqueta}</span></div>`;
  }).join('');

  const cadenaBits = mapaSectores.map(v => (v === 0 ? '0' : '1')).join(' ');
  const libres = mapaSectores.filter(v => v === 0).length;
  document.getElementById('txt-bitmap').textContent = `Bitmap: [ ${cadenaBits} ]`;
  document.getElementById('txt-libres').textContent = `${libres} sectores libres`;
}

function guardarEnDisco() {
  let puestos = 0;
  for (let i = 0; i < mapaSectores.length && puestos < 3; i++) {
    if (mapaSectores[i] === 0) {
      mapaSectores[i] = 2;
      puestos++;
    }
  }
  document.getElementById('badge-espacio').textContent = puestos > 0 ? 'ASIGNADO' : 'DISCO LLENO';
  document.getElementById('texto-espacio').textContent = puestos > 0
    ? `Se marcaron ${puestos} sectores con "1" en el Mapa de Bits para guardar el nuevo archivo.`
    : 'No hay suficientes sectores en "0" (libres). Borra un archivo para liberar espacio.';
  renderizarSectores();
}

function borrarDeDisco() {
  let quitados = 0;
  for (let i = mapaSectores.length - 1; i >= 2 && quitados < 3; i--) {
    if (mapaSectores[i] === 2) {
      mapaSectores[i] = 0;
      quitados++;
    }
  }
  document.getElementById('badge-espacio').textContent = 'LIBERADO';
  document.getElementById('texto-espacio').textContent = quitados > 0
    ? `Se regresaron ${quitados} sectores a "0" en el Mapa de Bits; el espacio ya está disponible de nuevo.`
    : 'Solo quedan los sectores protegidos del Sistema Operativo (S0 y S1).';
  renderizarSectores();
}

/* ==================== PESTAÑA 3: 3.5 DISPOSITIVOS Y 3.6 OPERACIONES E/S ==================== */
function mostrarCategoriaES(tipo, btn) {
  btn.parentElement.querySelectorAll('.btn-accion').forEach(b => b.classList.remove('seleccionado'));
  btn.classList.add('seleccionado');

  const cBloque = document.getElementById('caja-es-bloque');
  const cCar = document.getElementById('caja-es-caracter');

  cBloque.setAttribute('stroke', tipo === 'bloque' ? '#fbbf24' : '#334155');
  cCar.setAttribute('stroke', tipo === 'caracter' ? '#fbbf24' : '#334155');

  const panel = document.getElementById('tarjeta-es-cat');
  if (tipo === 'bloque') {
    panel.innerHTML = '<h4>Dispositivos de Bloque</h4><p>Guardan y transfieren información en paquetes de tamaño fijo (ej. Disco Duro, SSD, memoria USB) permitiendo acceso directo.</p>';
  } else {
    panel.innerHTML = '<h4>Dispositivos de Caracteres</h4><p>Envían o reciben un flujo continuo de datos sin estructura de bloques fija (ej. Teclado, Mouse, Impresora, Red).</p>';
  }
}

function simularOperacionES(metodo, btn) {
  btn.parentElement.querySelectorAll('.btn-accion').forEach(b => b.classList.remove('seleccionado'));
  btn.classList.add('seleccionado');

  const linCpu = document.getElementById('lin-es-cpu');
  const linDma = document.getElementById('lin-es-dma');
  const barraCpu = document.getElementById('barra-uso-cpu');
  const lblCpu = document.getElementById('lbl-uso-cpu');
  const badge = document.getElementById('badge-op-es');
  const txt = document.getElementById('texto-op-es');

  if (metodo === 'programada') {
    linCpu.setAttribute('stroke', '#f87171');
    linDma.setAttribute('stroke', '#334155');
    barraCpu.style.width = '95%';
    barraCpu.style.background = '#ef4444';
    lblCpu.textContent = '95% (CPU bloqueado esperando)';
    badge.textContent = 'E/S PROGRAMADA';
    txt.textContent = 'El CPU pregunta constantemente al dispositivo si ya terminó, desperdiciando tiempo de procesamiento.';
  } else if (metodo === 'interrupcion') {
    linCpu.setAttribute('stroke', '#fbbf24');
    linDma.setAttribute('stroke', '#334155');
    barraCpu.style.width = '40%';
    barraCpu.style.background = '#f59e0b';
    lblCpu.textContent = '40% (CPU libre hasta el aviso)';
    badge.textContent = 'POR INTERRUPCIONES';
    txt.textContent = 'El CPU lanza la orden y sigue trabajando; el dispositivo avisa con una interrupción cuando los datos están listos.';
  } else {
    linCpu.setAttribute('stroke', '#334155');
    linDma.setAttribute('stroke', '#4ade80');
    barraCpu.style.width = '12%';
    barraCpu.style.background = '#10b981';
    lblCpu.textContent = '12% (Transferencia directa a RAM)';
    badge.textContent = 'DMA (ACCESO DIRECTO)';
    txt.textContent = 'Un controlador DMA mueve los bloques directamente entre el disco y la RAM sin molestar al CPU.';
  }
}

/* ==================== PESTAÑA 4: 3.7 ALMACENAMIENTO INTERMEDIO (BUFFERING) ==================== */
let timerBuffer = null;

function simularBuffer(modo, btn) {
  if (timerBuffer) clearInterval(timerBuffer);
  btn.parentElement.querySelectorAll('.btn-accion').forEach(b => b.classList.remove('seleccionado'));
  btn.classList.add('seleccionado');

  const cajaBuf = document.getElementById('caja-buffer-ram');
  const txtBuf = document.getElementById('txt-buffer-estado');
  const txtCpu = document.getElementById('txt-buf-cpu');
  const barra = document.getElementById('barra-llenado-buf');
  const lbl = document.getElementById('lbl-llenado-buf');
  const badge = document.getElementById('badge-buf');
  const desc = document.getElementById('texto-buf');

  if (modo === 'sin') {
    cajaBuf.setAttribute('stroke', '#ef4444');
    cajaBuf.setAttribute('fill', '#2a1219');
    txtBuf.textContent = 'DESACTIVADO (Paso directo)';
    txtCpu.textContent = '⏸️ CPU frenado esperando';
    barra.style.width = '0%';
    lbl.textContent = '0% (Sin amortiguador)';
    badge.textContent = 'SIN BUFFER';
    desc.textContent = 'Como la impresora o el disco son mucho más lentos que el CPU, el sistema se queda congelado esperando cada dato.';
  } else {
    cajaBuf.setAttribute('stroke', '#34d399');
    cajaBuf.setAttribute('fill', '#064e3b');
    txtCpu.textContent = '⚡ CPU libre trabajando';
    badge.textContent = modo === 'doble' ? 'DOBLE BUFFER' : 'CON BUFFER / SPOOL';
    desc.textContent = modo === 'doble'
      ? 'Doble Búfer: mientras el dispositivo vacía el Búfer 1, el CPU ya está llenando el Búfer 2 sin pausas.'
      : 'El CPU deja rápido los datos en el Búfer en RAM y queda libre; el dispositivo los va leyendo a su propio ritmo.';

    let pct = 20;
    barra.style.width = pct + '%';
    lbl.textContent = pct + '% lleno';
    txtBuf.textContent = 'Absorbiendo datos...';

    timerBuffer = setInterval(() => {
      pct += 20;
      if (pct > 100) pct = 40;
      barra.style.width = pct + '%';
      lbl.textContent = pct + '% (Flujo continuo)';
      txtBuf.textContent = pct >= 80 ? 'Vaciando hacia dispositivo' : 'Recibiendo del CPU';
    }, 900);
  }
}

/* Inicialización */
renderizarSectores();