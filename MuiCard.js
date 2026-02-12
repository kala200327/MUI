import React from "react";
import {
  Card,
  CardContent,
  CardMedia,
  CardActions,
  Typography,
  Button
} from "@mui/material";

function MuiCard() {
  return (
    <>
    <h2 style={{color:"white" ,textAlign:"center", backgroundColor:"#f94144", padding:"15px"}}>Card</h2>
    <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        component="img"
        height="140"
        image="https://source.unsplash.com/random"
        alt="Random Image"
      />

      <CardContent>
        <Typography gutterBottom variant="h5">
          News Title
        </Typography>

        <Typography variant="body2" color="text.secondary">
          This is a short description about the news.
        </Typography>
      </CardContent>

      <CardActions>
        <Button size="small">Share</Button>
        <Button size="small">Learn More</Button>
      </CardActions>
    </Card>
    </>
  );
}

export default MuiCard;
