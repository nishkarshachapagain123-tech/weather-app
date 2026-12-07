import React from "react";
import { NavLink } from "react-router-dom";
import { CloudSun } from "lucide-react";

export default function Navbar() {
  return (
    <header className="topbar">
      <NavLink to="/" className="brand" aria-label="NiskarsaForecast home">
        <span className="brand-icon"><CloudSun size={23} /></span>
        <span>Niskarsa<span className="brand-accent">Forecast</span></span>
      </NavLink>
      <nav aria-label="Main navigation">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>
    </header>
  );
}