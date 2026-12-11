
const API_URL = '/data/db.json';

/**
 * GET - Obtener todos los aeropuertos
 * @returns {Promise<Array>} Lista de aeropuertos
 */
export const getAeropuertos = async () => {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error(`Error al cargar aeropuertos: ${response.status}`);
        }
        const data = await response.json();
        return data.aeropuertos || [];
    } catch (error) {
        console.error('Error en getAeropuertos:', error);
        throw error;
    }
};
