import { useState } from "react";
import Button from "@mui/material/Button";
import SearchIcon from "@mui/icons-material/Search";
import TextField from "@mui/material/TextField";
import "./SearchForm.css";

export default function SearchForm() {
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
    console.log(getWeather(city));
    setFormData({ city: "" });
  };

  let getWeather = (city) => {
    return city;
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
        />
        <br />
        <br />
        <Button variant="contained" type="submit" endIcon={<SearchIcon />}>
          Search
        </Button>
      </form>
    </div>
  );
}
