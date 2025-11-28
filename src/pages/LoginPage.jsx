// src/pages/LoginPage.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiLogin } from '../api/auth';
import { useAppContext } from '../context/AppContext.jsx'; // <-- 1. IMPORT useAppContext

function LoginPage() {
    const [formData, setFormData] = useState({ phone: '', password: '' });
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { login } = useAppContext(); // <-- 2. GET THE LOGIN FUNCTION FROM CONTEXT

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({ ...prevData, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const userData = await apiLogin(formData);

            // 3. INSTEAD OF JUST NAVIGATING...
            // We now call our global 'login' function with the user data!
            login(userData);

            // And *then* we navigate
            navigate('/home');

        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="container">
            <div className="heading">Login</div>
            <form className="form" onSubmit={handleSubmit}>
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
                {error && <p style={{ color: 'red', fontSize: '14px' }}>{error}</p>}
                <input className="login-button" type="submit" value="Login" />
            </form>
            <span className="agreement">
        Don't have an account? <Link to="/signup">Sign Up</Link>
      </span>
        </div>
    );
}

export default LoginPage;