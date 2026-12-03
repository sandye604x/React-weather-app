import React, { useState } from "react";
import axios from "axios";
import "./styles.css";

export default function SearchWeather() {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [loaded, setLoaded] = useState(false);

  function showWeather(response) {
    setLoaded(true);
    setWeatherData({
      city: response.data.city,
      temperature: response.data.temperature.current,
      humidity: response.data.temperature.humidity,
      wind: response.data.wind.speed,
      icon: response.data.condition.icon_url,
      description: response.data.condition.description,
    });
  }

  function searchCity(event) {
    event.preventDefault();

    let Key = "4932054o633942b306c5da4cf004ctf8";
    let units = "metric";
    let apiUrl = `https://api.shecodes.io/weather/v1/current?query=${city}&appid=${Key}&units=${units}`;

    axios.get(apiUrl).then(showWeather);

  }

  function updateCity(event) {
    setCity(event.target.value);
  }

  let form = (
    <div className="SearchCity">
      <form onSubmit={searchCity}>
        <input
          type="search"
          className="inputbox"
          placeholder="Enter a city.."
          onChange={updateCity}
        />
        <button type="submit" className="search_button" value="search"> Search</button>
        <button type="button" className="current_button" value="current">Current</button>
         
      </form>
    </div>
  );

let daytime = new Date ();
  
  if (loaded && weatherData) {
    return (
      <div className="weather_details">
        {form}
        <h2>{weatherData.city}</h2>
        <h4>{formatDate(daytime)}</h4>
        <h4>{weatherData.description}</h4>
      
      <div className="weather_info">
        <div className = "weather_info_details">
          <img src={weatherData.icon} alt={weatherData.description} />
          <span className="temperature"><h1>{Math.round(weatherData.temperature)}</h1><h3>℃</h3></span></div>
        
        <div> 
          <h4>Precipitation: {weatherData.humidity}%</h4>
          <h4>Wind: {weatherData.wind} km/h</h4></div> 
      </div>
    </div>
    );
  } else {
    return form;
  }

  function formatDate(currentdaytime) {
let days = ["Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
];
let day = days[currentdaytime.getDay()];

let hours = currentdaytime.getHours();
let minutes = currentdaytime.getMinutes();

if (hours <10) {
    hours = `0${hours}`;
}

if (minutes <10) {
    minutes = `0${minutes}`;
}
let time = `${hours}:${minutes}`;

return `${day} ${time}`;
}

}
