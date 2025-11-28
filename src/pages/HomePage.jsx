// src/pages/HomePage.jsx
import React from 'react';
import { useAppContext } from '../context/AppContext.jsx'; // <-- 1. IMPORT useAppContext
import { Link } from 'react-router-dom'; // <-- 2. IMPORT LINK

function HomePage() {
    const { user } = useAppContext(); // <-- 3. GET THE USER FROM CONTEXT

    // A simple style for our new button
    const buttonStyle = {
        display: 'inline-block',
        padding: '12px 24px',
        margin: '20px 0',
        fontSize: '18px',
        fontWeight: 'bold',
        color: '#fff',
        backgroundColor: 'var(--primary-color, #00a8ff)', // Use our CSS variable
        border: 'none',
        borderRadius: '8px',
        textDecoration: 'none',
        cursor: 'pointer',
        transition: 'background-color 0.2s'
    };

    return (
        <div style={{ textAlign: 'left', maxWidth: '600px', margin: '0 auto' }}>
            {/* 4. Display the user's name! */}
            <h1 style={{ color: '#00a8ff' }}>
                Welcome, {user ? user.name : 'User'}!
            </h1>
            <p>This is your RideOne dashboard.</p>

            {/* 5. Add the "Book a Ride" button */}
            <Link to="/book-ride" style={buttonStyle}>
                Book a New Ride
            </Link>

            {/* We can add other options here later */}
            {/* <Link to="/share-ride" style={{...buttonStyle, backgroundColor: '#555'}}>Share a Ride</Link> */}
        </div>
    );
}

export default HomePage;