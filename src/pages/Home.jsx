import React from "react";
import {
    Cloud,
    Droplets,
    Wind,
    ThermometerSun,
    MapPin,
    RefreshCw
} from "lucide-react";

function displayTemp(value, unit) {
    const converted = unit === "fahrenheit" ? (value * 9) / 5 + 32 : value;

    return `${Math.round(converted)}°${unit === "fahrenheit" ? "F" : "C"}`;
}

export default function Home({
    cities,
    city,
    setCity,
    unit,
    setUnit,
    weather,
    loading,
    error
}) {
    return (
        <section className="dashboard">
            <div className="intro-row">
                <div>
                    <p className="eyebrow">LIVE WEATHER DASHBOARD</p>

                    <h1>Weather, at a glance.</h1>

                    <p className="muted">
                        Simple, useful forecasts for places around the world.
                    </p>
                </div>

                <div className="unit-switch" aria-label="Temperature unit">
                    <button
                        className={unit === "celsius" ? "selected" : ""}
                        onClick={() => setUnit("celsius")}
                        aria-pressed={unit === "celsius"}
                    >
                        °C
                    </button>

                    <button
                        className={unit === "fahrenheit" ? "selected" : ""}
                        onClick={() => setUnit("fahrenheit")}
                        aria-pressed={unit === "fahrenheit"}
                    >
                        °F
                    </button>
                </div>
            </div>

            <div className="control-panel">
                <label htmlFor="city-select">
                    <MapPin size={17} />
                    Choose a city
                </label>

                <select
                    id="city-select"
                    value={city.name}
                    onChange={e =>
                        setCity(cities.find(item => item.name === e.target.value))
                    }
                >
                    {cities.map(item => (
                        <option key={item.name} value={item.name}>
                            {item.name}, {item.country}
                        </option>
                    ))}
                </select>

                <span className="api-note">Live data · Open-Meteo</span>
            </div>

            {loading && (
                <div className="panel status">
                    <RefreshCw className="spin" />
                    Loading weather for {city.name}…
                </div>
            )}

            {error && (
                <div className="panel error" role="alert">
                    {error}
                </div>
            )}

            {!loading && !error && weather && (
                <>
                    <div className="weather-hero">
                        <div>
                            <p className="location">
                                <MapPin size={15} />
                                {city.name}, {city.country}
                            </p>

                            <h2>
                                {displayTemp(weather.temperature, unit)}
                            </h2>

                            <p className="condition">
                                {weather.condition}
                            </p>

                            <p className="feels">
                                Feels like {displayTemp(weather.feelsLike, unit)}
                            </p>
                        </div>

                        <div className="weather-symbol">
                            <Cloud size={76} strokeWidth={1.25} />
                        </div>

                        <div className="high-low">
                            <span>Today</span>

                            <strong>
                                {displayTemp(weather.high, unit)}
                                {" "}
                                <small> / </small>
                                {" "}
                                {displayTemp(weather.low, unit)}
                            </strong>

                            <small>High / Low</small>
                        </div>
                    </div>

                    <div className="metric-grid">
                        <Metric
                            icon={<Droplets />}
                            label="Humidity"
                            value={`${weather.humidity}%`}
                        />

                        <Metric
                            icon={<Wind />}
                            label="Wind speed"
                            value={`${weather.wind} km/h`}
                        />

                        <Metric
                            icon={<ThermometerSun />}
                            label="Precipitation"
                            value={`${weather.precipitation} mm`}
                        />
                    </div>

                    <p className="updated">
                        Last updated: {new Date(weather.time).toLocaleString()}
                    </p>
                </>
            )}

            <p className="disclaimer">
                Weather values are retrieved from Open-Meteo. Conditions can change
                quickly; check local alerts when planning outdoor activities.
            </p>
        </section>
    );
}

function Metric({ icon, label, value }) {
    return (
        <article className="metric-card">
            <span className="metric-icon">{icon}</span>

            <span className="metric-label">{label}</span>

            <strong>{value}</strong>
        </article>
    );
}
