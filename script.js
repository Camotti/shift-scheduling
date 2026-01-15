// ==================== CONFIGURACIÓN Y VARIABLES GLOBALES ====================
const API_URL = 'http://localhost:3000/turnos';

// Referencias a elementos del DOM
const turnoForm = document.getElementById('turno-form');
const nombreInput = document.getElementById('nombre-input');
const submitBtn = document.getElementById('submit-btn');
const btnText = document.getElementById('btn-text');
const cancelBtn = document.getElementById('cancel-btn');
const turnosList = document.getElementById('turnos-list');
const emptyState = document.getElementById('empty-state');
const turnosCount = document.getElementById('turnos-count');
const notification = document.getElementById('notification');

// Variable para controlar el modo de edición
let editandoId = null;

// ==================== FUNCIONES DE NOTIFICACIÓN ====================

/**
 * Muestra una notificación temporal al usuario
 * @param {string} mensaje - Mensaje a mostrar
 * @param {string} tipo - Tipo de notificación ('success' o 'error')
 */
function mostrarNotificacion(mensaje, tipo = 'success') {
    notification.textContent = mensaje;
    notification.className = `notification ${tipo} show`;

    // Ocultar después de 3 segundos
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// ==================== FUNCIONES DE API ====================

/**
 * Obtiene todos los turnos desde el servidor
 */
async function obtenerTurnos() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error('Error al obtener los turnos');
        }

        const data = await response.json();
        mostrarTurnos(data.turnos);
    } catch (error) {
        console.error('Error:', error);
        mostrarNotificacion('Error al cargar los turnos', 'error');
    }
}

/**
 * Crea un nuevo turno en el servidor
 * @param {string} nombre - Nombre del cliente
 */
async function crearTurno(nombre) {
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ nombre })
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || 'Error al crear el turno');
        }

        const data = await response.json();
        mostrarNotificacion('✅ Turno creado exitosamente', 'success');
        obtenerTurnos(); // Recargar la lista
        turnoForm.reset(); // Limpiar el formulario
    } catch (error) {
        console.error('Error:', error);
        mostrarNotificacion(error.message, 'error');
    }
}

/**
 * Actualiza un turno existente
 * @param {string} id - ID del turno a actualizar
 * @param {string} nombre - Nuevo nombre del cliente
 */
async function actualizarTurno(id, nombre) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ nombre })
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || 'Error al actualizar el turno');
        }

        const data = await response.json();
        mostrarNotificacion('✅ Turno actualizado exitosamente', 'success');
        obtenerTurnos(); // Recargar la lista
        cancelarEdicion(); // Salir del modo edición
    } catch (error) {
        console.error('Error:', error);
        mostrarNotificacion(error.message, 'error');
    }
}

/**
 * Elimina un turno del servidor
 * @param {string} id - ID del turno a eliminar
 * @param {string} nombre - Nombre del turno (para confirmación)
 */
async function eliminarTurno(id, nombre) {
    // Confirmar antes de eliminar
    const confirmar = confirm(`¿Estás seguro de que deseas eliminar el turno de "${nombre}"?`);

    if (!confirmar) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || 'Error al eliminar el turno');
        }

        const data = await response.json();
        mostrarNotificacion('🗑️ Turno eliminado exitosamente', 'success');
        obtenerTurnos(); // Recargar la lista
    } catch (error) {
        console.error('Error:', error);
        mostrarNotificacion(error.message, 'error');
    }
}

// ==================== FUNCIONES DE INTERFAZ ====================

/**
 * Muestra la lista de turnos en el DOM
 * @param {Array} turnos - Array de objetos turno
 */
function mostrarTurnos(turnos) {
    // Actualizar contador
    turnosCount.textContent = `${turnos.length} turno${turnos.length !== 1 ? 's' : ''}`;

    // Mostrar estado vacío si no hay turnos
    if (turnos.length === 0) {
        emptyState.classList.add('show');
        turnosList.innerHTML = '';
        return;
    }

    // Ocultar estado vacío
    emptyState.classList.remove('show');

    // Limpiar lista actual
    turnosList.innerHTML = '';

    // Crear elementos para cada turno
    turnos.forEach(turno => {
        const li = document.createElement('li');
        li.className = 'turno-item';
        li.setAttribute('data-id', turno._id);

        // Obtener la inicial del nombre para el avatar
        const inicial = turno.nombre.charAt(0).toUpperCase();

        li.innerHTML = `
            <div class="turno-info">
                <div class="turno-avatar">${inicial}</div>
                <span class="turno-nombre">${turno.nombre}</span>
            </div>
            <div class="turno-actions">
                <button class="btn btn-edit" onclick="prepararEdicion('${turno._id}', '${turno.nombre.replace(/'/g, "\\'")}')">
                    <span class="btn-icon">✏️</span>
                    Editar
                </button>
                <button class="btn btn-delete" onclick="eliminarTurno('${turno._id}', '${turno.nombre.replace(/'/g, "\\'")}')">
                    <span class="btn-icon">🗑️</span>
                    Borrar
                </button>
            </div>
        `;

        turnosList.appendChild(li);
    });
}

/**
 * Prepara el formulario para editar un turno
 * @param {string} id - ID del turno a editar
 * @param {string} nombre - Nombre actual del turno
 */
function prepararEdicion(id, nombre) {
    editandoId = id;
    nombreInput.value = nombre;
    nombreInput.focus();

    // Cambiar el texto del botón
    btnText.textContent = 'Actualizar Turno';
    submitBtn.querySelector('.btn-icon').textContent = '💾';

    // Mostrar botón de cancelar
    cancelBtn.style.display = 'inline-flex';

    // Scroll suave hacia el formulario
    turnoForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

/**
 * Cancela el modo de edición y resetea el formulario
 */
function cancelarEdicion() {
    editandoId = null;
    turnoForm.reset();

    // Restaurar el texto del botón
    btnText.textContent = 'Crear Turno';
    submitBtn.querySelector('.btn-icon').textContent = '➕';

    // Ocultar botón de cancelar
    cancelBtn.style.display = 'none';
}

// ==================== EVENT LISTENERS ====================

/**
 * Maneja el envío del formulario (crear o actualizar)
 */
turnoForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const nombre = nombreInput.value.trim();

    // Validación básica
    if (nombre.length < 2) {
        mostrarNotificacion('El nombre debe tener al menos 2 caracteres', 'error');
        return;
    }

    // Determinar si estamos creando o actualizando
    if (editandoId) {
        await actualizarTurno(editandoId, nombre);
    } else {
        await crearTurno(nombre);
    }
});

/**
 * Maneja el clic en el botón de cancelar
 */
cancelBtn.addEventListener('click', cancelarEdicion);

/**
 * Maneja la tecla Escape para cancelar la edición
 */
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && editandoId) {
        cancelarEdicion();
    }
});

// ==================== INICIALIZACIÓN ====================

/**
 * Inicializa la aplicación cuando el DOM está listo
 */
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Aplicación de Gestión de Turnos iniciada');
    obtenerTurnos(); // Cargar turnos al iniciar
});

// ==================== FUNCIONES GLOBALES ====================
// Estas funciones deben estar en el scope global para ser llamadas desde el HTML

window.prepararEdicion = prepararEdicion;
window.eliminarTurno = eliminarTurno;
