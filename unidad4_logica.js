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

function cambiarSubTab(idSeccion, indice, btn) {
  const seccion = document.getElementById(idSeccion);
  seccion.querySelectorAll('.sub-tab').forEach(b => b.classList.remove('activo'));
  btn.classList.add('activo');
  seccion.querySelectorAll('.contenido-subtab').forEach((c, i) => {
    c.classList.toggle('activo', i === indice);
  });
}

/* ==================== PESTAÑA 1: LOCAL VS. DISTRIBUIDO ==================== */
let modoP1 = 'distribuido';
let falloP1Activo = false;

function compararArquitectura(modo, btn) {
  modoP1 = modo;
  falloP1Activo = false;
  restaurarP1();
  btn.parentElement.querySelectorAll('.btn-accion').forEach(b => {
    if (!b.classList.contains('btn-rojo')) b.classList.remove('seleccionado');
  });
  btn.classList.add('seleccionado');

  document.getElementById('svg-dist').style.display = modo === 'distribuido' ? 'block' : 'none';
  document.getElementById('svg-local').style.display = modo === 'local' ? 'block' : 'none';

  document.getElementById('badge-p1').textContent = modo === 'distribuido' ? 'DISTRIBUIDO' : 'LOCAL (BLOQUE 1)';
  document.getElementById('texto-p1').textContent = modo === 'distribuido'
    ? 'Varios equipos colaboran en red y ante el usuario se ven como una sola computadora unificada.'
    : 'Un solo Sistema Operativo controla un único CPU, una RAM y un disco físico.';
}

function restaurarP1() {
  document.getElementById('caja-pc-local').setAttribute('stroke', '#38bdf8');
  document.getElementById('caja-pc-local').setAttribute('fill', '#132a3e');
  document.getElementById('txt-pc-local').textContent = '● Operando (1 solo punto de falla)';
  document.getElementById('txt-pc-local').setAttribute('fill', '#86efac');

  document.getElementById('caja-n2-p1').setAttribute('stroke', '#4ade80');
  document.getElementById('caja-n2-p1').setAttribute('fill', '#132a3e');
  document.getElementById('txt-n2-p1').textContent = '● EN LÍNEA';
  document.getElementById('txt-n2-p1').setAttribute('fill', '#86efac');
}

function simularFalloP1() {
  falloP1Activo = !falloP1Activo;
  if (!falloP1Activo) {
    restaurarP1();
    document.getElementById('badge-p1').textContent = 'NORMAL';
    document.getElementById('texto-p1').textContent = 'Equipos restaurados en operación normal.';
    return;
  }

  if (modoP1 === 'local') {
    document.getElementById('caja-pc-local').setAttribute('stroke', '#ef4444');
    document.getElementById('caja-pc-local').setAttribute('fill', '#2a1219');
    document.getElementById('txt-pc-local').textContent = '✖ SISTEMA DETENIDO POR COMPLETO';
    document.getElementById('txt-pc-local').setAttribute('fill', '#fca5a5');
    document.getElementById('badge-p1').textContent = 'FALLO TOTAL';
    document.getElementById('texto-p1').textContent = 'En un sistema local, si falla el equipo se detienen todos los procesos y el acceso a los archivos.';
  } else {
    document.getElementById('caja-n2-p1').setAttribute('stroke', '#ef4444');
    document.getElementById('caja-n2-p1').setAttribute('fill', '#2a1219');
    document.getElementById('txt-n2-p1').textContent = '✖ CAÍDO (N1 y N3 siguen)';
    document.getElementById('txt-n2-p1').setAttribute('fill', '#fca5a5');
    document.getElementById('badge-p1').textContent = 'TOLERANCIA OK';
    document.getElementById('texto-p1').textContent = 'Aunque caiga el Nodo 2, los Nodos 1 y 3 absorben el trabajo y el usuario no pierde el servicio.';
  }
}

/* ==================== PESTAÑA 2: 4.1 PROCESOS DISTRIBUIDOS ==================== */
let procesosN1 = ['P-101'];
let procesosN2 = [];
let consecutivoProc = 102;

