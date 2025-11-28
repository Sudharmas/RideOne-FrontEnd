// src/api/mapbox.js

const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_TOKEN;

/**
 * Fetches a route from the Mapbox Directions API
 * @param {Array<number>} startCoords - [lng, lat]
 * @param {Array<number>} endCoords - [lng, lat]
 * @returns {Promise<object>} The route geometry
 */
export const fetchRoute = async (startCoords, endCoords) => {
    const url = `https://api.mapbox.com/directions/v5/mapbox/driving/${startCoords.join(',')};${endCoords.join(',')}?geometries=geojson&access_token=${MAPBOX_TOKEN}`;

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error('Failed to fetch route');
        }
        const data = await response.json();
        if (data.routes && data.routes.length > 0) {
            return data.routes[0].geometry; // This is the GeoJSON for the route line
        } else {
            throw new Error('No route found');
        }
    } catch (error) {
        console.error('Error fetching route:', error);
        throw error;
    }
};

/**
 * Fetches a human-readable address from coordinates
 * @param {Array<number>} coords - [lng, lat]
 * @returns {Promise<object>} The first matching feature (which contains the address)
 */
export const reverseGeocode = async (coords) => {
    const [lng, lat] = coords;
    const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${lng},${lat}.json?types=address&access_token=${MAPBOX_TOKEN}`;

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error('Failed to fetch address');
        }
        const data = await response.json();
        if (data.features && data.features.length > 0) {
            return data.features[0]; // This object contains place_name, center, etc.
        } else {
            throw new Error('No address found for these coordinates');
        }
    } catch (error) {
        console.error('Error reverse geocoding:', error);
        throw error;
    }
};