import React from "react";
import axios from "axios";
import "./styles.css";

export default function Forecast() {
    return (

  function showForecast (response) {
     
    let weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    let forecastHTML = "";
    
    response.data.daily.forEach (function (day,index) {
        if (index <5) {
        forecastHTML = forecastHTML + `<div className="weather-forecast-day">
        <div className="weather-forecast-date">${formatDay(day.time)}</div>
        <div><img src=${day.condition.icon_url} width="50" className="weather-forecast-icon"></div>
        <div className="weather-forecast-temperature">
            <div className="weather-forecast-temp-max">
            ${Math.round(day.temperature.maximum)}°</div>
             <div className="weather-forecast-temp-min">
            ${Math.round(day.temperature.minimum)}°</div>
        </div>
        </div>`;
}});

    let Key = "4932054o633942b306c5da4cf004ctf8";
    let units = "metric";
    let apiUrl = `https://api.shecodes.io/weather/v1/current?query=${city}&appid=${Key}&units=${units}`;
    axios.get(apiUrl).then(showForecast);
});

//function to display the correct day for the forecast
 function formatDay(timestamp) {
    let date = new Date(timestamp * 1000);
    let days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    return days[date.getDay()];
}
}