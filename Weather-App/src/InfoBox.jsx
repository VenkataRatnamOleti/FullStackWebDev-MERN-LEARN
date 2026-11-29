import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import "./InfoBox.css";

export default function InfoBox({ response }) {
  return (
    <div className="info-box">
      <Card sx={{ maxWidth: 345 }}>
        <CardMedia
          sx={{ height: 140 }}
          image="https://timeskuwait.com/news/wp-content/uploads/2019/09/KUWAIT-DUST-STORM.jpg"
          title="green iguana"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            {response.city}
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: "text.secondary" }}
            component={"span"}
          >
            <p>Weather : {response.weather}</p>
            <p>Temperature : {response.temp}&deg;C</p>
            <p>Humidity : {response.humidity}</p>
            <p>Min-Temperature : {response.tempMin}</p>
            <p>Max-Temperature : {response.tempMax}</p>
            <p>Feels Like : {response.feelsLike}</p>
            <p>Wind Speed : {response.windSpeed}</p>
            <p>Total Clouds : {response.clouds}</p>
          </Typography>
        </CardContent>
      </Card>
    </div>
  );
}
