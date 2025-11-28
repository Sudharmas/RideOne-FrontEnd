// src/context/AppContext.jsx
import React, { createContext, useState, useContext } from 'react';

// --- Helper Functions to talk to sessionStorage ---
const getSessionStorage = (key, defaultValue) => {
    const stored = sessionStorage.getItem(key);
    if (!stored) return defaultValue;
    try {
        return JSON.parse(stored);
    } catch (e) {
        return defaultValue;
    }
};

const setSessionStorage = (key, value) => {
    sessionStorage.setItem(key, JSON.stringify(value));
};
// --------------------------------------------------

const AppContext = createContext(null);

export function AppProvider({ children }) {
    // 1. Initialize state from sessionStorage (or default)
    const [user, setUser] = useState(() => getSessionStorage('rideone_user', null));

    const [bookingDetails, setBookingDetails] = useState(() =>
        getSessionStorage('rideone_booking', {
            from: null,
            to: null,
            vehicleType: null,
            quoteID: null,
            selectedQuote: null,  // <-- ADD THIS
            paymentMethod: 'Cash', // <-- ADD THIS
        })
    );

    // 2. Create functions that update state AND sessionStorage
    const login = (userData) => {
        setSessionStorage('rideone_user', userData);
        setUser(userData);
    };

    const logout = () => {
        sessionStorage.removeItem('rideone_user');
        sessionStorage.removeItem('rideone_booking');
        setUser(null);
        setBookingDetails({ from: null, to: null, quoteID: null });
    };

    const startBooking = ({ from, to }) => {
        // Reset vehicleType and quoteID when starting a new booking
        const newBooking = {
            from, to,
            vehicleType: null,
            quoteID: null,
            selectedQuote: null,
            paymentMethod: 'Cash'
        };

    setSessionStorage('rideone_booking', newBooking);
        setBookingDetails(newBooking);
    };

    const setSelectedQuote = (quote) => {
        setBookingDetails(prev => {
            const newBooking = { ...prev, selectedQuote: quote };
            setSessionStorage('rideone_booking', newBooking);
            return newBooking;
        });
    };

    const setPaymentMethod = (method) => {
        setBookingDetails(prev => {
            const newBooking = { ...prev, paymentMethod: method };
            setSessionStorage('rideone_booking', newBooking);
            return newBooking;
        });
    };


    const setVehicleType = (type) => {
        setBookingDetails(prev => {
            const newBooking = { ...prev, vehicleType: type };
            setSessionStorage('rideone_booking', newBooking);
            return newBooking;
        });
    };

    const setQuoteID = (quoteID) => {
        setBookingDetails(prev => {
            const newBooking = { ...prev, quoteID };
            setSessionStorage('rideone_booking', newBooking);
            return newBooking;
        });
    };

    const value = {
        user,
        isLoggedIn: !!user,
        bookingDetails,
        login,
        logout,
        startBooking,
        setVehicleType,
        setQuoteID,
        setSelectedQuote,  // <-- EXPORT
        setPaymentMethod, // <-- EXPORT
    };

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error('useAppContext must be used within an AppProvider');
    }
    return context;
}