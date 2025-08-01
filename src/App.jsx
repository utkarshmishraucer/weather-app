import { useState, useEffect } from "react";
import axios from "axios";
import CurrentWeather from "./component/CurrentWeather.jsx";
import HourlyForecast from "./component/HourlyForecast.jsx";
import DailyForecast from "./component/DailyForecast.jsx";
import "./App.css";

const API_KEY = "6d7c504fa1aa8154b11a04529e62b848"; // OpenWeatherMap API Key

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [city, setCity] = useState("Cupertino");

  useEffect(() => {
    fetchWeather(city);
  }, []);

  const fetchWeather = async (city) => {
    try {
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${API_KEY}`
      );
      setWeatherData(res.data);
    } catch (err) {
      alert("City not found");
    }
  };

  return (
    <div className="app">
      <div className="search-bar">
        <input
          type="text"
          placeholder="Enter location"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={() => fetchWeather(city)}>Search</button>
      </div>
      {weatherData && (
        <>
          <CurrentWeather data={weatherData.list[0]} city={weatherData.city} />
          <HourlyForecast data={weatherData.list.slice(0, 6)} />
          <DailyForecast data={weatherData.list} />
        </>
      )}
    </div>
  );
}

export default App;
