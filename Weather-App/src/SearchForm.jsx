import { useState } from "react";
import Button from "@mui/material/Button";
import SearchIcon from "@mui/icons-material/Search";
import TextField from "@mui/material/TextField";
import "./SearchForm.css";

export default function SearchForm({ handleInfo }) {
  let [formData, setFormData] = useState({
    city: "",
  });

  let handleInputChange = (event) => {
    setFormData((prevData) => {
      return {
        ...prevData,
        [event.target.name]: event.target.value,
      };
    });
  };

  let handleSubmit = (event) => {
    event.preventDefault();
    let city = formData.city;
    getWeatherInfo(city);
    setFormData({ city: "" });
  };

  let getWeatherInfo = async (city) => {
    const API_KEY = import.meta.env.VITE_API_KEY;
    const URL = import.meta.env.VITE_API_URL;

    let response = await fetch(
      `${URL}?q=${city}&appid=${API_KEY}&units=metric`,
    );
    let jsonResponse = await response.json();
    let result = {
      city: formData.city,
      feelsLike: jsonResponse.main.feels_like,
      temp: jsonResponse.main.temp,
      tempMin: jsonResponse.main.temp_min,
      tempMax: jsonResponse.main.temp_max,
      humidity: jsonResponse.main.humidity,
      clouds: jsonResponse.clouds.all,
      windSpeed: jsonResponse.wind.speed,
      weather: jsonResponse.weather[0].description,
    };
    handleInfo(result);
  };

  return (
    <div className="search-form">
      <h3>Search for Weather</h3>
      <form onSubmit={handleSubmit}>
        <TextField
          id="city"
          label="City Name"
          value={formData.city}
          name="city"
          onChange={handleInputChange}
          variant="outlined"
          required
          size="small"
        />
        &nbsp;&nbsp;
        <Button variant="contained" type="submit" endIcon={<SearchIcon />}>
          Search
        </Button>
      </form>
    </div>
  );
}
