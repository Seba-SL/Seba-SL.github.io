
/*
 * Repair Widget - Sebastián Lazo
 * Formulario flotante de solicitudes de reparación.
 * Compatible con GitHub Pages y WhatsApp.
 */

(() => {
    'use strict';

    // ==========================================
    // CONFIGURACIÓN
    // ==========================================

    const CONFIG = {
        // Reemplazar por tu número real.
        // Formato internacional, sin +, espacios ni guiones.
        whatsappNumber: '5491133214183',

        technicianName: 'Sebastián Lazo'
    };

    // Evitar duplicar el widget si se carga más de una vez.
    if (document.getElementById('repair-widget')) return;

    // ==========================================
    // HTML DEL WIDGET
    // ==========================================

    const widget = document.createElement('div');

    widget.id = 'repair-widget';

    widget.innerHTML = `
        <button
            type="button"
            class="repair-toggle"
            id="repair-toggle"
            aria-label="Solicitar reparación"
            aria-expanded="false"
            aria-controls="repair-panel"
        >
            <i class="fas fa-tools repair-icon-open"></i>
            <i class="fas fa-times repair-icon-close"></i>
            <span class="repair-toggle-label">
                ¿Necesitás una reparación?
            </span>
        </button>

        <section
            class="repair-panel"
            id="repair-panel"
            aria-label="Formulario de reparación"
            aria-hidden="true"
        >
            <header class="repair-header">
                <div class="repair-header-icon">
                    <i class="fas fa-tools"></i>
                </div>

                <div class="repair-header-text">
                    <h3>Solicitar reparación</h3>
                    <p>Servicio técnico · ${CONFIG.technicianName}</p>
                </div>

                <button
                    type="button"
                    class="repair-close"
                    id="repair-close"
                    aria-label="Cerrar formulario"
                >
                    <i class="fas fa-times"></i>
                </button>
            </header>

            <div class="repair-body">

                <p class="repair-description">
                    Completá los siguientes datos para contarme
                    qué problema presenta tu equipo.
                </p>

                <form id="repair-form">

                    <div class="repair-field">
                        <label for="repair-name">
                            Nombre <span>*</span>
                        </label>

                        <input
                            type="text"
                            id="repair-name"
                            name="name"
                            placeholder="Tu nombre"
                            maxlength="80"
                            autocomplete="name"
                            required
                        >
                    </div>

                    <div class="repair-field">
                        <label for="repair-contact">
                            Teléfono o medio de contacto
                        </label>

                        <input
                            type="text"
                            id="repair-contact"
                            name="contact"
                            placeholder="Opcional"
                            maxlength="80"
                        >
                    </div>

                    <div class="repair-field">
                        <label for="repair-equipment">
                            Tipo de equipo <span>*</span>
                        </label>

                        <select
                            id="repair-equipment"
                            name="equipment"
                            required
                        >
                            <option value="">Seleccionar equipo</option>
                            <option value="PC de escritorio">
                                PC de escritorio
                            </option>
                            <option value="Notebook">
                                Notebook
                            </option>
                            <option value="Placa electrónica">
                                Placa electrónica
                            </option>
                            <option value="Electrodoméstico">
                                Electrodoméstico
                            </option>
                            <option value="Dispositivo electrónico">
                                Dispositivo electrónico
                            </option>
                            <option value="Otro">
                                Otro
                            </option>
                        </select>
                    </div>

                    <div class="repair-field">
                        <label for="repair-service">
                            Tipo de servicio <span>*</span>
                        </label>

                        <select
                            id="repair-service"
                            name="service"
                            required
                        >
                            <option value="">Seleccionar servicio</option>
                            <option value="Diagnóstico">
                                Diagnóstico
                            </option>
                            <option value="Reparación">
                                Reparación
                            </option>
                            <option value="Mantenimiento">
                                Mantenimiento
                            </option>
                            <option value="Asesoramiento técnico">
                                Asesoramiento técnico
                            </option>
                            <option value="Otro">
                                Otro
                            </option>
                        </select>
                    </div>

                    <div class="repair-field">
                        <label for="repair-problem">
                            Descripción del problema <span>*</span>
                        </label>

                        <textarea
                            id="repair-problem"
                            name="problem"
                            rows="3"
                            maxlength="1000"
                            placeholder="Describí brevemente la falla..."
                            required
                        ></textarea>
                    </div>

                    <p class="repair-required">
                        * Campos obligatorios.
                    </p>

                    <button
                        type="submit"
                        class="repair-submit"
                    >
                        <i class="fab fa-whatsapp"></i>
                        Enviar solicitud
                    </button>

                </form>

                <p class="repair-footer">
                    La solicitud se enviará mediante WhatsApp.
                    No se realiza ningún envío automático.
                </p>

            </div>
        </section>
    `;

    document.body.appendChild(widget);

    // ==========================================
    // REFERENCIAS DOM
    // ==========================================

    const toggle = document.getElementById('repair-toggle');
    const close = document.getElementById('repair-close');
    const panel = document.getElementById('repair-panel');
    const form = document.getElementById('repair-form');

    // ==========================================
    // ABRIR Y CERRAR
    // ==========================================

    function openWidget() {
        panel.classList.add('active');

        panel.setAttribute('aria-hidden', 'false');
        toggle.setAttribute('aria-expanded', 'true');

        toggle.classList.add('active');

        // Enfocar el primer campo.
        document.getElementById('repair-name').focus();
    }

    function closeWidget() {
        panel.classList.remove('active');

        panel.setAttribute('aria-hidden', 'true');
        toggle.setAttribute('aria-expanded', 'false');

        toggle.classList.remove('active');

        toggle.focus();
    }

    toggle.addEventListener('click', () => {
        if (panel.classList.contains('active')) {
            closeWidget();
        } else {
            openWidget();
        }
    });

    close.addEventListener('click', closeWidget);

    // Cerrar con Escape.
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' &&
            panel.classList.contains('active')) {
            closeWidget();
        }
    });

    // ==========================================
    // ENVÍO A WHATSAPP
    // ==========================================

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        if (!form.reportValidity()) return;

        const data = new FormData(form);

        const name = data.get('name').trim();
        const contact = data.get('contact').trim();
        const equipment = data.get('equipment');
        const service = data.get('service');
        const problem = data.get('problem').trim();

        const message = `
Hola, ${CONFIG.technicianName}.

Quisiera solicitar un servicio técnico.

*DATOS DEL CLIENTE*
Nombre: ${name}
Contacto: ${contact || 'No especificado'}

*DATOS DEL EQUIPO*
Equipo: ${equipment}
Servicio solicitado: ${service}

*DESCRIPCIÓN DEL PROBLEMA*
${problem}

Enviado desde el portafolio web.
        `.trim();

        const whatsappURL =
            `https://wa.me/${CONFIG.whatsappNumber}?text=` +
            encodeURIComponent(message);

        // Abrir WhatsApp.
        const whatsappWindow = window.open(
            whatsappURL,
            '_blank',
            'noopener,noreferrer'
        );

        if (!whatsappWindow) {
            window.location.href = whatsappURL;
        }
    });

})();
