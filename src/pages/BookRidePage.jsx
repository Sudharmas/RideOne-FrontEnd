// src/pages/BookRidePage.jsx
import React, { useRef, useEffect, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import MapboxGeocoder from '@mapbox/mapbox-gl-geocoder';
import { fetchRoute, reverseGeocode } from '../api/mapbox';
// --- 1. IMPORT useNavigate ---
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN;

function BookRidePage() {
    const mapContainerRef = useRef(null);
    const geocoderFromRef = useRef(null);
    const geocoderToRef = useRef(null);
    const mapRef = useRef(null);
    const geocoderFromInstanceRef = useRef(null);


    const [fromLocation, setFromLocation] = useState(null);
    const [toLocation, setToLocation] = useState(null);
    const [route, setRoute] = useState(null);

    // --- 2. GET THE NAVIGATE FUNCTION AND CONTEXT ---
    const { startBooking } = useAppContext();
    const navigate = useNavigate();

    // ... (Your two useEffect hooks for the map and route are perfect. No changes needed there) ...
    useEffect(() => {
        if (mapRef.current) return;
        const map = new mapboxgl.Map({
            container: mapContainerRef.current,
            style: 'mapbox://styles/mapbox/streets-v12',
            center: [77.5946, 12.9716],
            zoom: 9,
        });
        mapRef.current = map;
        map.addControl(new mapboxgl.NavigationControl(), 'top-right');
        map.addControl(
            new mapboxgl.GeolocateControl({
                positionOptions: { enableHighAccuracy: true },
                trackUserLocation: true,
                showUserHeading: true,
            }),
            'top-right'
        );

        map.on('load', () => {
            const geocoderFrom = new MapboxGeocoder({
                accessToken: mapboxgl.accessToken,
                mapboxgl: mapboxgl,
                placeholder: 'Enter starting location',
                marker: false,
            });
            geocoderFromInstanceRef.current = geocoderFrom;
            if (geocoderFromRef.current) {
                geocoderFromRef.current.appendChild(geocoderFrom.onAdd(map));
                geocoderFrom.on('result', (e) => {
                    setFromLocation({
                        name: e.result.place_name,
                        coordinates: e.result.geometry.coordinates,
                    });
                });
            }

            const geocoderTo = new MapboxGeocoder({
                accessToken: mapboxgl.accessToken,
                mapboxgl: mapboxgl,
                placeholder: 'Enter destination',
                marker: false,
            });
            if (geocoderToRef.current) {
                geocoderToRef.current.appendChild(geocoderTo.onAdd(map));
                geocoderTo.on('result', (e) => {
                    setToLocation({
                        name: e.result.place_name,
                        coordinates: e.result.geometry.coordinates,
                    });
                });
            }
        });

        return () => {
            if (mapRef.current) {
                mapRef.current.remove();
                mapRef.current = null;
            }
            if (geocoderFromRef.current) geocoderFromRef.current.innerHTML = '';
            if (geocoderToRef.current) geocoderToRef.current.innerHTML = '';
        };
    }, []);

    useEffect(() => {
        if (!fromLocation || !toLocation || !mapRef.current) return;
        const map = mapRef.current;
        const drawRoute = async () => {
            try {
                const routeGeoJSON = await fetchRoute(
                    fromLocation.coordinates,
                    toLocation.coordinates
                );
                setRoute(routeGeoJSON);
                if (map.getSource('route')) {
                    map.getSource('route').setData(routeGeoJSON);
                } else {
                    map.addSource('route', { type: 'geojson', data: routeGeoJSON });
                    map.addLayer({
                        id: 'route',
                        type: 'line',
                        source: 'route',
                        layout: { 'line-join': 'round', 'line-cap': 'round' },
                        paint: { 'line-color': '#007cbf', 'line-width': 8, 'line-opacity': 0.8 },
                    });
                }
                new mapboxgl.Marker({ color: 'green' }).setLngLat(fromLocation.coordinates).addTo(map);
                new mapboxgl.Marker({ color: 'red' }).setLngLat(toLocation.coordinates).addTo(map);
                const bounds = new mapboxgl.LngLatBounds(
                    fromLocation.coordinates,
                    fromLocation.coordinates
                ).extend(toLocation.coordinates);
                map.fitBounds(bounds, { padding: 80 });
            } catch (error) {
                console.error('Error drawing route:', error);
            }
        };
        drawRoute();
    }, [fromLocation, toLocation]);

    const handleGetCurrentLocation = () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                async (position) => {
                    const coords = [position.coords.longitude, position.coords.latitude];
                    try {
                        const locationData = await reverseGeocode(coords);
                        const address = locationData.place_name;
                        setFromLocation({
                            name: address,
                            coordinates: coords,
                        });
                        if (geocoderFromInstanceRef.current) {
                            geocoderFromInstanceRef.current.setInput(address);
                        }
                    } catch (error) {
                        alert('Could not find address for your location.');
                    }
                },
                () => {
                    alert('Could not get your location. Please enable permissions.');
                }
            );
        } else {
            alert('Geolocation is not supported by this browser.');
        }
    };

    // --- 3. CREATE THIS NEW HANDLER FUNCTION ---
    const handleBookRideClick = () => {
        // 1. Save to context (which now saves to sessionStorage)
        startBooking({ from: fromLocation, to: toLocation });

        // 2. Navigate
        navigate('/select-vehicle'); // <-- CHANGE THIS
        };

    return (
        <div className="book-ride-container">
            <div className="search-container">
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <div id="geocoder-from" ref={geocoderFromRef} style={{ flexGrow: 1 }}></div>
                    <button
                        onClick={handleGetCurrentLocation}
                        title="Use current location"
                        style={{ padding: '10px', height: '44px', cursor: 'pointer' }}
                    >
                        📍
                    </button>
                </div>
                <div id="geocoder-to" ref={geocoderToRef}></div>
            </div>

            <div
                className="map-container"
                ref={mapContainerRef}
                style={{ height: '500px', width: '100%' }}
            />

            {/* --- 4. CHANGE THE <Link> TO A <button> --- */}
            {route && (
                <div style={{ marginTop: '20px' }}>
                    <button
                        className="login-button"
                        style={{ width: '100%', textDecoration: 'none' }}
                        onClick={handleBookRideClick} // This is now correct
                    >
                        Book This Ride
                    </button>
                </div>
            )}
        </div>
    );
}

export default BookRidePage;