import React, { useEffect, useRef, useState } from "react";
import "./Weather.css";
import search_icon from "../Assets/search.png";
import clear_sky_icon from "../Assets/clear_sky.png";
import cloudy_6420958_icon from "../Assets/cloudy_6420958.png";
import haze_mist_icon from "../Assets/haze_mist.png";
import raincopy_icon from "../Assets/raincopy.png";
import snow_icon from "../Assets/snow.png";
import wind_icon from "../Assets/wind.png";
import humidity_icon from "../Assets/Humidity.png";
import thunderstorm_icon from "../Assets/thunderstorm.png";

const allIcons = {
  "01d": clear_sky_icon,
  "01n": clear_sky_icon,
  "02d": cloudy_6420958_icon,
  "02n": cloudy_6420958_icon,
  "03d": cloudy_6420958_icon,
  "03n": cloudy_6420958_icon,
  "04d": haze_mist_icon,
  "04n": haze_mist_icon,
  "09d": raincopy_icon,
  "09n": raincopy_icon,
  "10d": raincopy_icon,
  "10n": raincopy_icon,
  "11d": thunderstorm_icon,
  "11n": thunderstorm_icon,
  "13d": snow_icon,
  "13n": snow_icon,
  "50d": haze_mist_icon,
  "50n": haze_mist_icon,
};

const WeatherInfo = ({ icon, value, label }) => (
  <div className="weather-info-card">
    <img src={icon} alt={label} />
    <div>
      <p>{value}</p>
      <span>{label}</span>
    </div>
  </div>
);

const Weather = () => {
  const inputRef = useRef();
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getBackgroundClass = (icon) => {
    if (!icon) return "";
    if (icon === clear_sky_icon) return "sunny";
    if (icon === cloudy_6420958_icon) return "cloudy";
    if (icon === raincopy_icon) return "rainy";
    if (icon === snow_icon) return "snowy";
    if (icon === thunderstorm_icon) return "thunderstorm";
    return "default-bg";
  };

  const search = async (city) => {
    if (!city) {
      setError("Please enter a city name");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${
        import.meta.env.VITE_APP_ID
      }`;
      const response = await fetch(url);
      const data = await response.json();
      if (!response.ok) {
        setError(data.message);
        setWeatherData(null);
      } else {
        const icon = allIcons[data.weather[0].icon] || clear_sky_icon;
        setWeatherData({
          humidity: data.main.humidity,
          windSpeed: data.wind.speed,
          temperature: Math.floor(data.main.temp),
          location: data.name,
          icon: icon,
        });
      }
    } catch (error) {
      setError("Error fetching weather data");
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    search("New York");
  }, []);

  return (
    <div className={`weather ${getBackgroundClass(weatherData?.icon)}`}>
      <div className="search-bar">
        <input ref={inputRef} type="text" placeholder="Search city" />
        <img
          src={search_icon}
          alt="Search"
          onClick={() => search(inputRef.current.value)}
        />
      </div>

      {loading && <p className="status-msg">Loading...</p>}
      {error && <p className="status-msg error">{error}</p>}

      {weatherData && !loading && !error && (
        <>
          <img src={weatherData.icon} alt="Weather" className="weather_icon" />
          <p className="temperature">{weatherData.temperature}˚C</p>
          <p className="location">{weatherData.location}</p>

          <div className="weather-data">
            <WeatherInfo
              icon={humidity_icon}
              value={`${weatherData.humidity}%`}
              label="Humidity"
            />
            <WeatherInfo
              icon={wind_icon}
              value={`${weatherData.windSpeed} km/h`}
              label="Wind Speed"
            />
          </div>
        </>
      )}
    </div>
  );
};

export default Weather;
