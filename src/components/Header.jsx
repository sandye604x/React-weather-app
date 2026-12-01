import React from "react";

export default function Header() {
  const cities = ["Lisbon", "Paris", "Sydney", "San Francisco"];

  return (
    <header className="weather-header">
      <nav>
        {cities.map((city) => (
          <button key={city} type="button" className="city-link">
            {city}
          </button>
        ))}
      </nav>
    </header>
  );
}