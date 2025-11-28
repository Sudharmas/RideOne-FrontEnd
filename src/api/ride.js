// src/api/ride.js
import axios from 'axios';

const apiClient = axios.create({
    baseURL: 'http://localhost:5001/api/v1',
});

// ... (apiClient) ...

/**
 * Step 1: Request quotes from the backend
 */
export const apiRequestQuotes = async (details) => {
    try {
        // --- 1. SEND ALL DETAILS, INCLUDING vehicleType ---
        const response = await apiClient.post('/rides/request-quotes', {
            phone: details.phone,
            from: details.from.name,
            to: details.to.name,
            vehicleType: details.vehicleType, // <-- ADD THIS
        });
        return response.data.quoteID;
    } catch (error) {
        console.error("API Request Quotes Error:", error);
        throw new Error(error.response.data.message || 'Failed to request quotes');
    }
};

// ... (apiGetQuotes and apiConfirmBooking) ...

/**
 * Step 2: Poll for new quotes
 * @param {string} quoteID
 * @returns {Promise<Array<object>>} The list of quotes
 */
export const apiGetQuotes = async (quoteID) => {
    try {
        const response = await apiClient.get(`/rides/get-quotes/${quoteID}`);
        return response.data.quotes; // Returns the array of quotes
    } catch (error) {
        console.error("API Get Quotes Error:", error);
        throw new Error(error.response.data.message || 'Failed to get quotes');
    }
};

/**
 * Step 3: Confirm the booking
 * @param {string} quoteID
 * @param {string} selectedPlatform
 * @returns {Promise<object>} The final, confirmed ride object
 */
export const apiConfirmBooking = async (quoteID, selectedPlatform) => {
    try {
        const response = await apiClient.post('/rides/confirm-booking', {
            quoteID,
            selectedPlatform,
        });
        return response.data.rideDetails; // Returns the full ride object
    } catch (error) {
        console.error("API Confirm Booking Error:", error);
        throw new Error(error.response.data.message || 'Failed to confirm booking');
    }
};

// ... (apiConfirmBooking) ...

/**
 * Get details for a confirmed ride
 * @param {string} rideID
 * @returns {Promise<object>} Ride details with coordinates
 */
export const apiGetRideDetails = async (rideID) => {
    try {
        const response = await apiClient.get(`/rides/${rideID}`);
        return response.data; // { ride, fromCoords, toCoords }
    } catch (error) {
        console.error("API Get Ride Details Error:", error);
        throw new Error(error.response.data.message || 'Failed to get ride details');
    }
};

/**
 * Cancel a ride
 * @param {string} rideID
 * @returns {Promise<object>} Success message
 */
export const apiCancelRide = async (rideID) => {
    try {
        const response = await apiClient.post('/rides/cancel-ride', {
            rideID: rideID,
            cancelledBy: 'user', // We know it's the user
        });
        return response.data;
    } catch (error)
    {
        console.error("API Cancel Ride Error:", error);
        throw new Error(error.response.data.message || 'Failed to cancel ride');
    }
};

// ... (apiCancelRide) ...

/**
 * Mark a ride as complete
 * @param {string} rideID
 * @returns {Promise<object>} Success message
 */
export const apiCompleteRide = async (rideID) => {
    try {
        const response = await apiClient.post('/rides/complete-ride', { rideID });
        return response.data;
    } catch (error) {
        console.error("API Complete Ride Error:", error);
        throw new Error(error.response.data.message || 'Failed to complete ride');
    }
};