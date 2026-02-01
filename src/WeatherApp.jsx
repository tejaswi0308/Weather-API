import SearchBox from "./SearchBox"
import InfoBox from "./InfoBox" 
import { useState } from "react";

export default function WeatherApp() {

    const [weatherInfo, setWeatherInfo] = useState(
         {city : "Jaipur",
        temp: 19.6,
        humidity: 60,
        pressure: 1013,
        temp_min: 19.6,
        temp_max: 19.6,
        wind_speed: 2.5}    
    );

    let updateWeatherInfo = (newInfo) => {
        setWeatherInfo(newInfo);
    }
    
    return (
        <div style = {{textAlign: "center"}}>
            <h2>Weather App </h2>
            <SearchBox updateWeatherInfo = {updateWeatherInfo} />
            <InfoBox info = {weatherInfo}/>
        </div>
    );
}