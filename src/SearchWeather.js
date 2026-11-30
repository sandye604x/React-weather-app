import React, { useState } from "react";
import axios from "axios";

export default function SearchWeather() {
  const [city, setCity] = useState("");
  const [message, setMessage] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [loaded, setLoaded] = useState(false);

  function showWeather(response) {
    setLoaded(true);
    setWeatherData({
      temperature: response.data.main.temp,
      humidity: response.data.main.humidity,
      wind: response.data.wind.speed,
      icon: `http://openweathermap.org/img/wn/${response.data.weather[0].icon}@2x.png`,
      description: response.data.weather[0].description,
    });
  }
  function searchCity(event) {
    event.preventDefault();

    let Key = "588d7556c00b3c75c281d21ec959c09d";
    let units = "metric";
    let apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${Key}&units=${units}`;

    axios.get(apiUrl).then(showWeather);

    setMessage(`Searching for ${city}..`);
  }

  function updateCity(event) {
    setCity(event.target.value);
  }

  let form = (
    <div className="SearchCity">
      <form onSubmit={searchCity}>
        <input
          type="search"
          className="textbox"
          placeholder="Enter a city.."
          onChange={updateCity}
        />
        <button type="submit" className="button" value="Search">
          Search
        </button>
      </form>
      <h4>{message}</h4>
    </div>
  );

  if (loaded) {
    return (
      <div>
        {form}
        <ul className="display-weather">
          <li>Temperature: {Math.round(weatherData.temperature)}℃</li>
          <li>Description: {weatherData.description}</li>
          <li>Humidity: {weatherData.humidity}%</li>
          <li>Wind: {weatherData.wind} km/h</li>
          <li>
            <img src={weatherData.icon} alt={weatherData.description} />
          </li>
        </ul>
      </div>
    );
  } else {
    return form;
  }
}
