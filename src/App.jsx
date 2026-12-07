
import React, { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";

import { getWeather } from "./services/weather.js";

const CITIES = [
    {
        name: "Kathmandu",
        country: "Nepal",
        latitude: 27.7172,
        longitude: 85.3240
    },
    {
        name: "London",
        country: "United Kingdom",
        latitude: 51.5072,
        longitude: -0.1276
    },
    {
        name: "New York",
        country: "United States",
        latitude: 40.7128,
        longitude: -74.0060
    },
    {
        name: "Tokyo",
        country: "Japan",
        latitude: 35.6762,
        longitude: 139.6503
    },
    {
        name: "Sydney",
        country: "Australia",
        latitude: -33.8688,
        longitude: 151.2093
    },
    {
        name: "Dubai",
        country: "United Arab Emirates",
        latitude: 25.2048,
        longitude: 55.2708
    }
];

export default function App() {
    const [city, setCity] = useState(CITIES[0]);

    const [unit, setUnit] = useState(() => {
        return localStorage.getItem("niskarsa-unit") || "celsius";
    });

    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        localStorage.setItem("niskarsa-unit", unit);
    }, [unit]);

    useEffect(() => {
        const controller = new AbortController();

        async function loadWeather() {
            setLoading(true);
            setError("");

            try {
                const result = await getWeather(
                    city,
                    controller.signal
                );

                setWeather(result);
            } catch (err) {
                if (err.name !== "AbortError") {
                    setError(
                        "Weather data could not be loaded. Please check your connection and try again."
                    );
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        loadWeather();

        return () => controller.abort();
    }, [city]);

    return (
        <div className="app-shell">

            <Navbar />

            <main className="page-wrap">

                <Routes>

                    <Route
                        path="/"
                        element={
                            <Home
                                cities={CITIES}
                                city={city}
                                setCity={setCity}
                                unit={unit}
                                setUnit={setUnit}
                                weather={weather}
                                loading={loading}
                                error={error}
                            />
                        }
                    />

                    <Route
                        path="/about"
                        element={<About />}
                    />

                    <Route
                        path="/contact"
                        element={<Contact />}
                    />

                    <Route
                        path="*"
                        element={
                            <div className="panel">
                                <h1>Page not found</h1>
                                <p>
                                    Use the navigation links to return to the app.
                                </p>
                            </div>
                        }
                    />

                </Routes>

            </main>

            <footer>
                © {new Date().getFullYear()} NiskarsaForecast · Weather data by Open-Meteo
            </footer>

        </div>
    );
}
