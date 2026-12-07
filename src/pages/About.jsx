import React from "react";
import {
    CloudSun,
    Code2,
    Route,
    Database,
    Globe2
} from "lucide-react";

export default function About() {
    return (
        <section className="content-page">
            <p className="eyebrow">ABOUT THE PROJECT</p>

            <h1>Weather made straightforward.</h1>

            <p className="lead">
                NiskarsaForecast is a responsive, client-side weather application
                built to demonstrate React components, single-page routing,
                REST API integration, and browser storage.
            </p>

            <div className="stack-grid">
                <article className="stack-card">
                    <CloudSun />
                    <h3>React</h3>
                    <p>
                        Reusable components and state-driven interface updates.
                    </p>
                </article>

                <article className="stack-card">
                    <Route />
                    <h3>React Router</h3>
                    <p>
                        Home, About, and Contact routes without full-page reloads.
                    </p>
                </article>

                <article className="stack-card">
                    <Globe2 />
                    <h3>Open-Meteo API</h3>
                    <p>
                        Current conditions and daily high/low values from a
                        public weather service.
                    </p>
                </article>

                <article className="stack-card">
                    <Database />
                    <h3>Local Storage</h3>
                    <p>
                        Remembers the selected temperature unit after a refresh.
                    </p>
                </article>

                <article className="stack-card">
                    <Code2 />
                    <h3>Vite</h3>
                    <p>
                        Fast local development server and production build tooling.
                    </p>
                </article>
            </div>

            <div className="panel">
                <h2>How it works</h2>

                <p>
                    The app sends latitude and longitude for the selected city
                    to the Open-Meteo Forecast API. React stores the response
                    and renders temperature, humidity, wind, precipitation,
                    and conditions. The unit preference is read from and
                    written to localStorage.
                </p>
            </div>
        </section>
    );
}
