import React from "react";

const CurrentWeather = ({ data, city }) => {
  const temp = Math.round(data.main.temp);
  const description = data.weather[0].description;

  return (
    <div className="current-weather">
      <h2>{city.name}</h2>
      <h1>{temp}°</h1>
      <p className="condition">{description}</p>
      <p className="range">
        H: {Math.round(data.main.temp_max)}° L: {Math.round(data.main.temp_min)}°
      </p>
    </div>
  );
};

export default CurrentWeather;
