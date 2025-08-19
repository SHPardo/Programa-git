// --- ESTADO DE LA APLICACIÓN (Variables para guardar selecciones) ---
let selectedService = null;
let selectedDate = null;
let selectedTime = null;

// --- DATOS DE PRUEBA (Simulan la respuesta de la API) ---
const mockBusiness = {
    businessName: "Barbería & Estilo Urbano"
};
const mockServices = [
    { _id: "1", name: "Corte de Caballero", description: "Estilo clásico o moderno, con perfilado de navaja y producto de acabado.", durationInMinutes: 30, price: 25000 },
    { _id: "2", name: "Afeitado Clásico y Toalla Caliente", description: "Afeitado tradicional para una piel suave y sin irritación.", durationInMinutes: 45, price: 30000 },
    { _id: "3", name: "Corte y Arreglo de Barba", description: "Servicio completo para un look impecable, incluye aceites y bálsamo.", durationInMinutes: 60, price: 50000 }
];

// --- ELEMENTOS DEL DOM (Conexión con el HTML) ---
const businessNameEl = document.getElementById('businessName');
const serviceListEl = document.getElementById('service-list');
const datePickerEl = document.getElementById('date-picker');
const slotsListEl = document.getElementById('slots-list');
const clientFormEl = document.getElementById('client-form');
const summaryEl = document.getElementById('summary');
const allSteps = document.querySelectorAll('.step');

// --- NAVEGACIÓN ENTRE PASOS ---
function showStep(stepNumber) {
    allSteps.forEach(step => step.classList.add('hidden'));
    // Ahora buscará por el ID correcto: step-1, step-2, etc.
    const activeStep = document.getElementById(`step-${stepNumber}`);
    if (activeStep) {
        activeStep.classList.remove('hidden');
    }
    window.scrollTo(0, 0);
}

document.getElementById('back-to-services').onclick = () => showStep(1);
document.getElementById('back-to-datetime').onclick = () => showStep(2);
document.getElementById('book-another').onclick = () => window.location.reload();

// --- LÓGICA PRINCIPAL ---

//  Cargar datos iniciales cuando la página abre
document.addEventListener('DOMContentLoaded', () => {
    // COMENTARIO PARA CASO REAL:
    // Aquí harías una llamada `fetch` a la API para obtener los datos del negocio.
    // Ejemplo: const response = await fetch('.../api/business/public/MI:ID');
    businessNameEl.textContent = `Agenda tu Cita en ${mockBusiness.businessName}`;
    renderServices();

    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    datePickerEl.min = `${yyyy}-${mm}-${dd}`;
});

//  Dibujar las tarjetas de los servicios
function renderServices() {
    serviceListEl.innerHTML = '';
    // COMENTARIO PARA CASO REAL:
    // Aquí se usaría la lista de servicios obtenida de la API en lugar de 'mockServices'.
    mockServices.forEach(service => {
        const card = document.createElement('article');
        card.className = 'service-card';
        card.innerHTML = `
            <h3>${service.name}</h3>
            <p>${service.description}</p>
            <p>Duración: ${service.durationInMinutes} min</p>
            <p class="price">${new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(service.price)}</p>
        `;
        card.onclick = () => {
            selectedService = service;
            showStep(2); 
        };
        serviceListEl.appendChild(card);
    });
}

//  Buscar horarios cuando el usuario elige una fecha
datePickerEl.addEventListener('change', (event) => {
    selectedDate = event.target.value;
    if (!selectedDate || !selectedService) return;

    slotsListEl.innerHTML = '<p>Buscando horarios disponibles...</p>';
    // COMENTARIO PARA CASO REAL:
    // Aquí se haría la llamada `fetch` a la API de disponibilidad.
    setTimeout(() => {
        const slots = generateMockSlots(selectedService.durationInMinutes);
        renderSlots(slots);
    }, 500);
});

// Función que SIMULA la generación de horarios del backend
function generateMockSlots(duration) {
    const slots = [];
    const openingTime = 9 * 60;
    const closingTime = 18 * 60;
    const interval = 15;

    for (let i = openingTime; i < closingTime; i += interval) {
        if (i + duration <= closingTime) {
            if (Math.random() > 0.3) {
                const hours = Math.floor(i / 60).toString().padStart(2, '0');
                const minutes = (i % 60).toString().padStart(2, '0');
                slots.push(`${hours}:${minutes}`);
            }
        }
    }
    return slots;
}

// Dibujar los botones de horarios disponibles
function renderSlots(slots) {
    slotsListEl.innerHTML = '';
    if (slots.length === 0) {
        slotsListEl.innerHTML = '<p>No hay horarios disponibles para este día.</p>';
        return;
    }
    slots.forEach(time => {
        const button = document.createElement('button');
        button.className = 'slot-button';
        const [hours, minutes] = time.split(':');
        const displayTime = new Date();
        displayTime.setHours(hours, minutes);
        button.textContent = displayTime.toLocaleTimeString('es-CO', { hour: 'numeric', minute: '2-digit', hour12: true });

        button.onclick = () => {
            selectedTime = time;
            document.querySelectorAll('.slot-button').forEach(btn => btn.classList.remove('selected'));
            button.classList.add('selected');

            const summaryDate = new Date(`${selectedDate}T${selectedTime}`);
            summaryEl.innerHTML = `
                <p><strong>Servicio:</strong> ${selectedService.name}</p>
                <p><strong>Fecha:</strong> ${summaryDate.toLocaleDateString('es-CO', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
                <p><strong>Hora:</strong> ${summaryDate.toLocaleTimeString('es-CO', { hour: 'numeric', minute: '2-digit', hour12: true })}</p>
            `;
            showStep(3);
        };
        slotsListEl.appendChild(button);
    });
}

//  Manejar el envío del formulario
clientFormEl.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!clientFormEl.checkValidity()) {
        alert("Por favor, completa todos los campos correctamente.");
        return;
    }

    const finalDateTime = `${selectedDate}T${selectedTime}:00.000Z`;
    const appointmentData = {
        name: document.getElementById('name').value,
        phone: document.getElementById('phone').value,
        email: document.getElementById('email').value,
        serviceId: selectedService._id,
        date: finalDateTime
    };

    // COMENTARIO PARA CASO REAL:
    // Aquí se haría la llamada `fetch` tipo POST para enviar 'appointmentData' a la API.
    console.log("--- CITA AGENDADA (SIMULACIÓN) ---");
    console.log(appointmentData);

    // Muestra la pantalla de confirmación
    showStep(4);
});