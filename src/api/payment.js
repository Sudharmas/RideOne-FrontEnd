// src/api/payment.js
import axios from 'axios';

const apiClient = axios.create({
    baseURL: 'http://localhost:5001/api/v1',
});

/**
 * Adds a new card to the user's account
 * @param {object} cardData - { cardHolderName, cardNumber, expiryDate, cvv, userPhone }
 * @returns {Promise<object>} The success message and card ID
 */
export const apiAddCard = async (cardData) => {
    try {
        const response = await apiClient.post('/payment/add-card', cardData);
        return response.data;
    } catch (error) {
        console.error("API Add Card Error:", error);
        throw new Error(error.response.data.message || 'Failed to add card');
    }
};