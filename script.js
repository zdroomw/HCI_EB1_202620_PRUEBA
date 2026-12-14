// Navegación entre las 3 pantallas
function cambiarPantalla(idPantalla, boton) {
    document.querySelectorAll('.pantalla').forEach(p => p.classList.remove('activa'));
    document.getElementById(idPantalla).classList.add('activa');

    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    if (boton) boton.classList.add('active');
}

// Pantalla 1: Simulaciones de IA y Offline
function simularBusquedaFoto() {
    const caja = document.getElementById('resultadoIA1');
    const texto = document.getElementById('textoIA1');
    texto.innerHTML = '<strong>IA Visual:</strong> Destino identificado en tu foto: <em>Laguna 69 (Huaraz)</em>. Nivel físico requerido: Alto.';
    caja.classList.remove('oculto');
}

function verPlanB() {
    const caja = document.getElementById('resultadoIA1');
    const texto = document.getElementById('textoIA1');
    texto.innerHTML = '<strong>Plan B (IA):</strong> Si el clima cambia o el grupo se cansa, sugerimos <em>Laguna Llanganuco</em> (Nivel físico: Bajo, acceso en auto).';
    caja.classList.remove('oculto');
}

function ajustarNivelIA() {
    document.getElementById('textoIA1').innerHTML = '<strong>IA Ajustada por usuario:</strong> Mostrando solo rutas de <em>Nivel Moderado</em> en Huaraz.';
}

function cerrarIA(id) {
    document.getElementById(id).classList.add('oculto');
}

function guardarOffline() {
    document.getElementById('estadoOffline').textContent = '● Ruta Laguna 69 guardada sin internet';
    alert('Mapa y ficha descargados para uso sin conexión.');
}

// Pantalla 2: Calculadora de presupuesto en tiempo real
function calcularTotal() {
    const trans = Number(document.getElementById('gastoTrans').value) || 0;
    const aloj = Number(document.getElementById('gastoAloj').value) || 0;
    const comida = Number(document.getElementById('gastoComida').value) || 0;
    document.getElementById('totalPresupuesto').textContent = trans + aloj + comida;
}

// Pantalla 3: Interfaz por voz y confirmación segura
function simularVoz() {
    document.getElementById('textoVoz').innerHTML = '🎙️ Escuchado: <strong>"Buscar viaje tranquilo a Cusco"</strong>. (Toca nuevamente para corregir)';
}

function confirmarReservaMayor() {
    const seguro = confirm('Confirmación segura: ¿Deseas reservar "Tour Cusco Clásico" por S/ 180? No se cobrará ningún servicio adicional.');
    if (seguro) {
        alert('¡Reserva confirmada con éxito!');
    }
}
