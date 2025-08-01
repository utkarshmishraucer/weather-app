import React from "react";

const HourlyForecast = ({ data }) => {
  return (
    <div className="hourly">
      {data.map((item, index) => (
        <div key={index} className="hourly-card">
          <p>{new Date(item.dt_txt).getHours()}:00</p>
          <img
            src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
            alt="icon"
          />
          <p>{Math.round(item.main.temp)}°</p>
        </div>
      ))}
    </div>
  );
};

export default HourlyForecast;
