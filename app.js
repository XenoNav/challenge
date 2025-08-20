
// Este código es parte de una aplicación de "Amigo Secreto" que permite agregar amigos, sortear uno al azar y gestionar la lista de amigos. 
// Array para almacenar los nombres de los amigos
let amigos = [];

// ========== FUNCIONES DE VALIDACIÓN ==========

/**
 * Valida si el nombre ingresado es válido
 * @param {string} nombre - El nombre a validar
 * @returns {boolean} - true si es válido, false si no
 */
function validarNombre(nombre) {
    // Eliminar espacios en blanco al inicio y final
    nombre = nombre.trim();
    
    // Verificar si está vacío
    if (nombre === '') {
        mostrarError('Por favor, ingresa un nombre válido.');
        return false;
    }
    
    // Verificar si ya existe (sin distinguir mayúsculas/minúsculas)
    if (amigos.some(amigo => amigo.toLowerCase() === nombre.toLowerCase())) {
        mostrarError('Este nombre ya está en la lista.');
        return false;
    }
    
    // Verificar longitud mínima
    if (nombre.length < 2) {
        mostrarError('El nombre debe tener al menos 2 caracteres.');
        return false;
    }
    
    return true;
}

/**
 * Formatea el nombre con la primera letra en mayúscula
 * @param {string} nombre - El nombre a formatear
 * @returns {string} - El nombre formateado
 */
function formatearNombre(nombre) {
    return nombre.trim().split(' ')
        .map(palabra => palabra.charAt(0).toUpperCase() + palabra.slice(1).toLowerCase())
        .join(' ');
}

// ========== FUNCIONES DE GESTIÓN DE AMIGOS ==========

/**
 * Agrega un amigo a la lista
 */
function agregarAmigo() {
    const nombreInput = document.getElementById('amigo');
    const nombre = nombreInput.value;
    
    if (validarNombre(nombre)) {
        // Agregar el nombre formateado a la array
        const nombreFormateado = formatearNombre(nombre);
        amigos.push(nombreFormateado);
        
        // Limpiar el input
        nombreInput.value = '';
        
        // Actualizar la visualización
        mostrarAmigos();
        actualizarBotonSortear();
        
        // Limpiar resultado anterior si existe
        limpiarResultado();
        
        console.log(`Amigo agregado: ${nombreFormateado}`);
        console.log('Lista actual:', amigos);
    }
    
    // Mantener el foco en el input
    nombreInput.focus();
}

/**
 * Elimina un amigo de la lista por su índice
 * @param {number} indice - El índice del amigo a eliminar
 */
function eliminarAmigo(indice) {
    if (indice >= 0 && indice < amigos.length) {
        const amigoEliminado = amigos[indice];
        amigos.splice(indice, 1);
        
        console.log(`Amigo eliminado: ${amigoEliminado}`);
        console.log('Lista actual:', amigos);
        
        // Actualizar la visualización
        mostrarAmigos();
        actualizarBotonSortear();
        
        // Limpiar resultado si la lista queda vacía
        if (amigos.length === 0) {
            limpiarResultado();
        }
    }
}

/**
 * Limpia toda la lista de amigos
 */
function limpiarLista() {
    amigos = [];
    mostrarAmigos();
    actualizarBotonSortear();
    limpiarResultado();
    console.log('Lista limpiada');
}

// ========== FUNCIONES DE VISUALIZACIÓN ==========

/**
 * Muestra la lista de amigos en el HTML
 */
function mostrarAmigos() {
    const listaElement = document.getElementById('listaAmigos');
    
    if (!listaElement) {
        console.error('Elemento listaAmigos no encontrado');
        return;
    }
    
    if (amigos.length === 0) {
        listaElement.innerHTML = '<li class="mensaje-vacio">No hay amigos agregados aún.</li>';
    } else {
        listaElement.innerHTML = amigos.map((amigo, indice) => `
            <li class="amigo-item">
                <span>${amigo}</span>
                <button class="eliminar-btn" onclick="eliminarAmigo(${indice})" title="Eliminar ${amigo}">
                    ❌
                </button>
            </li>
        `).join('');
    }
}

/**
 * Actualiza el estado del botón de sortear
 */
function actualizarBotonSortear() {
    const sortearBtn = document.getElementById('sortear');
    
    if (!sortearBtn) {
        console.error('Elemento sortear no encontrado');
        return;
    }
    
    if (amigos.length < 2) {
        sortearBtn.disabled = true;
        sortearBtn.textContent = amigos.length === 0 ? 
            'Agrega amigos para sortear' : 
            'Necesitas al menos 2 amigos';
    } else {
        sortearBtn.disabled = false;
        sortearBtn.textContent = 'Sortear amigo';
    }
}

