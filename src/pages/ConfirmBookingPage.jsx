// src/pages/ConfirmBookingPage.jsx
import React, { useState } from 'react';
import styled from 'styled-components';
import { useAppContext } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { apiConfirmBooking } from '../api/ride';

// --- This is the styled-components code you provided ---
const StyledWrapper = styled.div`
  /* ... (Copy/Paste all the CSS you provided for StyledWrapper) ... */
  /* Body */
  .container {
    display: grid;
    grid-template-columns: auto;
    gap: 0px;
    max-width: 400px; /* Added for centering */
    margin: 20px auto; /* Added for centering */
  }
  hr {
    height: 1px;
    background-color: #2e2e2e;
    border: none;
  }
  .card {
    width: 400px;
    background: #1c1c1c;
    box-shadow: 0px 187px 75px rgba(0, 0, 0, 0.01),
      0px 105px 63px rgba(0, 0, 0, 0.05),
      0px 47px 47px rgba(0, 0, 0, 0.09),
      0px 12px 26px rgba(0, 0, 0, 0.1),
      0px 0px 0px rgba(0, 0, 0, 0.1);
  }
  .title {
    width: 100%;
    height: 40px;
    position: relative;
    display: flex;
    align-items: center;
    padding-left: 20px;
    border-bottom: 1px solid #2e2e2e;
    font-weight: 700;
    font-size: 11px;
    color: #ffffff;
  }
  /* Cart */
  .cart {
    border-radius: 19px 19px 0px 0px;
  }
  .cart .steps {
    display: flex;
    flex-direction: column;
    padding: 20px;
  }
  .cart .steps .step {
    display: grid;
    gap: 10px;
  }
  .cart .steps .step span {
    font-size: 13px;
    font-weight: 600;
    color: #ffffff;
    margin-bottom: 8px;
    display: block;
  }
  .cart .steps .step p {
    font-size: 11px;
    font-weight: 600;
    color: #bbbbbb;
    max-width: 350px; /* Added for text wrap */
    white-space: normal; /* Added for text wrap */
  }
  /* Promo */
  .promo form {
    display: grid;
    grid-template-columns: 1fr 80px;
    gap: 10px;
    padding: 0px;
  }
  .input_field {
    width: auto;
    height: 36px;
    padding: 0 0 0 12px;
    border-radius: 5px;
    outline: none;
    border: 1px solid #2e2e2e;
    background-color: #333333;
    color: #ffffff;
    transition: all 0.3s cubic-bezier(0.15, 0.83, 0.66, 1);
  }
  .input_field:focus {
    border: 1px solid transparent;
    box-shadow: 0px 0px 0px 2px #555555;
    background-color: #333333;
  }
  .promo form button {
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    padding: 10px 18px;
    gap: 10px;
    width: 100%;
    height: 36px;
    background: #555555;
    box-shadow: 0px 0.5px 0.5px #555555,
      0px 1px 0.5px rgba(239, 239, 239, 0.5);
    border-radius: 5px;
    border: 0;
    font-weight: 600;
    font-size: 12px;
    line-height: 15px;
    color: #ffffff;
    transition: all 0.3s cubic-bezier(0.15, 0.83, 0.66, 1);
  }
  /* Checkout */
  .payments .details {
    display: grid;
    grid-template-columns: 10fr 1fr;
    padding: 0px;
    gap: 5px;
  }
  .payments .details span:nth-child(odd) {
    font-size: 12px;
    font-weight: 600;
    color: #ffffff;
  }
  .payments .details span:nth-child(even) {
    font-size: 13px;
    font-weight: 600;
    color: #bbbbbb;
  }
  .checkout {
    border-radius: 0px 0px 19px 19px; /* Added */
  }
  .checkout .footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 10px 10px 20px;
    background-color: #2e2e2e;
    border-radius: 0px 0px 19px 19px; /* Added */
  }
  .price {
    font-size: 22px;
    color: #ffffff;
    font-weight: 900;
  }
  .checkout .checkout-btn {
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    width: 150px;
    height: 36px;
    background: #555555;
    border-radius: 7px;
    border: 1px solid #2e2e2e;
    color: #ffffff;
    font-size: 13px;
    font-weight: 600;
    transition: all 0.3s cubic-bezier(0.15, 0.83, 0.66, 1);
    cursor: pointer; /* Added */
  }
  .checkout .checkout-btn:hover {
    background-color: #777777;
  }
`;

function ConfirmBookingPage() {
    const { bookingDetails } = useAppContext();
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);

    // Get all data from context
    const { from, to, quoteID, selectedQuote, paymentMethod } = bookingDetails;

    // Calculate prices
    const subtotal = selectedQuote?.price || 0;
    const tax = (subtotal * 0.05).toFixed(2); // 5% tax
    const total = (Number(subtotal) + Number(tax)).toFixed(2);

    const handleCheckout = async () => {
        setIsLoading(true);
        try {
            // Call our existing confirmation API
            const confirmedRide = await apiConfirmBooking(quoteID, selectedQuote.platform);

            alert("Payment Complete! Ride Confirmed.");
            navigate(`/ride-status/${confirmedRide.rideID}`);

        } catch (err) {
            alert(`Error: ${err.message}`);
            setIsLoading(false);
        }
    };

    return (
        <StyledWrapper>
            <div className="container">
                <div className="card cart">
                    <label className="title">CHECKOUT</label>
                    <div className="steps">
                        <div className="step">
                            <div>
                                <span>FROM</span>
                                <p>{from?.name}</p>
                                <span>TO</span>
                                <p>{to?.name}</p>
                            </div>
                            <hr />
                            <div>
                                <span>PAYMENT METHOD</span>
                                <p>{paymentMethod}</p>
                                <p>{selectedQuote?.platform} - {selectedQuote?.rideType}</p>
                            </div>
                            <hr />
                            <div className="payments">
                                <span>PAYMENT</span>
                                <div className="details">
                                    <span>Subtotal:</span>
                                    <span>₹{subtotal.toFixed(2)}</span>
                                    <span>Tax (5%):</span>
                                    <span>₹{tax}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="card checkout">
                    <div className="footer">
                        <label className="price">₹{total}</label>
                        <button
                            className="checkout-btn"
                            onClick={handleCheckout}
                            disabled={isLoading}
                        >
                            {isLoading ? 'Confirming...' : 'Checkout'}
                        </button>
                    </div>
                </div>
            </div>
        </StyledWrapper>
    );
}

export default ConfirmBookingPage;