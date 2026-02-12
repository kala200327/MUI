import React from 'react';
import Tooltip from '@mui/material/Tooltip';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';    

function MuiTooltip(){
    return(
        <>
        <h2 style={{textAlign:"center",color:"white",backgroundColor:"darkblue", padding:"15px"}}>Tooltip</h2>   
        <Tooltip title="Delete" placement="right-start">
            <IconButton>
                <DeleteIcon fontSize='large'/>
            </IconButton>
        </Tooltip>
        </>
    );
}
export default MuiTooltip;