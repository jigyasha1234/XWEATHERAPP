import React, { useState } from "react";

const WeatherSearch = () => {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [isLoading, setLoading] = useState(false);

  const getWeather = (city) => {
    if (!city.trim()) {
      alert("Please enter a city name.");
      return;
    }

    setLoading(true);
    fetch(`https://api.weatherapi.com/v1/current.json?key=ca22dc2b9231429f9e4101311250111&q=${city}`)
      .then((response) => response.json())
      .then((data) => {
        setLoading(false);
        if (data.error) {
          alert(data.error.message || "City not found.");
          setWeatherData(null);
        } else {
          setWeatherData(data);
        }
      })
      .catch(() => {
        alert("Failed to fetch weather data.");
        setLoading(false);
        setWeatherData(null);
      });
  };

  return (
    <div>
      <div className="weather-search">
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          style={{
            padding: "15px",
            width: "250px",
            borderRadius: "5px",
            border: "1px solid #ccc",
          }}
        />
        <button
          onClick={() => getWeather(city)}
          style={{
            padding: "15px",
            width: "100px",
            borderRadius: "5px",
            border: "1px solid #c7f7aeff",
            marginLeft: "10px",
            backgroundColor: "#c7f7aeff",
          }}
        >
          Search
        </button>
      </div>

      {/* ✅ Fix text to match test exactly */}
      {isLoading && <p>Loading data...</p>}

      {/* ✅ Add test-expected class names */}
      {!isLoading && weatherData && weatherData.current && (
        <div className="weather-cards" style={{ display: "flex", alignItems: "center", justifyContent: "center", marginTop: "20px" }}>
          <div className="weather-card" style={{ marginRight: "20px", backgroundColor: "white", padding: "10px", borderRadius: "10px", width: "200px", height: "100px" }}>
            <h5>Temperature</h5>
            <p>{weatherData.current.temp_c}°C</p>
          </div>
          <div className="weather-card" style={{ marginRight: "20px", backgroundColor: "white", padding: "10px", borderRadius: "10px", width: "200px", height: "100px" }}>
            <h5>Humidity</h5>
            <p>{weatherData.current.humidity}%</p>
          </div>
          <div className="weather-card" style={{ marginRight: "20px", backgroundColor: "white", padding: "10px", borderRadius: "10px", width: "200px", height: "100px" }}>
            <h5>Condition</h5>
            <p>{weatherData.current.condition.text}</p>
          </div>
          <div className="weather-card" style={{ marginRight: "20px", backgroundColor: "white", padding: "10px", borderRadius: "10px", width: "200px", height: "100px" }}>
            <h5>Wind Speed</h5>
            <p>{weatherData.current.wind_kph} kph</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default WeatherSearch;
