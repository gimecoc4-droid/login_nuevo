// Función para obtener el parámetro de la URL
function getUrlParameter(name) {
    // Escapa caracteres especiales en el nombre del parámetro
    name = name.replace(/[\[]/, '\\[').replace(/[\]]/, '\\]');
    
    // Crea una expresión regular para encontrar el parámetro en la URL
    var regex = new RegExp('[\\?&]' + name + '=([^&#]*)');
    
    // Ejecuta la búsqueda en la cadena de consulta (todo después del ?)
    var results = regex.exec(location.search);
    
    // Devuelve el valor decodificado, o una cadena vacía si no se encuentra
    return results === null ? '' : decodeURIComponent(results[1].replace(/\+/g, ' '));
}
document.addEventListener('DOMContentLoaded', () => {
    const actionType = document.getElementById('actionType');
    const dynamicFields = document.getElementById('dynamicFields');
    const mainForm = document.getElementById('mainForm');
    const refugioManualSelect = document.getElementById('refugioManualSelect'); 

    // ** Lógica para precargar desde la URL **
    const urlAction = getUrlParameter('accion');
    const urlMascota = getUrlParameter('mascota');
    const urlRefugio = getUrlParameter('refugio'); // <-- NUEVO: Captura el refugio
    // 1. Preseleccionar la acción (si aplica)
    if (urlAction) {
        actionType.value = urlAction;
    }
    // 2. Preseleccionar el refugio (si aplica)
    if (urlRefugio) {
        refugioManualSelect.value = urlRefugio;
    }
    // Función para renderizar los campos dinámicos
    const renderDynamicFields = (type) => {
        dynamicFields.innerHTML = '';
        let html = '';

        if (type === 'adoptar') {
            html = `
                <div class="form-group">
                    <label for="mascotaInteres">Mascota de Interés (Nombre):</label>
                    <input type="text" id="mascotaInteres" name="mascotaInteres" placeholder="Ej: Max, Luna, o 'Cualquier perro mediano'" required>
                </div>
                <div class="form-group">
                    <label for="tipoVivienda">Tipo de Vivienda:</label>
                    <select id="tipoVivienda" name="tipoVivienda" required>
                        <option value="">-- Selecciona --</option>
                        <option value="casa">Casa con patio/jardín</option>
                        <option value="departamento">Departamento</option>
                        <option value="otro">Otro</option>
                    </select>
                </div>
            `;
        } else if (type === 'donar') {
             html = `
                 <div class="form-group">
                     <label for="tipoDonacion">Tipo de Donación:</label>
                     <select id="tipoDonacion" name="tipoDonacion" required>
                         <option value="">-- Selecciona --</option>
                         <option value="dinero">Dinero (Efectivo/Transferencia)</option>
                         <option value="alimento">Alimento (Croquetas/Latas)</option>
                         <option value="mantas">Mantas/Ropa en buen estado</option>
                         <option value="medicinas">Medicamentos</option>
                     </select>
                 </div>
                 <div class="form-group">
                     <label for="disponibilidadEntrega">¿Cómo entregarás la donación?</label>
                     <input type="text" id="disponibilidadEntrega" name="disponibilidadEntrega" placeholder="Ej: La llevo al refugio 'Patitas Felices' el sábado." required>
                 </div>
             `;
        } else if (type === 'voluntario') {
             html = `
                 <div class="form-group">
                     <label for="habilidades">Habilidades o Áreas de Interés:</label>
                     <textarea id="habilidades" name="habilidades" rows="3" placeholder="Ej: Paseo de perros, limpieza, fotografía, campañas, etc."></textarea>
                 </div>
                 <div class="form-group">
                     <label for="disponibilidadHorario">Disponibilidad de Horario:</label>
                     <input type="text" id="disponibilidadHorario" name="disponibilidadHorario" placeholder="Ej: Fines de semana por la mañana" required>
                 </div>
             `;
        }
        dynamicFields.innerHTML = html;

        // ** Rellenar el campo de mascota si viene de la URL (siempre debe ir después de renderizar) **
        if (type === 'adoptar' && urlMascota) {
            document.getElementById('mascotaInteres').value = urlMascota;
        }
    };

    // Escucha el cambio en el selector principal
    actionType.addEventListener('change', (e) => {
        renderDynamicFields(e.target.value);
    });

    // Llama a renderDynamicFields al cargar para mostrar los campos correctos (Adoptar si viene de URL)
    renderDynamicFields(actionType.value); 

    // Manejo del envío del formulario
    mainForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const selectedAction = actionType.value;
        if (selectedAction) {
            alert(`¡Gracias por querer ${selectedAction}! Tu solicitud ha sido enviada. Te contactaremos pronto.`);
            mainForm.reset();
            dynamicFields.innerHTML = '';
            // Limpiar los parámetros de la URL para que no interfieran en futuros envíos
            window.history.pushState({}, document.title, window.location.pathname); 
        } else {
             alert('Por favor, selecciona una opción (Adoptar, Donar o Voluntario) antes de enviar.');
        }
    });
});