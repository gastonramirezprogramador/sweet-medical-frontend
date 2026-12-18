import api from '@/services/api';

/**
 * Realiza la búsqueda de slots de turnos disponibles contra el backend.
 * @param {Object} filters - Filtros de búsqueda (specialtyId, procedureId, locationId, doctorId, from, to, page, limit, sort)
 * @returns {Promise<Object>} Respuesta paginada con los slots y metadatos de paginación.
 */
export function searchSlots(filters) {
    const params = {};

    for (const [key, value] of Object.entries(filters)) {
        if (value === undefined || value === null || value === '') continue;
        params[key] = value;
    }

    // El backend valida con z.iso.datetime() - convertimos las fechas simples a formato ISO
    if (params.from && typeof params.from === 'string' && !params.from.includes('T')) {
        params.from = `${params.from}T00:00:00.000Z`;
    }
    if (params.to && typeof params.to === 'string' && !params.to.includes('T')) {
        params.to = `${params.to}T23:59:59.999Z`;
    }

    return api.get('/slots', { params }).then(({ data }) => data);
}

/**
 * Obtiene la lista de especialidades disponibles.
 * @returns {Promise<Array>}
 */
export function getSpecialties() {
    return api.get('/specialties').then(({ data }) => data);
}

/**
 * Obtiene la lista de prácticas/procedimientos disponibles.
 * @returns {Promise<Array>}
 */
export function getProcedures() {
    return api.get('/procedures').then(({ data }) => data);
}

/**
 * Obtiene la lista de sedes de atención.
 * @returns {Promise<Array>}
 */
export function getLocations() {
    return api.get('/locations').then(({ data }) => data);
}

/**
 * Obtiene la lista de médicos.
 * @returns {Promise<Array>}
 */
export function getDoctors() {
    return api.get('/doctors').then(({ data }) => data);
}

/**
 * Obtiene el listado de pacientes registrados.
 * @returns {Promise<Array>}
 */
export function getPatients() {
    return api.get('/patients').then(({ data }) => data);
}
