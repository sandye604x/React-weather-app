import React, { useState } from "react";
import axios from "axios";
import "./styles.css";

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

let months = ["January", "February", "March", "April", "May","June", "July", "August", "September", "October", "November", "December"];
let month = months[currentdaytime.getMonth()];

let date = currentdaytime.getDate();
let hours = currentdaytime.getHours();
let minutes = currentdaytime.getMinutes();

if (hours <10) {
    `0${hours}`;
}

if (minutes <10) {
    `0${minutes}`;
}
let time = `${hours}:${minutes}`;

return `${day} ${date} ${month}, ${time}`;
}

}
