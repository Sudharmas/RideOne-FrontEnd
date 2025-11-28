// src/pages/PaymentPage.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {useAppContext} from "../context/AppContext.jsx";

function PaymentPage() {
    const [paymentMethod, setPaymentMethod] = useState('Cash');
    const { setPaymentMethod: savePaymentMethod } = useAppContext();
    const navigate = useNavigate();

    const handleConfirm = () => {
        // 2. Save the chosen method to context
        savePaymentMethod(paymentMethod);

        // 3. Navigate based on choice
        if (paymentMethod === 'Card') {
            navigate('/add-card');
        } else {
            navigate('/confirm-booking');
        }
    };

    return (
        <div className="ride-select-container">
            <h2>Select Payment Method</h2>
            <div className="ride-list">

                {/* --- This is your design, rebuilt with our CSS --- */}

                {/* OPTION: CASH */}
                <div
                    className={`ride-option ${paymentMethod === 'Cash' ? 'selected' : ''}`}
                    onClick={() => setPaymentMethod('Cash')}
                >
                    <div className="ride-details">
                        <span className="ride-icon">💵</span>
                        <div className="ride-info">
                            <h3>Pay with Cash</h3>
                            <p>Pay your driver directly at the end of the ride.</p>
                        </div>
                    </div>
                </div>

                {/* OPTION: CARD */}
                <div
                    className={`ride-option ${paymentMethod === 'Card' ? 'selected' : ''}`}
                    onClick={() => setPaymentMethod('Card')}
                >
                    <div className="ride-details">
                        <span className="ride-icon">💳</span>
                        <div className="ride-info">
                            <h3>Credit / Debit Card</h3>
                            <p>Add a new card to your account.</p>
                        </div>
                    </div>
                </div>

                {/* OPTION: GOOGLE PAY (Example) */}
                <div
                    className={`ride-option ${paymentMethod === 'GPay' ? 'selected' : ''}`}
                    onClick={() => setPaymentMethod('GPay')}
                >
                    <div className="ride-details">
                        <span className="ride-icon">📱</span>
                        <div className="ride-info">
                            <h3>Google Pay</h3>
                            <p>Pay with your linked GPay account.</p>
                        </div>
                    </div>
                </div>

            </div>

            <button
                className="login-button"
                style={{ width: '100%', marginTop: '20px' }}
                onClick={handleConfirm}
            >
                {paymentMethod === 'Card' ? 'Continue to Card Details' : 'Confirm Ride'}
            </button>
        </div>
    );
}

export default PaymentPage;