// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';

// CSS Imports
import 'mapbox-gl/dist/mapbox-gl.css';
import '@mapbox/mapbox-gl-geocoder/dist/mapbox-gl-geocoder.css';
import './index.css';

import { BrowserRouter } from 'react-router-dom';
import { AppProvider } from './context/AppContext'; // <-- MUST BE AppProvider

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <BrowserRouter>
            <AppProvider> {/* <-- MUST BE AppProvider */}
                <App />
            </AppProvider>
        </BrowserRouter>
    </React.StrictMode>
);