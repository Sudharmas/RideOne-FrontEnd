// src/api/auth.js
import axios from 'axios';

const apiClient = axios.create({
    baseURL: 'http://localhost:5001/api/v1',
});

export const apiSignup = async (userData) => {
    try {
        const response = await apiClient.post('/auth/signup', userData);
        return response.data;
    } catch (error) {
        // --- THIS IS THE UPDATED PART ---

        // Check if the error has a response from the server
        if (error.response && error.response.data && error.response.data.message) {
            // This is a server error (e.g., "User already exists")
            throw new Error(error.response.data.message);
        } else {
            // This is a network error or other problem
            console.error("Signup API Error:", error);
            throw new Error('Signup failed. Please check your connection.');
        }
        // ---------------------------------
    }
};

/**
 * @param {object} credentials - { phone, password }
 * @returns {Promise<object>} The user data from the backend
 */
export const apiLogin = async (credentials) => {
    try {
        const response = await apiClient.post('/auth/login', credentials);
        // On success, return the user data
        return response.data;
    } catch (error) {
        if (error.response && error.response.data && error.response.data.message) {
            // This will be "Invalid credentials."
            throw new Error(error.response.data.message);
        } else {
            console.error("Login API Error:", error);
            throw new Error('Login failed. Please check your connection.');
        }
    }
};