import React, { useState } from "react";
import "./styles.css";
import SearchWeather from "./SearchWeather";

export default function App() {
  return (
    <div className="App">
      <h1>Weather App</h1>

      <SearchWeather />
    </div>
  );
}