function renderizarCargaP2() {
  const carga1 = Math.min(procesosN1.length * 28, 100);
  const carga2 = Math.min(procesosN2.length * 28, 100);

  document.getElementById('cpu-n1-val').textContent = `${carga1}% CPU`;
  document.getElementById('barra-n1-p2').style.width = `${carga1}%`;
  document.getElementById('barra-n1-p2').style.background = carga1 >= 80 ? '#ef4444' : 'linear-gradient(90deg, #38bdf8, #4ade80)';

  document.getElementById('cpu-n2-val').textContent = `${carga2}% CPU`;
  document.getElementById('barra-n2-p2').style.width = `${carga2}%`;
  document.getElementById('barra-n2-p2').style.background = carga2 >= 80 ? '#ef4444' : 'linear-gradient(90deg, #a855f7, #38bdf8)';

  document.getElementById('lista-p-n1').innerHTML = procesosN1.length
    ? procesosN1.map(p => `<span class="etiqueta-proc">${p}</span>`).join('')
    : '<span style="color:#64748b; font-size:12px;">Sin procesos activos</span>';

  document.getElementById('lista-p-n2').innerHTML = procesosN2.length
    ? procesosN2.map(p => `<span class="etiqueta-proc migrado">${p}</span>`).join('')
    : '<span style="color:#64748b; font-size:12px;">Disponible para recibir carga</span>';
}

function agregarCargaNodo() {
  if (procesosN1.length >= 4) {
    document.getElementById('badge-p2').textContent = 'SATURADO';
    document.getElementById('texto-p2').textContent = 'Nodo 1 está saturado. Presiona "⇄ Migrar Proceso" para balancear la carga hacia el Nodo 2.';
    return;
  }
  const nuevo = `P-${consecutivoProc++}`;
  procesosN1.push(nuevo);
  document.getElementById('badge-p2').textContent = 'CARGA EN NODO 1';
  document.getElementById('texto-p2').textContent = `Se lanzó ${nuevo} en Nodo 1. En un sistema local no habría adónde moverlo si se satura.`;
  renderizarCargaP2();
}

function migrarProcesoP2() {
  if (procesosN1.length <= 1) {
    document.getElementById('badge-p2').textContent = 'BALANCEADO';
    document.getElementById('texto-p2').textContent = 'Agrega más procesos al Nodo 1 para observar la migración por red.';
    return;
  }
  const movido = procesosN1.pop();
  procesosN2.push(`${movido} (Migrado)`);
  document.getElementById('badge-p2').textContent = 'MIGRACIÓN OK';
  document.getElementById('texto-p2').textContent = `El planificador envió el estado (PCB) de ${movido} por red hacia Nodo 2 para equilibrar ambos equipos.`;
  renderizarCargaP2();
}

function reiniciarCargaP2() {
  procesosN1 = ['P-101'];
  procesosN2 = [];
  consecutivoProc = 102;
  document.getElementById('badge-p2').textContent = 'BALANCEO 4.1';
  document.getElementById('texto-p2').textContent = 'Agrega procesos al Nodo 1 para saturarlo y luego migra tareas al Nodo 2.';
  renderizarCargaP2();
}

/* ==================== PESTAÑA 3: 4.2 ARCHIVOS DISTRIBUIDOS ==================== */
let archivoGuardadoP3 = false;
let nodo2CaidoP3 = false;

function guardarArchivoP3() {
  archivoGuardadoP3 = true;
  nodo2CaidoP3 = false;

  document.getElementById('n2-box-p3').setAttribute('stroke', '#4ade80');
  document.getElementById('n2-box-p3').setAttribute('fill', '#131e38');
  document.getElementById('n2-tit-p3').textContent = 'Nodo 2 (En línea)';

  document.getElementById('n1-arch-p3').setAttribute('fill', '#14532d');
  document.getElementById('n1-arch-p3').setAttribute('stroke', '#4ade80');
  document.getElementById('n1-arch-txt').textContent = 'F1 (Primario) + F2 (Réplica)';

  document.getElementById('n2-arch-p3').setAttribute('fill', '#14532d');
  document.getElementById('n2-arch-p3').setAttribute('stroke', '#4ade80');
  document.getElementById('n2-arch-txt').textContent = 'F2 (Primario) + F1 (Réplica)';

  document.getElementById('cli-p3-txt').textContent = 'Ruta global: /red/proyecto.pdf (Sincronizado)';
  document.getElementById('badge-p3').textContent = 'REPLICADO';
  document.getElementById('texto-p3').textContent = 'El archivo se fragmentó en F1 y F2 y se guardaron réplicas cruzadas en ambos nodos.';
}

