// src/App.jsx
import { Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import HomePage from "./pages/HomePage.jsx";
import BookRidePage from './pages/BookRidePage';
import SelectRidePage from "./pages/SelectRidePage.jsx";
import ConfirmBookingPage from "./pages/ConfirmBookingPage.jsx";
import RideStatusPage from "./pages/RideStatusPage.jsx"; // <-- 1. IMPORT
import SelectVehicleTypePage from './pages/SelectVehicleTypePage';
import PaymentPage from "./pages/PaymentPage.jsx";
import AddCardPage from "./pages/AddCardPage.jsx";

function App() {
    return (
        <Routes>
            {/* By default, navigate to the login page */}
            <Route path="/" element={<Navigate to="/login" />} />

            {/* Our Two Auth Pages */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/home" element={<HomePage />} />
            <Route path="/book-ride" element={<BookRidePage />} /> {/* <-- 2. ADD */}
            <Route path="/select-ride" element={<SelectRidePage />} /> {/* <-- 2. ADD */}
            <Route path="/confirm-booking" element={<ConfirmBookingPage />} /> {/* <-- 2. ADD */}
            <Route path="/ride-status/:rideID" element={<RideStatusPage />} />
            <Route path="/select-vehicle" element={<SelectVehicleTypePage />} /> {/* <-- 2. ADD */}
            {/* <-- 2. ADD THIS */}
            <Route path="/payment" element={<PaymentPage />} /> {/* <-- 3. ADD */}
            <Route path="/add-card" element={<AddCardPage />} />
            {/* Add more routes here later, e.g., /home */}
            {/* <Route path="/home" element={...} /> */}
        </Routes>
    );
}

export default App;