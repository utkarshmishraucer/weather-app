import React from "react";

const DailyForecast = ({ data }) => {
  const daily = {};

  // Group by day
  data.forEach((item) => {
    const date = new Date(item.dt_txt).toLocaleDateString("en-US", {
      weekday: "short",
    });
    if (!daily[date]) daily[date] = [];
    daily[date].push(item);
  });

  const getMinMax = (items) => {
    const temps = items.map((i) => i.main.temp);
    return { min: Math.min(...temps), max: Math.max(...temps) };
  };

  return (
    <div className="daily">
      {Object.keys(daily).slice(0, 5).map((day) => {
        const { min, max } = getMinMax(daily[day]);
        const icon = daily[day][0].weather[0].icon;
        return (
          <div key={day} className="daily-row">
            <span className="day">{day}</span>
            <img
              src={`https://openweathermap.org/img/wn/${icon}.png`}
              alt="icon"
            />
            <span className="temps">
              {Math.round(min)}° / {Math.round(max)}°
            </span>
          </div>
        );
      })}
    </div>
  );
};

export default DailyForecast;
