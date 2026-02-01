import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './SearchBox.css';
import { useState } from 'react';

export default function SearchBox({ updateWeatherInfo }) {
    const [city, setCity] = useState("");
    const [error, setError] = useState(false);
    const [loading, setLoading] = useState(false);

    const API_URL = "http://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "2179f6ce5453132d87177c17ca40507c";

    const getWeatherInfo = async () => {
        try {
            setError(false);
            setLoading(true);

            const response = await fetch(
                `${API_URL}?q=${city},&appid=${API_KEY}&units=metric`
            );

            if (!response.ok) {
                throw new Error("Invalid city/state/country");
            }

            const data = await response.json();

            return {
                city: data.name,
                temp: data.main.temp,
                humidity: data.main.humidity,
                pressure: data.main.pressure,
                temp_min: data.main.temp_min,
                temp_max: data.main.temp_max,
                wind_speed: data.wind.speed,
            };
        } catch (err) {
            setError(true);
            return null;
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        const info = await getWeatherInfo();

        if (info) {
            updateWeatherInfo(info);
            setCity("");
        }
    };

    return (
        <div className="search-box">
            <form onSubmit={handleSubmit}>
                <TextField
                    label="City Name"
                    variant="outlined"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                />

                <br /><br />

                <Button variant="contained" type="submit" disabled={loading}>
                    {loading ? "Searching..." : "Search"}
                </Button>

                {error && (
                    <p style={{ color: 'red', marginTop: '10px' }}>
                        Error fetching weather data. Please check your inputs.
                    </p>
                )}
            </form>
        </div>
    );
}
