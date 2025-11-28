// src/pages/SignupPage.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiSignup } from '../api/auth'; // <-- 1. Import our API function

function SignupPage() {
    // 2. Add state for our form fields
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        password: '',
    });

    // Add state for any errors
    const [error, setError] = useState('');

    // Get the navigation function from react-router
    const navigate = useNavigate();

    // 3. Handle changes in the input fields
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    // 4. Handle the form submission
    const handleSubmit = async (e) => {
        e.preventDefault(); // Stop the form from reloading the page
        setError(''); // Clear any previous errors

        try {
            // 5. Call our API with the form data
            await apiSignup(formData);

            // If it works:
            alert('Signup successful! Please log in.');
            navigate('/login'); // Send the user to the login page

        } catch (err) {
            // If it fails:
            setError(err.message); // Show the error message (e.g., "User already exists")
        }
    };

    return (
        <div className="container">
            <div className="heading">Create Account</div>

            {/* 6. Hook up the onSubmit event */}
            <form className="form" onSubmit={handleSubmit}>
                <input
                    required
                    className="input"
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={formData.name} // 7. Connect state
                    onChange={handleChange}  // 8. Connect handler
                />
                <input
                    required
                    className="input"
                    type="email"
                    name="email"
                    placeholder="E-mail"
                    value={formData.email}
                    onChange={handleChange}
                />
                <input
                    required
                    className="input"
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                />
                <input
                    required
                    className="input"
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                />

                {/* 9. Display the error message if it exists */}
                {error && <p style={{ color: 'red', fontSize: '14px' }}>{error}</p>}

                <input className="login-button" type="submit" value="Sign Up" />
            </form>

            <span className="agreement">
        Already have an account? <Link to="/login">Login</Link>
      </span>
        </div>
    );
}

export default SignupPage;