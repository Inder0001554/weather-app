import React, { useState } from 'react';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './SearchBox.css';


const SearchBox = ({ updateInfo }) => {
  let [city, setCity] = useState('');
  let [error, setError] = useState(false);

  const Api_url = "https://api.openweathermap.org/data/2.5/weather";
  const Api_key = "8489957a42b3173db8fb9d9176011837";

  const getWeather = async () => {
    try {
      const response = await fetch(`${Api_url}?q=${city}&appid=${Api_key}&units=metric`);
      const data = await response.json();

      if (response.ok) {
        // If API returns success
        const res = {
          city: data.name,
          temp: data.main.temp,
          tempMin: data.main.temp_min,
          tempMax: data.main.temp_max,
          humidity: data.main.humidity,
          feelsLike: data.main.feels_like,
          weather: data.weather[0].description,
        };
        return res;
      } else {
        // If city not found or API error
        throw new Error(data.message);
      }
    } catch (error) {
      throw error;
    }
  };

  const handleChange = (e) => {
    setCity(e.target.value);
    // Hide error when user starts typing again
    if (error) setError(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const newInfo = await getWeather();
      updateInfo(newInfo);
      setError(false); // ✅ Hide error if success
      setCity("");     // ✅ Clear input field
    } catch (error) {
      setError(true);  // ✅ Show error if invalid city
    }
  };

  return (
    <div className='search-box'>
      <form onSubmit={handleSubmit}>
        <TextField
          id="city"
          label="City name"
          variant="standard"
          value={city}
          onChange={handleChange}
          required
        />
        <br /><br />
        <Button className='search-btn' variant="contained" type='submit'>
          Search
        </Button>
        {error && <p style={{ color: "red" }}>No such place exists</p>}
      </form>
    </div>
  );
};

export default SearchBox;


