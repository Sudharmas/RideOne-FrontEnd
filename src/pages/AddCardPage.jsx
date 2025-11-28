// src/pages/AddCardPage.jsx
import React, { useState } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { apiAddCard } from '../api/payment'; // <-- 1. IMPORT OUR API
import { useAppContext } from '../context/AppContext'; // <-- 2. IMPORT CONTEXT

// --- StyledWrapper (No changes here, paste your existing styles) ---
const StyledWrapper = styled.div`
    /* ... (All your existing .form, .label, .input-field CSS) ... */
    .form {
        background: #0c0f14;
        box-shadow: 0px 187px 75px rgba(0, 0, 0, 0.01),
        0px 105px 63px rgba(0, 0, 0, 0.05), 0px 47px 47px rgba(0, 0, 0, 0.09),
        0px 12px 26px rgba(0, 0, 0, 0.1), 0px 0px 0px rgba(0, 0, 0, 0.1);
        width: 320px;
        display: flex;
        flex-direction: column;
        gap: 15px;
        padding: 20px;
        position: relative;
        border-radius: 25px;
        margin: 20px auto;
    }
    .form .label {
        display: flex;
        flex-direction: column;
        gap: 5px;
        height: -moz-fit-content;
        height: fit-content;
    }
    .form .label:has(input:focus) .title {
        top: 0;
        left: 0;
        color: #d17842;
    }
    .form .label .title {
        padding: 0 10px;
        transition: all 300ms;
        font-size: 12px;
        color: #8b8e98;
        font-weight: 600;
        width: -moz-fit-content;
        width: fit-content;
        top: 14px;
        position: relative;
        left: 15px;
        background: #0c0f14;
    }
    .form .input-field {
        width: auto;
        height: 50px;
        text-indent: 15px;
        border-radius: 15px;
        outline: none;
        background-color: transparent;
        border: 1px solid #21262e;
        transition: all 0.3s;
        caret-color: #d17842;
        color: #aeaeae;
    }

    .form .input-field:hover {
        border-color: rgba(209, 121, 66, 0.5);
    }

    .form .input-field:focus {
        border-color: #d17842;
    }
    .form .split {
        display: flex;
        flex-direction: row;
        justify-content: space-between;
        width: 100%;
        gap: 15px;
    }
    .form .split label {
        width: 130px;
    }
    .form .checkout-btn {
        margin-top: 20px;
        padding: 20px 0;
        border-radius: 25px;
        font-weight: 700;
        transition: all 0.3s cubic-bezier(0.15, 0.83, 0.66, 1);
        cursor: pointer;
        font-size: 20px;
        font-weight: 500;
        display: flex;
        align-items: center;
        border: none;
        justify-content: center;
        fill: #fff;
        color: #fff;
        border: 2px solid transparent;
        background: #d17842;
        transition: all 200ms;
    }
    .form .checkout-btn:active {
        scale: 0.95;
    }

    .form .checkout-btn:hover {
        color: #d17842;
        border: 2px solid #d17842;
        background: transparent;
    }
`;

function AddCardPage() {
    const navigate = useNavigate();
    const { user } = useAppContext(); // <-- 3. GET USER DATA

    // 4. ADD STATE FOR FORM, LOADING, AND ERRORS
    const [formData, setFormData] = useState({
        cardHolderName: '',
        cardNumber: '',
        expiryDate: '',
        cvv: '',
    });
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleCheckout = async () => {
        setIsLoading(true);
        setError('');

        // --- 5. CALL THE API ---
        try {
            await apiAddCard({
                ...formData,
                userPhone: user.phone, // Add the user's phone for lookup
            });

            // On success, proceed to the final confirmation
            navigate('/confirm-booking');

        } catch (err) {
            setError(err.message);
            setIsLoading(false);
        }
    };

    return (
        <StyledWrapper>
            <section className="add-card page">
                {/* 6. HOOK UP THE FORM */}
                <form className="form" onSubmit={(e) => e.preventDefault()}>
                    <label htmlFor="cardHolderName" className="label">
                        <span className="title">Card holder full name</span>
                        <input
                            id="cardHolderName"
                            className="input-field"
                            type="text"
                            name="cardHolderName"
                            placeholder="Enter your full name"
                            value={formData.cardHolderName}
                            onChange={handleChange}
                        />
                    </label>
                    <label htmlFor="cardNumber" className="label">
                        <span className="title">Card Number</span>
                        <input
                            id="cardNumber"
                            className="input-field"
                            type="text" // Use text for better formatting
                            name="cardNumber"
                            placeholder="0000 0000 0000 0000"
                            value={formData.cardNumber}
                            onChange={handleChange}
                        />
                    </label>
                    <div className="split">
                        <label htmlFor="expiryDate" className="label">
                            <span className="title">Expiry Date</span>
                            <input
                                id="expiryDate"
                                className="input-field"
                                type="text"
                                name="expiryDate"
                                placeholder="MM/YY"
                                value={formData.expiryDate}
                                onChange={handleChange}
                            />
                        </label>
                        <label htmlFor="cvv" className="label">
                            <span className="title"> CVV</span>
                            <input
                                id="cvv"
                                className="input-field"
                                type="number"
                                name="cvv"
                                placeholder="CVV"
                                value={formData.cvv}
                                onChange={handleChange}
                            />
                        </label>
                    </div>

                    {/* 7. SHOW ERROR MESSAGE */}
                    {error && <p style={{ color: 'red', fontSize: '14px', textAlign: 'center' }}>{error}</p>}

                    <input
                        className="checkout-btn"
                        type="button"
                        value={isLoading ? 'Saving...' : 'Checkout'}
                        onClick={handleCheckout}
                        disabled={isLoading}
                    />
                </form>
            </section>
        </StyledWrapper>
    );
}

export default AddCardPage;