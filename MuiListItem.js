import { ListItemText } from '@mui/material';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import IconButton from '@mui/material/IconButton';
import ListItemButton from '@mui/material/ListItemButton';

function MuiListItem(){
    return(
        <>
        <h2 style={{color:"white" ,textAlign:"center", backgroundColor:"black", padding:"15px"}}>List Item</h2>
        <List>
        <ListItem>
            <ListItemText primary="Inbox" secondary="Jan 9, 2014" />
        </ListItem>

        <ListItem>
            <ListItemText primary="Drafts" secondary="Jan 7, 2014" />
        </ListItem>
        </List>
        </>
    );
}
export default MuiListItem;