function apagarNodo2P3() {
  if (!archivoGuardadoP3) guardarArchivoP3();
  nodo2CaidoP3 = true;

  document.getElementById('n2-box-p3').setAttribute('stroke', '#ef4444');
  document.getElementById('n2-box-p3').setAttribute('fill', '#2a1219');
  document.getElementById('n2-tit-p3').textContent = 'Nodo 2 (APAGADO)';
  document.getElementById('n2-arch-p3').setAttribute('fill', '#7f1d1d');
  document.getElementById('n2-arch-txt').textContent = 'Sin conexión';

  document.getElementById('n1-arch-p3').setAttribute('fill', '#78350f');
  document.getElementById('n1-arch-p3').setAttribute('stroke', '#fbbf24');
  document.getElementById('n1-arch-txt').textContent = 'F1 + F2 (Réplica promovida)';

  document.getElementById('badge-p3').textContent = 'NODO CAÍDO';
  document.getElementById('texto-p3').textContent = 'Se apagó el Nodo 2, pero Nodo 1 promueve su réplica F2 para mantener el archivo completo.';
}

function leerArchivoP3() {
  if (!archivoGuardadoP3) {
    document.getElementById('badge-p3').textContent = 'AVISO';
    document.getElementById('texto-p3').textContent = 'Primero presiona "1. Guardar Archivo" para probar la lectura distribuida.';
    return;
  }
  document.getElementById('cli-p3-txt').textContent = nodo2CaidoP3
    ? '✅ Leído 100% desde Nodo 1 (Transparente al usuario)'
    : '✅ Lectura paralela desde Nodo 1 y Nodo 2';
  document.getElementById('badge-p3').textContent = 'LECTURA OK';
  document.getElementById('texto-p3').textContent = nodo2CaidoP3
    ? 'A pesar de la falla, el usuario abrió /red/proyecto.pdf completo sin notar que faltaba un servidor.'
    : 'El sistema entregó F1 y F2 en paralelo desde ambos equipos con total transparencia.';
}

/* ==================== PESTAÑA 4: INTEGRACIÓN 4.1 + 4.2 EN VIVO ==================== */
let timersP4 = [];

function limpiarTimersP4() {
  timersP4.forEach(t => clearTimeout(t));
  timersP4 = [];
}

function agregarLogP4(etiqueta, mensaje, clase = 'log-info') {
  const consola = document.getElementById('consola-p4');
  const hora = new Date().toTimeString().split(' ')[0];
  const div = document.createElement('div');
  div.className = 'linea-log';
  div.innerHTML = `<span class="log-hora">[${hora}] [${etiqueta}]</span> <span class="${clase}">${mensaje}</span>`;
  consola.appendChild(div);
  consola.scrollTop = consola.scrollHeight;
}

