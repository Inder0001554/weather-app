import React from 'react'
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import '../infobox/Infobox.css'



const Infobox = ({info}) => {

    const img_url = "https://images.unsplash.com/photo-1562155618-e1a8bc2eb04f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1191"
    const cold_url = "https://images.unsplash.com/photo-1564314968303-86c5df2b9a4c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGNvbGQlMjB3ZWF0aGVyfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600"
    const hot_url = "https://images.unsplash.com/photo-1483513208063-7ae9315481fa?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzR8fHN1bnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600"
    const rain_url = "https://images.unsplash.com/photo-1705077564892-4d0560b1f4a1?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDJ8fHJhaW55JTIwd2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600"
  

  return (
    <div className='info-box'>
        <div className='card-container'>
       <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={info.humidity > 80 ? rain_url : info.temp > 15 ? hot_url : cold_url}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city} {info.humidity > 80 ? <ThunderstormIcon /> : info.temp > 15 ? <WbSunnyIcon /> : <AcUnitIcon />}
          
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary'} }>
         <div>Temprature = {info.temp}&deg;C</div>
         <div>Humidity = {info.humidity}%</div>
         <div>Max Temp = {info.tempMax}&deg;C</div>
         <div>Min Temp = {info.tempMin}&deg;C</div>
         <p>
            The weather can be described as <b>{info.weather}</b> and feels like {info.feelsLike}&deg;c
         </p>
        </Typography>
      </CardContent>
    </Card>
    </div>
    </div>
  )
}

export default Infobox
