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

/* ==================== PESTAÑA 4: INTEGRACIÓN REALISTA (4 BLOQUES) ==================== */
let timersP4 = [];
let intervalosP4 = [];
let pasoActualP4 = 0;

function limpiarAnimacionesP4() {
  timersP4.forEach(t => clearTimeout(t));
  intervalosP4.forEach(iv => clearInterval(iv));
  timersP4 = [];
  intervalosP4 = [];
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

function encenderBloques(listaIds) {
  ['chip-b1', 'chip-b2', 'chip-b3', 'chip-b4'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.toggle('encendido', listaIds.includes(id));
  });
}

function moverCapsulaPCB(x1, y1, x2, y2, duracionMs) {
  const cap = document.getElementById('capsula-pcb-viajera');
  cap.style.display = 'block';
  const pasos = 45;
  let i = 0;
  const iv = setInterval(() => {
    i++;
    const t = i / pasos;
    const cx = x1 + (x2 - x1) * t;
    const cy = y1 + (y2 - y1) * t;
    cap.setAttribute('transform', `translate(${cx}, ${cy})`);
    if (i >= pasos) {
      clearInterval(iv);
      cap.style.display = 'none';
    }
  }, duracionMs / pasos);
  intervalosP4.push(iv);
}

function moverPulsoDatosP4(x1, y1, x2, y2, color, duracionMs) {
  const c = document.getElementById('pulso-datos-p4');
  c.setAttribute('fill', color);
  c.style.display = 'block';
  const pasos = 36;
  let i = 0;
  const iv = setInterval(() => {
    i++;
    const t = i / pasos;
    c.setAttribute('cx', x1 + (x2 - x1) * t);
    c.setAttribute('cy', y1 + (y2 - y1) * t);
    if (i >= pasos) {
      clearInterval(iv);
      c.style.display = 'none';
    }
  }, duracionMs / pasos);
  intervalosP4.push(iv);
}

function reiniciarEscenarioIntegrado() {
  limpiarAnimacionesP4();
  pasoActualP4 = 0;
  encenderBloques([]);

  document.getElementById('capsula-pcb-viajera').style.display = 'none';
  document.getElementById('pulso-datos-p4').style.display = 'none';

  document.getElementById('badge-p4').textContent = 'LISTO';
  document.getElementById('texto-p4').textContent = 'Usa "▶ Reproducir Completo" o "⏭ Siguiente Paso" para demostrar cómo se integran los 4 bloques.';

  document.getElementById('txt-laptop-estado').textContent = 'Ruta: /red/datos.csv · Esperando inicio';
  document.getElementById('barra-prog-laptop').setAttribute('width', '0');
  document.getElementById('txt-prog-laptop').textContent = '0%';

  // Reset Nodo 1
  document.getElementById('chasis-n1').setAttribute('stroke', '#38bdf8');
  document.getElementById('chasis-n1').setAttribute('fill', '#111c34');
  document.getElementById('led-n1').setAttribute('fill', '#4ade80');
  document.getElementById('tit-n1').textContent = 'NOD-0001 (192.168.1.10)';
  document.getElementById('txt-cpu-n1').textContent = 'CPU: 15%';
  document.getElementById('txt-cpu-n1').setAttribute('fill', '#4ade80');
  document.getElementById('bar-cpu-n1').setAttribute('width', '37');
  document.getElementById('bar-cpu-n1').setAttribute('fill', '#38bdf8');
  document.getElementById('rect-proc-n1').setAttribute('fill', '#0f172a');
  document.getElementById('rect-proc-n1').setAttribute('stroke', '#334155');
  document.getElementById('txt-proc-n1').textContent = 'RAM Libre (Esperando proceso)';
  document.getElementById('txt-proc-n1').setAttribute('fill', '#64748b');

  // Reset Nodo 2
  document.getElementById('chasis-n2').setAttribute('stroke', '#4ade80');
  document.getElementById('txt-cpu-n2').textContent = 'CPU: 12%';
  document.getElementById('bar-cpu-n2').setAttribute('width', '30');
  document.getElementById('rect-proc-n2').setAttribute('fill', '#0f172a');
  document.getElementById('rect-proc-n2').setAttribute('stroke', '#334155');
  document.getElementById('txt-proc-n2').textContent = 'RAM Libre (Disponible)';
  document.getElementById('txt-proc-n2').setAttribute('fill', '#64748b');

  // Reset puentes y SSD
  document.getElementById('bus-mig-p4').setAttribute('stroke', '#334155');
  document.getElementById('ssd-n1-f1').setAttribute('stroke', '#34d399');
  document.getElementById('ssd-n2-f1').setAttribute('stroke', '#38bdf8');

  document.getElementById('consola-p4').innerHTML = `
    <div class="linea-log"><span class="log-hora">[INIT]</span> <span class="log-info">Clúster listo para demostrar la integración de los 4 bloques.</span></div>`;
}

