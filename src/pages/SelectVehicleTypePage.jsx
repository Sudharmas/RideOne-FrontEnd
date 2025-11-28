// src/pages/SelectVehicleTypePage.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

function SelectVehicleTypePage() {
    const { setVehicleType } = useAppContext();
    const navigate = useNavigate();

    const handleVehicleSelect = (type) => {
        // 1. Save the chosen type to our global context
        setVehicleType(type);

        // 2. Navigate to the quotes page
        navigate('/select-ride');
    };

    // We can re-use the ride-list styles from index.css
    return (
        <div className="ride-select-container">
            <h2>Select Vehicle Type</h2>
            <div className="ride-list">

                {/* RIDE OPTION: BIKE */}
                <div
                    className="ride-option"
                    onClick={() => handleVehicleSelect('Bike')}
                >
                    <div className="ride-details">
                        <span className="ride-icon">🚲</span>
                        <div className="ride-info">
                            <h3>Bike</h3>
                            <p>Fastest option for one rider</p>
                        </div>
                    </div>
                </div>

                {/* RIDE OPTION: AUTO */}
                <div
                    className="ride-option"
                    onClick={() => handleVehicleSelect('Auto')}
                >
                    <div className="ride-details">
                        <span className="ride-icon">🛺</span>
                        <div className="ride-info">
                            <h3>Auto</h3>
                            <p>Open-air ride for up to 3</p>
                        </div>
                    </div>
                </div>

                {/* RIDE OPTION: CAR */}
                <div
                    className="ride-option"
                    onClick={() => handleVehicleSelect('Car')}
                >
                    <div className="ride-details">
                        <span className="ride-icon">🚗</span>
                        <div className="ride-info">
                            <h3>Car</h3>
                            <p>Comfortable ride for up to 4</p>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}

export default SelectVehicleTypePage;