function reiniciarEscenarioIntegrado() {
  limpiarTimersP4();
  document.getElementById('badge-p4').textContent = 'LISTO';
  document.getElementById('texto-p4').textContent = 'Presiona "▶ Ejecutar Integración 4.1 + 4.2" para ver cómo colaboran procesos y archivos distribuidos.';

  document.getElementById('box-int-n1').setAttribute('stroke', '#38bdf8');
  document.getElementById('box-int-n1').setAttribute('fill', '#131e38');
  document.getElementById('tit-int-n1').textContent = 'NOD-0001 (En línea)';
  document.getElementById('proc-int-n1').textContent = 'Proceso: En espera';
  document.getElementById('arch-int-n1').textContent = 'DFS: /red/datos.csv (F1 + F2)';

  document.getElementById('box-int-n2').setAttribute('stroke', '#4ade80');
  document.getElementById('box-int-n2').setAttribute('fill', '#131e38');
  document.getElementById('tit-int-n2').textContent = 'NOD-0002 (En línea)';
  document.getElementById('proc-int-n2').textContent = 'Proceso: Libre';
  document.getElementById('arch-int-n2').textContent = 'DFS: /red/datos.csv (Réplica)';

  document.getElementById('flecha-mig-p4').setAttribute('stroke', '#334155');
  document.getElementById('consola-p4').innerHTML = `
    <div class="linea-log"><span class="log-hora">[INIT]</span> <span class="log-info">Clúster listo para demostrar integración 4.1 + 4.2.</span></div>`;
}

function ejecutarEscenarioIntegrado() {
  reiniciarEscenarioIntegrado();

  // Paso 1: Arranca proceso en Nodo 1 leyendo archivo DFS
  document.getElementById('badge-p4').textContent = 'PASO 1 / 4';
  document.getElementById('texto-p4').textContent = '4.1 + 4.2: El proceso P-101 inicia en Nodo 1 y abre el archivo compartido /red/datos.csv.';
  document.getElementById('proc-int-n1').textContent = '⚡ Corriendo: P-101 (40%)';
  agregarLogP4('4.1', 'Proceso P-101 iniciado en NOD-0001.', 'log-info');
  agregarLogP4('4.2', 'P-101 abre /red/datos.csv usando el espacio de nombres global.', 'log-ok');

  // Paso 2: Sobrecarga en Nodo 1
  timersP4.push(setTimeout(() => {
    document.getElementById('badge-p4').textContent = 'PASO 2 / 4';
    document.getElementById('texto-p4').textContent = 'Alerta: Nodo 1 se sobrecarga al 95% de CPU. El planificador distribuido decide mover P-101.';
    document.getElementById('box-int-n1').setAttribute('stroke', '#ef4444');
    document.getElementById('box-int-n1').setAttribute('fill', '#2a1219');
    document.getElementById('tit-int-n1').textContent = 'NOD-0001 (SOBRECARGADO)';
    agregarLogP4('ALERTA', 'NOD-0001 al 95% de CPU. Solicitando migración.', 'log-alerta');
  }, 2000));

  // Paso 3: Migración del proceso (4.1)
  timersP4.push(setTimeout(() => {
    document.getElementById('badge-p4').textContent = 'PASO 3 / 4';
    document.getElementById('texto-p4').textContent = '4.1 en acción: Se migra el PCB y estado de P-101 por red hacia Nodo 2 sin perder su avance.';
    document.getElementById('flecha-mig-p4').setAttribute('stroke', '#fbbf24');
    document.getElementById('proc-int-n1').textContent = 'Proceso: Liberado (Migrado)';
    document.getElementById('proc-int-n2').textContent = '⚡ Corriendo: P-101 (Reanudado)';
    agregarLogP4('4.1', 'Migración completada: P-101 reanudado en NOD-0002.', 'log-warn');
  }, 4200));

  // Paso 4: Lectura transparente del archivo en Nodo 2 (4.2)
  timersP4.push(setTimeout(() => {
    document.getElementById('badge-p4').textContent = 'PASO 4 / 4';
    document.getElementById('texto-p4').textContent = '4.2 en acción: En Nodo 2, P-101 sigue leyendo /red/datos.csv desde la réplica local y termina al 100%.';
    document.getElementById('box-int-n2').setAttribute('stroke', '#4ade80');
    document.getElementById('proc-int-n2').textContent = '✅ P-101 Finalizado (100%)';
    document.getElementById('arch-int-n2').textContent = 'DFS: Lectura local OK ✓';
    agregarLogP4('4.2', 'P-101 accedió a la misma ruta /red/datos.csv en NOD-0002.', 'log-ok');
    agregarLogP4('FIN', 'Integración exitosa: transparencia total para el usuario.', 'log-ok');
  }, 6400));
}

/* Inicialización */
renderizarCargaP2();