function aplicarPasoIntegrado(numeroPaso) {
  if (numeroPaso === 1) {
    // PASO 1: B1 + B2 -> Usuario lanza app y se crea PCB en Nodo 1
    encenderBloques(['chip-b1', 'chip-b2']);
    document.getElementById('badge-p4').textContent = 'PASO 1 / 5';
    document.getElementById('texto-p4').textContent = 'B1 + B2: El usuario abre la app en su laptop; NOD-0001 crea el proceso P-101 con su PCB en RAM y le asigna CPU.';
    document.getElementById('txt-laptop-estado').textContent = 'Procesando /red/datos.csv...';
    document.getElementById('barra-prog-laptop').setAttribute('width', '43');
    document.getElementById('txt-prog-laptop').textContent = '25%';

    document.getElementById('txt-cpu-n1').textContent = 'CPU: 42%';
    document.getElementById('bar-cpu-n1').setAttribute('width', '104');
    document.getElementById('rect-proc-n1').setAttribute('fill', '#1e3a8a');
    document.getElementById('rect-proc-n1').setAttribute('stroke', '#60a5fa');
    document.getElementById('txt-proc-n1').textContent = '⚡ P-101 [PCB + RAM] · Ejecutando';
    document.getElementById('txt-proc-n1').setAttribute('fill', '#ffffff');

    moverPulsoDatosP4(370, 100, 175, 250, '#38bdf8', 1100);
    agregarLogP4('B1+B2', 'Usuario lanzó la app. P-101 creado en RAM de NOD-0001.', 'log-info');

  } else if (numeroPaso === 2) {
    // PASO 2: B3 + B4 (4.2) -> Lectura del archivo desde SSD local
    encenderBloques(['chip-b3', 'chip-b4']);
    document.getElementById('badge-p4').textContent = 'PASO 2 / 5';
    document.getElementById('texto-p4').textContent = 'B3 + 4.2: P-101 lee /red/datos.csv directamente desde el SSD (Bloques F1 y F2 sincronizados por el DFS).';
    document.getElementById('barra-prog-laptop').setAttribute('width', '86');
    document.getElementById('txt-prog-laptop').textContent = '50%';
    document.getElementById('ssd-n1-f1').setAttribute('stroke', '#fbbf24');

    moverPulsoDatosP4(110, 355, 175, 270, '#4ade80', 1100);
    agregarLogP4('B3+4.2', 'Lectura directa de F1 y F2 desde el SSD de NOD-0001.', 'log-ok');

  } else if (numeroPaso === 3) {
    // PASO 3: Sobrecarga en Nodo 1
    encenderBloques(['chip-b2', 'chip-b4']);
    document.getElementById('badge-p4').textContent = 'PASO 3 / 5';
    document.getElementById('texto-p4').textContent = 'Alerta: Llegan otras tareas y NOD-0001 se satura al 96% de CPU. El planificador ordena migrar P-101.';
    document.getElementById('chasis-n1').setAttribute('stroke', '#ef4444');
    document.getElementById('chasis-n1').setAttribute('fill', '#26111a');
    document.getElementById('led-n1').setAttribute('fill', '#ef4444');
    document.getElementById('tit-n1').textContent = 'NOD-0001 (SATURADO 🔥)';
    document.getElementById('txt-cpu-n1').textContent = 'CPU: 96%!';
    document.getElementById('txt-cpu-n1').setAttribute('fill', '#f87171');
    document.getElementById('bar-cpu-n1').setAttribute('width', '236');
    document.getElementById('bar-cpu-n1').setAttribute('fill', '#ef4444');

    agregarLogP4('ALERTA', 'NOD-0001 saturado al 96% de CPU. Solicitando balanceo.', 'log-alerta');

  } else if (numeroPaso === 4) {
    // PASO 4: B4 (4.1) -> Migración visual de la cápsula PCB por la red
    encenderBloques(['chip-b2', 'chip-b4']);
    document.getElementById('badge-p4').textContent = 'PASO 4 / 5';
    document.getElementById('texto-p4').textContent = '4.1 en acción: La cápsula PCB de P-101 viaja por red hacia NOD-0002; Nodo 1 se libera y Nodo 2 retoma el proceso.';
    document.getElementById('bus-mig-p4').setAttribute('stroke', '#fbbf24');
    moverCapsulaPCB(175, 266, 565, 266, 1500);

    timersP4.push(setTimeout(() => {
      // Nodo 1 aliviado
      document.getElementById('chasis-n1').setAttribute('stroke', '#38bdf8');
      document.getElementById('chasis-n1').setAttribute('fill', '#111c34');
      document.getElementById('led-n1').setAttribute('fill', '#4ade80');
      document.getElementById('tit-n1').textContent = 'NOD-0001 (Estable)';
      document.getElementById('txt-cpu-n1').textContent = 'CPU: 24%';
      document.getElementById('txt-cpu-n1').setAttribute('fill', '#4ade80');
      document.getElementById('bar-cpu-n1').setAttribute('width', '60');
      document.getElementById('bar-cpu-n1').setAttribute('fill', '#38bdf8');
      document.getElementById('rect-proc-n1').setAttribute('fill', '#0f172a');
      document.getElementById('rect-proc-n1').setAttribute('stroke', '#334155');
      document.getElementById('txt-proc-n1').textContent = 'RAM Liberada (P-101 migrado)';
      document.getElementById('txt-proc-n1').setAttribute('fill', '#64748b');

      // Nodo 2 recibe y reanuda P-101
      document.getElementById('txt-cpu-n2').textContent = 'CPU: 45%';
      document.getElementById('bar-cpu-n2').setAttribute('width', '110');
      document.getElementById('rect-proc-n2').setAttribute('fill', '#4c1d95');
      document.getElementById('rect-proc-n2').setAttribute('stroke', '#c084fc');
      document.getElementById('txt-proc-n2').textContent = '⚡ P-101 [PCB] · Reanudado';
      document.getElementById('txt-proc-n2').setAttribute('fill', '#ffffff');

      document.getElementById('barra-prog-laptop').setAttribute('width', '130');
      document.getElementById('txt-prog-laptop').textContent = '75%';
    }, 1450));

    agregarLogP4('4.1', 'Migración en vivo: PCB de P-101 transferido a NOD-0002.', 'log-warn');

  } else if (numeroPaso === 5) {
    // PASO 5: B1 + B2 + B3 + B4 -> Lectura local en Nodo 2 y 100% transparente en Laptop
    encenderBloques(['chip-b1', 'chip-b2', 'chip-b3', 'chip-b4']);
    document.getElementById('badge-p4').textContent = 'PASO 5 / 5';
    document.getElementById('texto-p4').textContent = 'Integración total: En NOD-0002, P-101 termina de leer /red/datos.csv desde su réplica SSD y el usuario ve 100% sin notar el cambio.';
    document.getElementById('ssd-n2-f1').setAttribute('stroke', '#fbbf24');
    moverPulsoDatosP4(565, 355, 370, 90, '#4ade80', 1300);

    document.getElementById('rect-proc-n2').setAttribute('fill', '#14532d');
    document.getElementById('rect-proc-n2').setAttribute('stroke', '#4ade80');
    document.getElementById('txt-proc-n2').textContent = '✅ P-101 Completado (100%)';
    document.getElementById('barra-prog-laptop').setAttribute('width', '172');
    document.getElementById('txt-prog-laptop').textContent = '100%';
    document.getElementById('txt-laptop-estado').textContent = '✅ Análisis terminado · Transparencia total';

    agregarLogP4('4.2', 'P-101 leyó la misma ruta /red/datos.csv desde réplica de NOD-0002.', 'log-ok');
    agregarLogP4('EXITO', 'Los 4 bloques integrados sin interrupción para el usuario.', 'log-ok');
  }
}

function siguientePasoIntegrado() {
  limpiarAnimacionesP4();
  if (pasoActualP4 >= 5) {
    reiniciarEscenarioIntegrado();
    return;
  }
  pasoActualP4++;
  aplicarPasoIntegrado(pasoActualP4);
}

function ejecutarEscenarioIntegrado() {
  reiniciarEscenarioIntegrado();
  const tiempos = [0, 2600, 5200, 7800, 10800];
  tiempos.forEach((ms, idx) => {
    timersP4.push(setTimeout(() => {
      pasoActualP4 = idx + 1;
      aplicarPasoIntegrado(pasoActualP4);
    }, ms));
  });
}

/* Inicialización */
renderizarCargaP2();