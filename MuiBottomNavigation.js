import { BottomNavigationAction } from "@mui/material";
import RestoreIcon from '@mui/icons-material/Restore';
import FavoriteIcon from '@mui/icons-material/Favorite';
import LocationOnIcon from '@mui/icons-material/LocationOn';



function MuiBottomNavigation() {
  return (
    <div>   
        <h2 style={{color:"white" ,textAlign:"center", backgroundColor:"#f3722c", padding:"15px"}}>Bottom Navigation</h2>
        <BottomNavigationAction icon={<RestoreIcon />} label="Recents" />
        <BottomNavigationAction icon={<FavoriteIcon />} label="Favorites" />
        <BottomNavigationAction icon={<LocationOnIcon />} label="Nearby" />
    </div>
  );
}
export default MuiBottomNavigation;