/**
 * Muestra mensajes de error
 * @param {string} mensaje - El mensaje de error a mostrar
 */
function mostrarError(mensaje) {
    // Remover errores anteriores
    const errorAnterior = document.querySelector('.mensaje-error');
    if (errorAnterior) {
        errorAnterior.remove();
    }
    
    // Crear nuevo mensaje de error
    const errorDiv = document.createElement('div');
    errorDiv.className = 'mensaje-error';
    errorDiv.textContent = mensaje;
    errorDiv.style.cssText = `
        background: #fed7d7;
        color: #c53030;
        padding: 10px;
        border-radius: 5px;
        margin: 10px 0;
        border-left: 4px solid #c53030;
    `;
    
    // Insertar el error después del input
    const inputContainer = document.getElementById('amigo').parentNode;
    inputContainer.insertAdjacentElement('afterend', errorDiv);
    
    // Remover el error después de 4 segundos
    setTimeout(() => {
        if (errorDiv.parentNode) {
            errorDiv.remove();
        }
    }, 4000);
}

// ========== FUNCIÓN PRINCIPAL DE SORTEO ==========

/**
 * Sortea un amigo aleatoriamente de la lista
 */
function sortearAmigo() {
    const resultadoElement = document.getElementById('resultado');
    
    if (!resultadoElement) {
        console.error('Elemento resultado no encontrado');
        return;
    }
    
    // Validar que hay amigos en la lista
    if (amigos.length === 0) {
        mostrarError('No hay amigos en la lista para sortear.');
        return;
    }
    
    if (amigos.length === 1) {
        mostrarError('Necesitas al menos 2 amigos para hacer un sorteo.');
        return;
    }
    
    // Generar índice aleatorio
    const indiceAleatorio = Math.floor(Math.random() * amigos.length);
    const amigoSorteado = amigos[indiceAleatorio];
    
    // Mostrar resultado
    resultadoElement.innerHTML = `
        <div class="resultado-sorteo">
            <h3>🎉 ¡Resultado del Sorteo! 🎉</h3>
            <p>El amigo secreto sorteado es:</p>
            <div class="nombre-sorteado">${amigoSorteado}</div>
        </div>
    `;
    
    // Log para debugging
    console.log(`Sorteo realizado. Amigo seleccionado: ${amigoSorteado} (índice: ${indiceAleatorio})`);
}

// ========== FUNCIONES DE UTILIDAD ==========

/**
 * Limpia el resultado del sorteo
 */
function limpiarResultado() {
    const resultadoElement = document.getElementById('resultado');
    if (resultadoElement) {
        resultadoElement.innerHTML = '';
    }
}

/**
 * Obtiene la lista actual de amigos
 * @returns {Array} - Array con los nombres de los amigos
 */
function obtenerAmigos() {
    return [...amigos]; // Retorna una copia del array
}

/**
 * Obtiene el número de amigos en la lista
 * @returns {number} - Cantidad de amigos
 */
function contarAmigos() {
    return amigos.length;
}

// ========== INICIALIZACIÓN ==========

/**
 * Inicializa la aplicación cuando se carga el DOM
 */
function inicializarApp() {
    console.log('Aplicación Amigo Secreto iniciada');
    
    // Actualizar visualización inicial
    mostrarAmigos();
    actualizarBotonSortear();
    
    // Configurar event listeners
    const nombreInput = document.getElementById('amigo');
    const agregarBtn = document.getElementById('agregar');
    const sortearBtn = document.getElementById('sortear');
    
    // Event listener para el botón agregar
    if (agregarBtn) {
        agregarBtn.addEventListener('click', agregarAmigo);
    }
    
    // Event listener para el botón sortear
    if (sortearBtn) {
        sortearBtn.addEventListener('click', sortearAmigo);
    }
    
    // Event listener para la tecla Enter en el input
    if (nombreInput) {
        nombreInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                agregarAmigo();
            }
        });
        
        // Enfocar el input
        nombreInput.focus();
    }
    
    console.log('Event listeners configurados');
}

// ========== AUTO-INICIALIZACIÓN ==========

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', inicializarApp);

// Fallback por si el DOM ya está cargado
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inicializarApp);
} else {
    inicializarApp();
}