// src/pages/RideStatusPage.jsx
import React, { useRef, useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import mapboxgl from 'mapbox-gl';
import { apiGetRideDetails, apiCancelRide, apiCompleteRide } from '../api/ride';
import { fetchRoute } from '../api/mapbox'; // We'll re-use this to draw the route

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN;

function RideStatusPage() {
    const { rideID } = useParams();
    const navigate = useNavigate();

    const mapContainerRef = useRef(null);
    const mapRef = useRef(null);
    const [rideDetails, setRideDetails] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Effect to fetch ride data
    useEffect(() => {
        if (!rideID) return;

        const getRide = async () => {
            try {
                const data = await apiGetRideDetails(rideID);
                setRideDetails(data); // { ride, fromCoords, toCoords }
                setLoading(false);
            } catch (err) {
                setError(err.message);
                setLoading(false);
            }
        };
        getRide();
    }, [rideID]);

    // Effect to initialize the map AND draw the route
    useEffect(() => {
        // Wait for BOTH mapRef to be clear AND rideDetails to be loaded
        if (mapRef.current || !rideDetails) return;

        const { ride, fromCoords, toCoords } = rideDetails;

        const map = new mapboxgl.Map({
            container: mapContainerRef.current,
            style: 'mapbox://styles/mapbox/streets-v12',
            center: fromCoords, // Start map centered on the 'from' location
            zoom: 11,
        });
        mapRef.current = map;

        map.on('load', async () => {
            try {
                // 1. Fetch the route geometry
                const routeGeoJSON = await fetchRoute(fromCoords, toCoords);

                // 2. Add the route layer
                map.addSource('route', {
                    type: 'geojson',
                    data: routeGeoJSON,
                });
                map.addLayer({
                    id: 'route',
                    type: 'line',
                    source: 'route',
                    paint: {
                        'line-color': '#007cbf',
                        'line-width': 8,
                    },
                });

                // 3. Add markers
                new mapboxgl.Marker({ color: 'green' }).setLngLat(fromCoords).addTo(map);
                new mapboxgl.Marker({ color: 'red' }).setLngLat(toCoords).addTo(map);

                // 4. Zoom to fit
                const bounds = new mapboxgl.LngLatBounds(fromCoords, fromCoords).extend(toCoords);
                map.fitBounds(bounds, { padding: 80 });

            } catch (routeError) {
                console.error("Failed to draw route:", routeError);
            }
        });

        // Cleanup
        return () => {
            if (mapRef.current) {
                mapRef.current.remove();
                mapRef.current = null;
            }
        };
    }, [rideDetails]); // This effect runs when rideDetails are loaded

    const handleCancel = async () => {
        if (window.confirm("Are you sure you want to cancel? A fine of at least ₹50 will be applied.")) {
            try {
                const result = await apiCancelRide(rideID);
                alert(`Ride cancelled. Penalty: ₹${result.penaltyApplied}`);
                navigate('/home');
            } catch (err) {
                alert(`Error: ${err.message}`);
            }
        }
    };

    const handleComplete = async () => {
        try {
            await apiCompleteRide(rideID);
            alert('Ride completed! Thank you for riding with us.');
            navigate('/home');
        } catch (err) {
            alert(`Error: ${err.message}`);
        }
    };

    // --- Render Logic ---
    if (loading) {
        return (
            <div className="ride-select-container" style={{ textAlign: 'center' }}>
                <div className="loading-spinner"></div>
                <p>Loading your ride details...</p>
            </div>
        );
    }

    if (error) {
        return <h2 style={{ color: 'red' }}>Error: {error}</h2>;
    }

    return (
        <div className="book-ride-container">
            <h2>Your Ride with {rideDetails.ride.platform}</h2>
            <p>From: {rideDetails.ride.from}</p>
            <p>To: {rideDetails.ride.to}</p>
            <p>Price: ₹{rideDetails.ride.price}</p>
            <p>Driver: {rideDetails.ride.driverDetails.name}</p>

            {/* --- This is the Map Container --- */}
            <div
                className="map-container"
                ref={mapContainerRef}
                style={{ height: '400px', width: '100%', marginTop: '20px' }}
            />
            <button
                className="login-button"
                style={{ width: '100%', marginTop: '20px' }}
                onClick={handleComplete}
            >
                Mark as Complete
            </button>

            <button
                className="login-button"
                style={{ width: '100%', backgroundColor: '#F44336', marginTop: '20px' }}
                onClick={handleCancel}
            >
                Cancel Ride
            </button>
        </div>
    );
}

export default RideStatusPage;