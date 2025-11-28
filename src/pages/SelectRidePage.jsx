// src/pages/SelectRidePage.jsx
import React, { useEffect, useState } from 'react';
// --- 1. REMOVE useLocation ---
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { apiRequestQuotes, apiGetQuotes } from '../api/ride';

// Helper to get ride icons
const getRideIcon = (type) => {
    if (type?.toLowerCase().includes('bike')) return '🚲';
    if (type?.toLowerCase().includes('auto')) return '🛺';
    if (type?.toLowerCase().includes('sedan')) return ' sedan';
    if (type?.toLowerCase().includes('xl')) return ' SUV';
    if (type?.toLowerCase().includes('car')) return '🚗';
    return '🚕';
};


function SelectRidePage() {
    // --- 2. GET DATA *ONLY* FROM CONTEXT ---
    const { user, bookingDetails, setQuoteID, setSelectedQuote } = useAppContext();
    const [quotes, setQuotes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [selectedPlatform, setSelectedPlatform] = useState(null);
    const navigate = useNavigate();

    // This useEffect runs once to start the polling
    useEffect(() => {
        // --- 3. THIS CHECK WILL NOW WORK ---
        if (!user || !bookingDetails.from || !bookingDetails.to) {
            setError('Missing booking details. Please go back.');
            setLoading(false);
            return;
        }

        let quoteID = '';

        // ... (inside SelectRidePage's useEffect) ...

        const startQuoteRequest = async () => {
            try {
                const id = await apiRequestQuotes({
                    phone: user.phone,
                    from: bookingDetails.from,
                    to: bookingDetails.to,
                    vehicleType: bookingDetails.vehicleType, // <-- ADD THIS
                });
                quoteID = id;
                setQuoteID(id);
            } catch (err) {
                setError(err.message);
                setLoading(false);
            }
        };

// ... (rest of the file) ...

        const pollForQuotes = async () => {
            if (!quoteID) return;
            try {
                const newQuotes = await apiGetQuotes(quoteID);
                setQuotes(newQuotes);
                if (newQuotes.length > 0) {
                    setLoading(false);
                }
            } catch (err) {
                console.error("Polling error:", err.message);
            }
        };

        // Start the process
        startQuoteRequest().then(() => {
            if (quoteID) { // Only poll if we got an ID
                pollForQuotes();
                const intervalId = setInterval(pollForQuotes, 3000);
                return () => clearInterval(intervalId);
            }
        });

    }, [user, bookingDetails, setQuoteID]); // Depend on context

    const handleSelectRide = (platform) => {
        setSelectedPlatform(platform);
    };

    const handleConfirmBooking = () => {
        if (!selectedPlatform) {
            alert('Please select a ride option.');
            return;
        }

        // 2. Find the quote and save it to context
        const selectedQuote = quotes.find(q => q.platform === selectedPlatform);
        setSelectedQuote(selectedQuote);

        // 3. Navigate (no state needed anymore)
        navigate('/payment');
    };

    if (error) {
        return <div className="ride-select-container"><h2>Error: {error}</h2></div>;
    }

    return (
        <div className="ride-select-container">
            <h2>Select Your Ride</h2>
            {/* --- 4. READ FROM CONTEXT --- */}
            <p>From: {bookingDetails.from?.name}</p>
            <p>To: {bookingDetails.to?.name}</p>

            {loading && quotes.length === 0 && (
                <div style={{ textAlign: 'center' }}>
                    <div className="loading-spinner"></div>
                    <p>Finding the best prices for you...</p>
                </div>
            )}

            <div className="ride-list">
                {quotes.map((quote) => (
                    <div
                        key={quote.platform}
                        className={`ride-option ${selectedPlatform === quote.platform ? 'selected' : ''}`}
                        onClick={() => handleSelectRide(quote.platform)}
                    >
                        <div className="ride-details">
                            <span className="ride-icon">{getRideIcon(quote.rideType)}</span>
                            <div className="ride-info">
                                <h3>{quote.platform} ({quote.rideType})</h3>
                                <p>{quote.driverName} is {quote.driverLocation}</p>
                            </div>
                        </div>
                        <div className="ride-price">
                            ₹{quote.price}
                        </div>
                    </div>
                ))}
            </div>

            {quotes.length > 0 && (
                <button
                    className="login-button"
                    style={{ width: '100%', marginTop: '20px' }}
                    onClick={handleConfirmBooking}
                >
                    Continue
                </button>
            )}
        </div>
    );
}

export default SelectRidePage;