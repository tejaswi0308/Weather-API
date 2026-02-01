import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import './InfoBox.css';


export default function InfoBox({info}) {

    const INIT_URL = "https://images.unsplash.com/photo-1641970304222-b2b332808a4b?q=80&w=1935&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    
    // let info = {
    //     city : "Jaipur",
    //     temp: 19.6,
    //     humidity: 60,
    //     pressure: 1013,
    //     temp_min: 19.6,
    //     temp_max: 19.6,
    //     wind_speed: 2.5
    // }

    return (
        <div className="info-box">
            <div className = "info-card">
            <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        component="img"
        height="140"
        image={INIT_URL}
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }} component="span">
           <p>city : {info.city}</p>
           <p>temp: {info.temp}°C</p>
            <p>humidity: {info.humidity}</p>
            <p>pressure: {info.pressure}</p>
            <p>temp_min: {info.temp_min}°C</p>
            <p>temp_max: {info.temp_max}°C</p>
            <p>wind_speed: {info.wind_speed}</p>
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small">Share</Button>
        <Button size="small">Learn More</Button>
      </CardActions>
    </Card>
            </div>
        </div>
    );
}
    