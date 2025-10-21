import React from 'react'
import SearchBox from './SearchBox'
import Infobox from './infobox/Infobox'
import { useState } from 'react'

const WeatherApp = () => {
    const [weatherInfo, setWeatherInfo] = useState( {
        city: "canada",
    feelsLike: 23.04,
    humidity: 78,
    tempMax: 26.11,
    tempMin: 21.67,
    temp: 24.44,
    weather: "scattered clouds"
    })

    let updateInfo = (newInfo) => {
        setWeatherInfo(newInfo);
    }

  return (
    <div style={{textAlign: "center"}}>
      <h2 className='mt-5 text-black font-extrabold '>Weather App by inder</h2>
      <SearchBox updateInfo={updateInfo}/>
      <Infobox info={weatherInfo}/>
    </div>
  )
}

export default WeatherApp